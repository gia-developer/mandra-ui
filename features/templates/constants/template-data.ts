export const TEMPLATE_USER = {
  greeting: 'Good morning',
  name: 'Gianna',
  initials: 'GR',
} as const;

export const TEMPLATE_HOLDER = {
  name: 'Gianna Russo',
  initials: 'GR',
  phone: '+34 612 345 678',
} as const;

export const TEMPLATE_AGENT = {
  name: 'Shopping Agent',
  company: 'by Acme AI',
  status: 'verified',
} as const;

export const TEMPLATE_MARCO = {
  name: 'Marco Bellini',
  initials: 'MB',
  account: 'IT60 •••• 4821',
  iban: 'IT60 X054 2811 1010 0000 0124 821',
} as const;

export const TEMPLATE_LENA = {
  name: 'Lena Vogt',
  initials: 'LV',
  account: 'DE89 •••• 3000',
} as const;

export const TEMPLATE_ACME = {
  name: 'Acme Inc.',
  initials: 'AI',
  account: 'ES91 •••• 1332',
} as const;

export const TEMPLATE_BALANCE = {
  label: 'Available balance',
  whole: '€12,480',
  decimals: '.50',
  available: 'Available: €12,480.50',
} as const;

export const TEMPLATE_RENT = {
  whole: '€680',
  decimals: '.00',
  reference: 'RENT-NOV',
  date: 'Nov 27, 2026, 10:42',
  transactionId: 'TX-48213907',
} as const;

export const TEMPLATE_GROCERIES = {
  store: 'Grocer Co.',
  whole: '€84',
  decimals: '.20',
  reference: 'GROCERIES',
} as const;

export const TEMPLATE_PAYMENT_DETAILS = [
  { label: 'From', value: 'Everyday •• 4821' },
  { label: 'Arrives', value: 'In seconds' },
  { label: 'Reference', value: TEMPLATE_RENT.reference },
];

export const TEMPLATE_CARD = {
  lastDigits: '9012',
  number: '0000 1234 5678 9012',
  validThru: '12/29',
  cvv: '000',
} as const;

export const TEMPLATE_CARD_LABELS = {
  details: 'Details',
  freeze: 'Freeze',
  unfreeze: 'Unfreeze',
  manage: 'Manage',
};
