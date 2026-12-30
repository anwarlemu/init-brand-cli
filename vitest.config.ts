import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const registry = fileURLToPath(new URL('./registry/', import.meta.url));
export default defineConfig({
	resolve: { alias: [{ find: /^@\/(react|lib)\//, replacement: `${registry}$1/` }] },
	esbuild: { jsx: 'automatic' },
	test: { include: ['test/**/*.test.ts'], testTimeout: 180000 },
});
