import { NextResponse } from 'next/server';
import { parseDocument } from '@/lib/parseDocument';

// Maximum file size: 10 MB
const MAX_FILE_SIZE = 10 * 1024 * 1024;

export async function POST(request) {
    try {
        const formData = await request.formData();
        const file = formData.get('file');

        if (!file) {
            return NextResponse.json(
                { error: 'No file uploaded' },
                { status: 400 }
            );
        }

        // Check file size
        if (file.size > MAX_FILE_SIZE) {
            return NextResponse.json(
                { error: 'File too large. Maximum size is 10 MB.' },
                { status: 400 }
            );
        }

        // Check file type
        const filename = file.name;
        const ext = filename.toLowerCase().split('.').pop();
        if (ext !== 'pdf' && ext !== 'txt') {
            return NextResponse.json(
                { error: 'Invalid file type. Please upload PDF or TXT files only.' },
                { status: 400 }
            );
        }

        // Convert to buffer
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        // Parse document
        const { text, pageCount } = await parseDocument(buffer, filename);

        // Check if text is too short (likely parsing issue)
        if (text.length < 100) {
            return NextResponse.json(
                { error: 'Document appears to be empty or too short for analysis.' },
                { status: 400 }
            );
        }

        return NextResponse.json({
            text,
            filename,
            pageCount,
            size: file.size,
        });
    } catch (error) {
        console.error('Upload error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to process document' },
            { status: 500 }
        );
    }
}
