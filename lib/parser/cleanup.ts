export function cleanupOcrText(rawText: string): string {
  const replacements: Array<[RegExp, string]> = [
    [/[|Iil]/g, '1'],
    [/[Oo]/g, '0'],
    [/[，、]/g, ' '],
    [/[“”‘’`´]/g, "'"]
  ];

  let cleaned = rawText;
  replacements.forEach(([pattern, value]) => {
    cleaned = cleaned.replace(pattern, value);
  });

  cleaned = cleaned
    .replace(/\r\n/g, '\n')
    .replace(/[(){}\[\]<>]/g, ' ')
    .replace(/[^0-9#.^\n\s]/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  return cleaned;
}
