import type { NormalizeResult, ParseWarning } from '@/types/notation';

const SHARP_ALLOWED = new Set(['1', '2', '4', '5', '6']);

export function normalizeToken(rawToken: string): { token: string; warning?: ParseWarning } {
  let token = rawToken.trim();
  if (!token) return { token: '' };

  token = token.replace(/^\.+/, '').replace(/\.+$/, (dots) => (dots.length ? '.' : ''));

  const digit = token.match(/[1-7]/)?.[0] ?? '';
  const sharp = token.includes('#');
  const highCount = (token.match(/\^/g) || []).length;
  const low = token.includes('.');

  if (!digit) {
    return { token, warning: { message: `Could not infer degree for token "${rawToken}"` } };
  }

  if (sharp && !SHARP_ALLOWED.has(digit)) {
    return {
      token: `${digit}#${highCount > 0 ? '^'.repeat(Math.min(highCount, 2)) : low ? '.' : ''}`,
      warning: { message: `Sharp is unusual for degree ${digit}; please verify manually.` }
    };
  }

  const octave = highCount > 0 ? '^'.repeat(Math.min(highCount, 2)) : low ? '.' : '';
  return { token: `${digit}${sharp ? '#' : ''}${octave}` };
}

export function normalizeParsedText(input: string): NormalizeResult {
  const warnings: ParseWarning[] = [];
  const normalizedLines = input
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => {
      const tokens = line
        .split(/\s+/)
        .filter(Boolean)
        .map((rawToken) => {
          const result = normalizeToken(rawToken);
          if (result.warning) warnings.push(result.warning);
          return result.token;
        })
        .filter(Boolean);
      return tokens.join(' ');
    });

  return {
    normalizedText: normalizedLines.join('\n'),
    warnings
  };
}
