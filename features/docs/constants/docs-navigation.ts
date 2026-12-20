import type { NavSectionConfig } from '../types/docs.types';

export const DOCS_INTRODUCTION = 'Introduction';

export const DOCS_NAVIGATION: readonly NavSectionConfig[] = [
  {
    id: 'get-started',
    title: 'Get started',
    groups: [{ title: 'Overview', items: [DOCS_INTRODUCTION] }],
  },
  {
    id: 'components',
    title: 'Components',
    groups: [
      { title: 'Actions', items: ['Button', 'Toggle', 'Quick action', 'Lift to pay'] },
      {
        title: 'Forms',
        items: [
          'Label',
          'Input',
          'Textarea',
          'Field',
          'Select',
          'Checkbox',
          'Radio',
          'Radio group',
          'Switch',
          'Input OTP',
          'Date range',
          'Calendar',
          'Document picker',
        ],
      },
      {
        title: 'Display',
        items: [
          'Text',
          'Icon',
          'Avatar',
          'Badge',
          'Logo',
          'Orb',
          'Network mark',
          'Separator',
          'Skeleton',
          'Progress',
          'Backdrop',
        ],
      },
      {
        title: 'Feedback',
        items: ['Alert', 'Toast', 'State message', 'Call banner', 'Countdown', 'Signal row'],
      },
      {
        title: 'Layout and lists',
        items: [
          'Card',
          'Virtual card',
          'Tabs',
          'Screen heading',
          'Step indicator',
          'Page indicator',
          'List item',
          'Detail row',
          'Settings row',
          'Device row',
        ],
      },
      {
        title: 'Money and agents',
        items: [
          'Amount display',
          'Recipient check',
          'Biometric confirm',
          'Agent identity',
          'Limit row',
          'Permission expiry',
        ],
      },
    ],
  },
  {
    id: 'patterns',
    title: 'Patterns',
    groups: [
      {
        title: 'Navigation and overlays',
        items: ['Top bar', 'Tab bar', 'Dialog', 'Alert dialog', 'Bottom sheet'],
      },
      {
        title: 'Home and history',
        items: [
          'Balance header',
          'Transaction list',
          'Transaction detail',
          'History filters',
          'Filter options',
          'Notification list',
        ],
      },
      {
        title: 'Payments',
        items: [
          'Recipient picker',
          'Amount entry',
          'Payment review',
          'Payment request',
          'Receive details',
          'Date range picker',
        ],
      },
      {
        title: 'Safety',
        items: [
          'Scam alert',
          'Risk questions',
          'Payment cancelled',
          'Scam report',
          'Call warning',
          'Device security',
        ],
      },
      {
        title: 'Agents',
        items: [
          'Agent approval card',
          'Agent permissions',
          'Agent activity',
          'Blocked purchase',
          'Agent alerts',
          'Permission renewal',
          'Agent dispute',
          'Agent cart',
          'Agent card',
        ],
      },
      {
        title: 'Cards and settings',
        items: ['Card overview', 'Card details', 'Card settings', 'Settings menu'],
      },
      {
        title: 'Onboarding and KYC',
        items: [
          'Intro carousel',
          'Phone entry',
          'OTP verification',
          'Identity check steps',
          'Camera capture',
          'Verification status',
        ],
      },
    ],
  },
  {
    id: 'templates',
    title: 'Templates',
    groups: [
      {
        title: 'Banking',
        items: [
          'Basics',
          'Home and balance',
          'Transaction detail',
          'Send money',
          'Receive and request',
          'History',
          'Cards',
          'Notifications and settings',
        ],
      },
      {
        title: 'Onboarding',
        items: ['Welcome, sign up and log in', 'Identity check', 'New device and recovery'],
      },
      {
        title: 'Agents',
        items: [
          'Connect an agent',
          'Agent payment',
          'Agent control',
          'Agent activity and alerts',
          'Permission expiry and renewal',
          'Agent card',
          'Agent dispute',
          'Agent checkout',
        ],
      },
      {
        title: 'Safety',
        items: ['Scam prevention', 'Risk questions', 'Suspicious call', 'Report a scam'],
      },
      {
        title: 'States',
        items: ['Poor connection and offline', 'Empty, error and loading'],
      },
    ],
  },
];
