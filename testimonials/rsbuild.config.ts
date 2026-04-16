import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginModuleFederation } from "@module-federation/rsbuild-plugin";

export default defineConfig({
  server: {
    port: 3001
  },
  plugins: [pluginReact(), pluginModuleFederation({
    name: 'testimonials',
    dts: false,
    exposes: {
      './Testimonials': './src/components/Testimonials.tsx',
    },
    shared: {
      react: { singleton: true, eager: true },
      "react-dom": { singleton: true, eager: true },
    },
  })],
});
