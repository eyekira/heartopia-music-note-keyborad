import { VALID_TOKENS } from '@/lib/constants/key-mapping';
import type { TokenError, ValidationResult } from '@/types/notation';

export function validateNormalizedText(input: string): ValidationResult {
  const errors: TokenError[] = [];

  const lines = input.replace(/\r\n/g, '\n').split('\n');
  lines.forEach((line, lineIndex) => {
    const tokens = line.split(/\s+/).filter(Boolean);
    tokens.forEach((token, tokenIndex) => {
      if (!VALID_TOKENS.has(token)) {
        errors.push({
          line: lineIndex + 1,
          tokenIndex: tokenIndex + 1,
          token,
          reason: 'Unsupported or malformed token'
        });
      }
    });
  });

  return {
    isValid: errors.length === 0,
    errors
  };
}
