import { definePreview } from '@storybook/vue3-vite';
import addonDocs from '@storybook/addon-docs';

// @ts-expect-error Built file.
import addon from '../dist/index.js';

import './style.css';

const preview = definePreview({
  addons: [addonDocs(), addon()],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
  initialGlobals: {
    background: { value: 'light' },
  },
});

export default preview;
