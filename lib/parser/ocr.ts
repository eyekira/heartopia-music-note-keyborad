import { createWorker } from 'tesseract.js';

export async function extractRawTextFromImage(file: File | Buffer): Promise<string> {
  const worker = await createWorker('eng');

  try {
    const payload = file instanceof File ? Buffer.from(await file.arrayBuffer()) : file;
    const {
      data: { text }
    } = await worker.recognize(payload);
    return text ?? '';
  } finally {
    await worker.terminate();
  }
}
