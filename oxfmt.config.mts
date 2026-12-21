import { defineConfig } from 'oxfmt';

export default defineConfig({
  jsdoc: false,
  printWidth: 100,
  tabWidth: 2,
  useTabs: false,
  semi: true,
  singleQuote: true,
  quoteProps: 'consistent',
  trailingComma: 'all',
  bracketSpacing: true,
  arrowParens: 'always',
  proseWrap: 'always',
  singleAttributePerLine: true,
  sortPackageJson: { sortScripts: true },
  ignorePatterns: ['**/*.d.ts', 'dist'],
});
