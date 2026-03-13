export interface ParseWarning {
  message: string;
  line?: number;
}

export interface TokenError {
  line: number;
  tokenIndex: number;
  token: string;
  reason: string;
}

export interface ParsedNotationResult {
  rawText: string;
  cleanedText: string;
  normalizedText: string;
  warnings: ParseWarning[];
  errors: TokenError[];
}

export interface NormalizeResult {
  normalizedText: string;
  warnings: ParseWarning[];
}

export interface ValidationResult {
  isValid: boolean;
  errors: TokenError[];
}

export interface ConvertedToken {
  note: string;
  key: string | null;
  line: number;
  tokenIndex: number;
}

export interface ConversionResult {
  outputText: string;
  convertedLines: string[];
  invalidTokens: TokenError[];
  tokens: ConvertedToken[];
}
