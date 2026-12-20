import type { TextInputProps } from 'react-native';

type NoAutofillProps = Pick<
  TextInputProps,
  'autoComplete' | 'autoCorrect' | 'spellCheck' | 'importantForAutofill' | 'textContentType'
> & { dataSet: Record<string, string> };

export const NO_AUTOFILL_PROPS: NoAutofillProps = {
  autoComplete: 'off',
  autoCorrect: false,
  spellCheck: false,
  importantForAutofill: 'no',
  textContentType: 'none',
  dataSet: { lpignore: 'true', '1pIgnore': 'true', formType: 'other' },
};
