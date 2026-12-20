import type { SelectOption } from './select.types';

export const findOption = (options: SelectOption[], value?: string) =>
  options.find((option) => option.value === value);
