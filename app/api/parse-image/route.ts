import { NextResponse } from 'next/server';
import { extractRawTextFromImage } from '@/lib/parser/ocr';
import { parseRawTextToNormalizedLines } from '@/lib/parser/parse-image';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('image');

    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'No image file provided.' }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const rawText = await extractRawTextFromImage(Buffer.from(arrayBuffer));
    const parsed = parseRawTextToNormalizedLines(rawText);

    return NextResponse.json(parsed);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to parse image.' },
      { status: 500 }
    );
  }
}
