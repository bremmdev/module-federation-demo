import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginModuleFederation } from "@module-federation/rsbuild-plugin";

export default defineConfig({
  server: {
    port: 3000
  },
  plugins: [pluginReact(), pluginModuleFederation({
    name: 'host',
    remotes: {
      testimonials: 'testimonials@http://localhost:3001/mf-manifest.json',
    },
    shared: {
      react: { singleton: true, eager: true },
      "react-dom": { singleton: true, eager: true },
    },
  }),
  ],
});
