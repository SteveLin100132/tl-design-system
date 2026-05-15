import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  stories: ["../src/empty.stories.tsx"],
  addons: ["@storybook/addon-essentials", "@storybook/addon-interactions"],
};

export default config;
