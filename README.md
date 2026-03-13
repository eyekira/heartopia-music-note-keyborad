# Numbered Notation to Game Keyboard Converter

A local-first Next.js app that converts numbered piano sheet notation into playable keyboard key notation for a custom game keyboard layout.

## Features

- Upload PNG/JPG/JPEG images with drag-and-drop.
- OCR parsing via Tesseract.js (`/api/parse-image`).
- Parsing pipeline with layered modules:
  1. OCR raw extraction
  2. Cleanup heuristics
  3. Normalization to plain tokens
  4. Validation + deterministic key conversion
- Editable normalized notation text area (manual correction is central workflow).
- Reactive converted output with preserved line breaks.
- Validation errors shown with line/token info.
- Copy parsed notation, copy converted keys, and download TXT.
- Built-in sample inputs and expected outputs.
- Compact mapping cheat sheet.

## Tech stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Tesseract.js

## Setup and run

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Normalized note syntax

Use these plain-text tokens:

- Middle octave: `1`, `1#`, `2`, `2#`, ...
- High octave: `1^`, `1#^`, ... `7^`
- Next high do (optional): `1^^`
- Low octave: `1.`, `1#.`, ... `7.`

Examples:

- `1` = middle do
- `1#^` = high do sharp
- `1.` = low do

## Keyboard mapping

Core mapping follows `lib/constants/key-mapping.ts` exactly.

Examples:

- `5 1^ 2^ 3^ 2^ 1^` → `B Q W E W Q`
- `1. 1#. 2. 2#. 3.` → `, L . ; /`

## OCR limitations (important)

Tesseract.js is a useful first pass, but **octave dots above/below numbered notes are not always reliably captured** from arbitrary images.

That means:

- OCR output may miss or misplace `^` / `.` markers.
- Manual correction in the notation editor is expected in real use.
- The app is intentionally designed so conversion still works even with imperfect OCR.

## Parsing/validation behavior

- Cleanup heuristics handle common OCR confusion (`I/l` as `1`, punctuation cleanup, whitespace normalization).
- Valid tokens are strict and based on the supported keyboard layout.
- Invalid tokens are never silently dropped; they are surfaced in the validation panel.
- Conversion preserves line order and line breaks.

## Troubleshooting

- If OCR is empty/noisy, try higher-contrast images and tighter crops.
- If output looks wrong, normalize and manually edit tokens before copying.
- If browser clipboard fails, use the TXT download button.

## Future improvements

- OpenCV preprocessing for better symbol segmentation and line cleanup.
- Model-based symbol classification for numbered notation primitives.
- Better octave-dot positioning detection (above/below number geometry).
- Confidence scoring per token and interactive correction helpers.

## Project structure

- `app/` UI + API route
- `components/` reusable UI blocks
- `lib/parser/` OCR, cleanup, normalize, validate, convert modules
- `lib/constants/` mappings + sample cases
- `types/` shared parser/conversion types
