import { defineConfig } from 'oxlint';

export default defineConfig({
  plugins: ['oxc', 'typescript', 'unicorn', 'import', 'promise', 'vue'],
  options: { typeAware: true, typeCheck: true },
  categories: { correctness: 'warn' },
  env: { builtin: true, es2026: true },
  ignorePatterns: [
    'dist',
    'storybook-static',
    '.storybook',
    'scripts',
    '.github',
    './preview.js',
    'README.md',
    '.storybook/local-preset.ts',
  ],
});
