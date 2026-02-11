import { NextResponse } from 'next/server';
import { analyzeTranscript } from '@/lib/analyzeTranscript';
import { getMockAnalysis } from '@/lib/mockAnalysis';

export async function POST(request) {
    try {
        const { text } = await request.json();

        if (!text || typeof text !== 'string') {
            return NextResponse.json(
                { error: 'Invalid request. "text" field is required.' },
                { status: 400 }
            );
        }

        if (text.length < 100) {
            return NextResponse.json(
                { error: 'Text is too short for meaningful analysis.' },
                { status: 400 }
            );
        }

        // Try real API first, fall back to demo mode on quota errors
        try {
            const analysis = await analyzeTranscript(text);
            return NextResponse.json(analysis);
        } catch (apiError) {
            // Check if it's a quota/rate limit error
            if (apiError.message.includes('quota') ||
                apiError.message.includes('429') ||
                apiError.message.includes('rate limit')) {

                console.log('API quota exceeded, using demo mode');

                // Return mock analysis with a warning header
                const mockAnalysis = getMockAnalysis();
                return NextResponse.json(
                    { ...mockAnalysis, _demoMode: true },
                    {
                        headers: {
                            'X-Demo-Mode': 'true',
                            'X-Demo-Reason': 'API quota exceeded'
                        }
                    }
                );
            }

            // Re-throw other errors
            throw apiError;
        }
    } catch (error) {
        console.error('Analysis error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to analyze transcript' },
            { status: 500 }
        );
    }
}
