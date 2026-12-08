import { defineConfig } from 'vitest/config';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';

export default defineConfig({
    root: __dirname,
    plugins: [nxViteTsPaths()],
    test: {
        environment: 'node',
        include: ['src/**/*.spec.ts'],
        reporters: ['default'],
        coverage: {
            reportsDirectory: '../../coverage/apps/api',
        },
    },
});
