import { resolve } from "node:path";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type UserConfig } from "vite";

export interface ViteAppConfig {
  /** Dev server port. */
  port: number;
  /** Extra dev-server hostnames allowed to connect. */
  allowedHosts?: string[];
}

/**
 * Shared Vite config for React + Tailwind v4 apps. Expects Vite to run from the
 * app root (the `@` alias resolves to `<cwd>/src`).
 */
export function createViteConfig({
  port,
  allowedHosts,
}: ViteAppConfig): UserConfig {
  return defineConfig({
    resolve: {
      alias: {
        "@": resolve(process.cwd(), "src"),
      },
    },
    plugins: [
      // @vitejs/plugin-react v6 removed the old `babel.plugins` escape hatch;
      // React Compiler is enabled through the supported `compiler` option.
      react({ compiler: true }),
      tailwindcss(),
    ],
    server: {
      port,
      ...(allowedHosts ? { allowedHosts } : {}),
    },
  });
}
