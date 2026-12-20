import { defineMain } from '@storybook/vue3-vite/node';
import vue from '@vitejs/plugin-vue'

const config = defineMain({
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|ts|tsx)"],
  addons: ["@storybook/addon-links", import.meta.resolve("./local-preset.ts"), "@storybook/addon-docs"],
  framework: '@storybook/vue3-vite',

  async viteFinal(config) {
    const { mergeConfig } = await import('vite');
    return mergeConfig(config, {
      plugins: [vue()],
      optimizeDeps: {
        include: ['storybook-dark-mode'],
      },
    });
  }
});
export default config;
