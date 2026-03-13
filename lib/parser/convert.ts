import { NOTE_TO_KEY } from '@/lib/constants/key-mapping';
import type { ConversionResult, TokenError } from '@/types/notation';

export function convertNormalizedNotesToKeys(input: string): ConversionResult {
  const invalidTokens: TokenError[] = [];
  const tokens: ConversionResult['tokens'] = [];

  const convertedLines = input
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line, lineIndex) => {
      const lineTokens = line.split(/\s+/).filter(Boolean);
      const converted = lineTokens.map((token, tokenIndex) => {
        const mappedKey = NOTE_TO_KEY[token] ?? null;
        tokens.push({ note: token, key: mappedKey, line: lineIndex + 1, tokenIndex: tokenIndex + 1 });

        if (!mappedKey) {
          invalidTokens.push({
            line: lineIndex + 1,
            tokenIndex: tokenIndex + 1,
            token,
            reason: 'No keyboard mapping for token'
          });
          return `[${token}]`;
        }

        return mappedKey;
      });

      return converted.join(' ');
    });

  return {
    outputText: convertedLines.join('\n'),
    convertedLines,
    invalidTokens,
    tokens
  };
}
