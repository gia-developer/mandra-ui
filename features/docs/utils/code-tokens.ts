import { normalizeTokens, Prism } from 'prism-react-renderer';

import type { Tone } from '@/theme';

import { CODE_LANGUAGE, CODE_TOKEN_TONE } from '../constants/docs-code';

export type CodeToken = {
  content: string;
  tone: Tone;
};

const toneFor = (types: string[]): Tone => {
  for (let index = types.length - 1; index >= 0; index -= 1) {
    const tone = CODE_TOKEN_TONE[types[index]];
    if (tone) return tone;
  }
  return 'default';
};

export const tokenizeCode = (code: string): CodeToken[][] =>
  normalizeTokens(Prism.tokenize(code, Prism.languages[CODE_LANGUAGE])).map((line) =>
    line.map((token) => ({
      content: token.empty ? '' : token.content,
      tone: toneFor(token.types),
    }))
  );
