import { NextRequest, NextResponse } from 'next/server';
import { extractTextFromFile } from '@/utils/resumeParser';
import { parseResumeWithAI } from '@/utils/aiParser';
import { parseResumeWithoutAI } from '@/utils/ruleBasedResumeParser';

export async function POST(request: NextRequest) {
    try {
        const formData = await request.formData();
        const file = formData.get('file') as File;
        const parserMode = (formData.get('parserMode') as string) || 'local';
        // Use API key from request, or fall back to environment variable
        const apiKey = (formData.get('apiKey') as string) || process.env.GEMINI_API_KEY;

        if (!file) {
            return NextResponse.json(
                { error: 'No file provided' },
                { status: 400 }
            );
        }

        if (parserMode === 'ai' && !apiKey) {
            return NextResponse.json(
                { error: 'API key is required. Please provide one or configure GEMINI_API_KEY in environment variables.' },
                { status: 400 }
            );
        }

        // Validate file size (10MB limit)
        if (file.size > 10 * 1024 * 1024) {
            return NextResponse.json(
                { error: 'File size exceeds 10MB limit' },
                { status: 400 }
            );
        }

        // Get file buffer
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        // Extract text from file
        const extractedText = await extractTextFromFile(buffer, file.name);

        if (!extractedText || extractedText.trim().length < 50) {
            return NextResponse.json(
                { error: 'Could not extract sufficient text from the file. Please ensure the resume contains readable text.' },
                { status: 400 }
            );
        }

        const parsedData = parserMode === 'ai'
            ? await parseResumeWithAI(extractedText, apiKey as string)
            : parseResumeWithoutAI(extractedText);

        return NextResponse.json({
            success: true,
            data: parsedData,
            parserMode,
            extractedTextLength: extractedText.length,
        });
    } catch (error) {
        console.error('Error parsing resume:', error);
        const message = error instanceof Error ? error.message : 'Failed to parse resume';
        return NextResponse.json(
            { error: message },
            { status: 500 }
        );
    }
}
