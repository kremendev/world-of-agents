import { createLogger, defineConfig } from 'vite';
import { configDefaults } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { hallUrl } from './plugin/hooks/port.mjs';
import { hostedCsp } from './server/csp';
import { quietWhenNoHall } from './server/quiet-logger';

export default defineConfig({
  plugins: [react(), hostedCsp()],
  customLogger: quietWhenNoHall(createLogger()),
  server: {
    // Only this machine can open the dev server. Don't pass --host unless you mean to share it on your network.
    host: 'localhost',
    port: 5173,
    // Vite's default lets any localhost origin read responses, and through the proxy that includes the hall's feed.
    cors: false,
    proxy: {
      '/api': {
        // The hall server. changeOrigin rewrites Host, so the hall's Host check passes.
        target: hallUrl(),
        changeOrigin: true,
        // If the hall dies mid-stream the proxy leaves the browser's side open, and the page never finds out.
        configure: (proxy) =>
          proxy.on('proxyRes', (proxyRes, _req, res) =>
            proxyRes.on('close', () => {
              if (!res.writableEnded) res.destroy();
            }),
          ),
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    // before each run: the temp folders a killed run left behind, older than an hour (tests/sweep-temp.ts)
    globalSetup: ['./tests/global-setup.ts'],
    // A test under plugin/ is the mod's, run by `claude plugin test plugin` in the engine's own kit, not by Vitest.
    exclude: [...configDefaults.exclude, 'plugin/**'],
    // No styles in tests, except the stylesheet as text: layout.test.ts checks a rule in it.
    css: { include: [/index\.css\?raw$/] },
  },
});
