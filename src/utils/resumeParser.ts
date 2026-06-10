// Text extraction utilities for resume parsing

/**
 * Extract text from a PDF file buffer
 */
export async function extractTextFromPDF(buffer: Buffer): Promise<string> {
    try {
        // Dynamic import to avoid issues with pdf-parse in Next.js
        const { PDFParse } = require('pdf-parse');
        // pdf-parse v2 requires Uint8Array — convert Buffer explicitly
        const uint8Array = new Uint8Array(buffer);
        const parser = new PDFParse({ data: uint8Array });
        const data = await parser.getText();
        await parser.destroy();

        if (!data.text || data.text.trim().length === 0) {
            throw new Error('No text could be extracted from the PDF. The PDF may be image-based or scanned.');
        }

        return cleanExtractedText(data.text);
    } catch (error) {
        console.error('PDF extraction error:', error);

        // Provide more specific error messages
        if (error instanceof Error) {
            if (error.message.includes('No text could be extracted')) {
                throw error;
            }
            if (error.message.includes('Invalid PDF')) {
                throw new Error('The PDF file appears to be corrupted or invalid.');
            }
        }

        throw new Error('Failed to extract text from PDF. The file may be image-based, scanned, or corrupted. Try converting to a text-based PDF or use DOCX/TXT format.');
    }
}

/**
 * Extract text from a DOCX file buffer using mammoth
 */
export async function extractTextFromDOCX(buffer: Buffer): Promise<string> {
    try {
        const mammoth = require('mammoth');
        const result = await mammoth.extractRawText({ buffer });

        if (!result.value || result.value.trim().length === 0) {
            throw new Error('No text could be extracted from the DOCX file.');
        }

        return result.value.trim();
    } catch (error) {
        console.error('DOCX extraction error:', error);
        throw new Error('Failed to extract text from DOCX. The file may be corrupted or password-protected.');
    }
}

/**
 * Process plain text
 */
export function extractTextFromTXT(text: string): string {
    return cleanExtractedText(text);
}

function cleanExtractedText(text: string): string {
    return text
        .replace(/\r\n/g, '\n')
        .replace(/\r/g, '\n')
        .split('\n')
        .map((line) => line.replace(/\s+/g, ' ').trim())
        .join('\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
}

/**
 * Detect file type and extract text accordingly
 */
export async function extractTextFromFile(
    buffer: Buffer,
    filename: string
): Promise<string> {
    const extension = filename.toLowerCase().split('.').pop();

    console.log(`Extracting text from file: ${filename} (${extension})`);

    switch (extension) {
        case 'pdf':
            return extractTextFromPDF(buffer);
        case 'docx':
            return extractTextFromDOCX(buffer);
        case 'doc':
            throw new Error('DOC format is not supported. Please convert to DOCX or PDF.');
        case 'txt':
            return extractTextFromTXT(buffer.toString('utf-8'));
        default:
            throw new Error(`Unsupported file format: ${extension}. Please use PDF, DOCX, or TXT.`);
    }
}
