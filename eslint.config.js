const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

const mandra = require('./eslint');

const HEX_COLOR = '/#([0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\\b/';

module.exports = defineConfig([
  expoConfig,
  {
    ignores: [
      'dist/*',
      '.expo/*',
      'node_modules/*',
      'theme/generated/*',
      'global.css',
      'nativewind-env.d.ts',
      'expo-env.d.ts',
    ],
  },
  {
    plugins: { mandra },
    rules: {
      'mandra/no-comments': 'error',
      'import/no-cycle': 'error',
      'import/no-restricted-paths': [
        'error',
        {
          zones: [
            { target: './components', from: './features' },
            { target: './components/ui', from: './components/organisms' },
            { target: './components', from: './app' },
            { target: './features', from: './app' },
            { target: './hooks', from: './features' },
            { target: './hooks', from: './components' },
            { target: './hooks', from: './app' },
            { target: './theme', from: './app' },
            { target: './lib', from: './components' },
            { target: './lib', from: './hooks' },
            { target: './lib', from: './theme' },
            { target: './lib', from: './app' },
            { target: './lib', from: './features' },
            { target: './constants', from: './components' },
            { target: './constants', from: './hooks' },
            { target: './constants', from: './theme' },
            { target: './constants', from: './lib' },
            { target: './constants', from: './app' },
            { target: './constants', from: './features' },
            { target: './theme', from: './components' },
            { target: './theme', from: './features' },
            { target: './theme', from: './hooks' },
          ],
        },
      ],
    },
  },
  {
    files: [
      'app/**/*.{ts,tsx}',
      'components/**/*.{ts,tsx}',
      'features/**/*.{ts,tsx}',
      'hooks/**/*.{ts,tsx}',
    ],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: `Literal[value=${HEX_COLOR}]`,
          message: 'Use a theme token instead of a hex color.',
        },
        {
          selector: `TemplateElement[value.raw=${HEX_COLOR}]`,
          message: 'Use a theme token instead of a hex color.',
        },
      ],
    },
  },
]);
