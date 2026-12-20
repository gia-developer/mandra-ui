const THOUSANDS = /\B(?=(\d{3})+(?!\d))/g;

export type AmountParts = {
  whole: string;
  decimals: string;
};

export const splitAmount = (value: number, symbol: string, sign = ''): AmountParts => {
  const [integer, fraction] = Math.abs(value).toFixed(2).split('.');
  return { whole: `${sign}${symbol}${integer.replace(THOUSANDS, ',')}`, decimals: `.${fraction}` };
};

export const parseAmountInput = (text: string) => {
  const clean = text.replace(/[^\d.]/g, '');
  const [integer, ...rest] = clean.split('.');
  return rest.length ? `${integer}.${rest.join('').slice(0, 2)}` : integer;
};
