import { GoogleGenerativeAI } from '@google/generative-ai';
import { SYSTEM_PROMPT, getUserPrompt } from './prompts.js';

/**
 * Analyze earnings call transcript using Gemini API
 * @param {string} transcriptText - The full transcript text
 * @returns {Promise<Object>} Structured analysis result
 */
export async function analyzeTranscript(transcriptText) {
    if (!process.env.GEMINI_API_KEY) {
        throw new Error('GEMINI_API_KEY is not configured');
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    // Using gemini-2.5-flash (15 RPM, 500 RPD free tier)
    const model = genAI.getGenerativeModel({
        model: 'gemini-2.5-flash',
    });

    try {
        const prompt = `${SYSTEM_PROMPT}\n\n${getUserPrompt(transcriptText)}\n\nRETURN ONLY VALID JSON. NO MARKDOWN, NO EXPLANATION.`;

        const result = await model.generateContent({
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
            generationConfig: {
                temperature: 0.2,
                maxOutputTokens: 2048, // Limit output to prevent quota issues
            },
        });

        const response = result.response;
        let text = response.text();

        // Clean up response - remove markdown code blocks if present
        text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

        // Parse the JSON response
        const analysis = JSON.parse(text);

        // Validate the structure
        validateAnalysis(analysis);

        return analysis;
    } catch (error) {
        console.error('Gemini API error:', error);
        console.error('Error details:', error.message);
        throw new Error(`Analysis failed: ${error.message}`);
    }
}

/**
 * Validate the analysis structure
 */
function validateAnalysis(analysis) {
    const required = [
        'sentiment',
        'confidence',
        'keyPositives',
        'keyConcerns',
        'forwardGuidance',
        'capacityUtilization',
        'growthInitiatives',
    ];

    for (const field of required) {
        if (!(field in analysis)) {
            throw new Error(`Missing required field: ${field}`);
        }
    }

    // Validate arrays
    if (!Array.isArray(analysis.keyPositives) || analysis.keyPositives.length < 3) {
        throw new Error('keyPositives must be an array with at least 3 items');
    }

    if (!Array.isArray(analysis.keyConcerns) || analysis.keyConcerns.length < 3) {
        throw new Error('keyConcerns must be an array with at least 3 items');
    }

    if (!Array.isArray(analysis.growthInitiatives) || analysis.growthInitiatives.length < 2) {
        throw new Error('growthInitiatives must be an array with at least 2 items');
    }

    // Validate sentiment
    const validSentiments = ['optimistic', 'cautious', 'neutral', 'pessimistic'];
    if (!validSentiments.includes(analysis.sentiment)) {
        throw new Error(`Invalid sentiment: ${analysis.sentiment}`);
    }

    // Validate confidence
    const validConfidence = ['high', 'medium', 'low'];
    if (!validConfidence.includes(analysis.confidence)) {
        throw new Error(`Invalid confidence: ${analysis.confidence}`);
    }
}
