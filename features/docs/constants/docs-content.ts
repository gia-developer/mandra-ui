import { EDITION } from '@/constants/edition';

export const DOCS_BRAND = 'Mandra UI';

const DOCS_HOME_BY_EDITION = {
  open: {
    title: 'Mandra UI',
    description:
      'Open source fintech components for React Native, built from the Mandra UI Figma kit. Free under the MIT license, in dark and light. Pages marked Pro come with Mandra UI Pro.',
  },
  pro: {
    title: 'Mandra UI Pro',
    description:
      'Fintech components for React Native, built from the Mandra UI Pro Figma kit. Every component uses the same theme tokens in dark and light.',
  },
} as const;

export const DOCS_HOME = {
  ...DOCS_HOME_BY_EDITION[EDITION],
  sectionsTitle: 'Explore the kit',
  sectionsDescription:
    'The kit is split in three parts. Start with the components, then see how they come together.',
};

export const DOCS_LABELS = {
  introduction: 'Introduction',
  gettingStarted: 'Getting started',
  soon: 'Soon',
  pro: 'Pro',
  proFlow: 'Comes with Mandra UI Pro.',
  getPro: 'Get Mandra UI Pro',
  examples: 'Examples',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  switchToLight: 'Switch to light mode',
  switchToDark: 'Switch to dark mode',
  notFoundTitle: 'Component not found',
  notFoundDescription: 'This component is not documented yet.',
  backHome: 'Back to introduction',
  code: 'Code',
  copyCode: 'Copy code',
  copied: 'Copied',
  specimens: 'Examples',
  sections: 'Sections',
  search: 'Search',
  searchPlaceholder: 'Search components and patterns',
  searchTrigger: 'Search docs',
  searchShortcut: '⌘K',
  searchEmpty: 'Nothing matches your search.',
  onThisPage: 'On this page',
  previous: 'Previous',
  next: 'Next',
  ready: 'ready',
  planned: 'planned',
  expandGroup: 'Show',
  collapseGroup: 'Hide',
  openInApp: 'Open in app',
  flow: 'Flow',
  templatesTitle: 'Templates',
  screens: 'screens',
  flowNotFound: 'This flow is not built yet.',
};

export const DOCS_LAYER_LABEL = {
  atom: 'Atom',
  molecule: 'Molecule',
  organism: 'Organism',
} as const;

export const DOCS_SECTION_DESCRIPTION = {
  'get-started': 'What the kit is and how it is organised.',
  components: 'The building blocks: actions, forms, display, feedback and lists.',
  patterns: 'Product blocks made of components: payments, agents, safety and more.',
  templates: 'Full screens and flows built from patterns, ready to open in the app.',
} as const;

const DOCS_TEMPLATES_BY_EDITION = {
  open: 'The five demo flows of the Figma kit, built as real screens from the patterns. Open a flow to see every screen, or open it in the app to tap through it. The other twenty flows come with Mandra UI Pro.',
  pro: 'The 25 flows of the Figma kit, built as real screens from the patterns. Open a flow to see every screen, or open it in the app to tap through it.',
} as const;

export const DOCS_TEMPLATES = {
  title: 'Templates',
  description: DOCS_TEMPLATES_BY_EDITION[EDITION],
};
