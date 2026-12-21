import { defineConfig } from "tsdown";
import type { UserConfig } from "tsdown";

const NODE_TARGET = "node22.12";

export default defineConfig(async (options) => {
  const packageJson = (
    await import("./package.json", { with: { type: "json" } })
  ).default;
  const {
    bundler: { managerEntries, previewEntries, nodeEntries },
  } = packageJson;

  const commonConfig: UserConfig = {
    format: ["esm"],
    treeshake: true,
    clean: options.watch ? false : true,
    dts: { tsc: { build: true } },
    deps: {
      neverBundle: ["react", "react-dom", "@storybook/icons"],
    },
  };

  const configs: UserConfig[] = [];

  if (managerEntries.length) {
    configs.push({
      ...commonConfig,
      entry: managerEntries,
      target: "esnext",
      platform: "browser",
    });
  }

  if (previewEntries.length) {
    configs.push({
      ...commonConfig,
      entry: previewEntries,
      target: "esnext",
      platform: "browser",
      dts: { tsc: { build: true } },
    });
  }

  if (nodeEntries.length) {
    configs.push({
      ...commonConfig,
      entry: nodeEntries,
      target: NODE_TARGET,
      platform: "node",
    });
  }

  return configs;
});
