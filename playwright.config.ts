import { existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig, devices } from '@playwright/test';

const PRODUCTION_INPUTS = [
  'src',
  'public',
  'next.config.ts',
  'tsconfig.json',
  'package.json',
  'package-lock.json',
];

function latestModifiedAt(path: string): number {
  if (!existsSync(path)) {
    return 0;
  }

  const stats = statSync(path);

  if (!stats.isDirectory()) {
    return stats.mtimeMs;
  }

  return readdirSync(path).reduce((latest, entry) => {
    return Math.max(latest, latestModifiedAt(join(path, entry)));
  }, stats.mtimeMs);
}

function hasCurrentProductionBuild(): boolean {
  const buildIdPath = join(process.cwd(), '.next', 'BUILD_ID');

  if (!existsSync(buildIdPath)) {
    return false;
  }

  const builtAt = statSync(buildIdPath).mtimeMs;

  return PRODUCTION_INPUTS.every((input) => latestModifiedAt(input) <= builtAt);
}

// Standalone e2e still builds. A current production build is reused so the
// quality gate and Playwright do not compile the same application twice.
const webServerCommand = hasCurrentProductionBuild()
  ? 'npm run start'
  : 'npm run build && npm run start';

export default defineConfig({
  testDir: './e2e',
  use: {
    baseURL: 'http://127.0.0.1:3000',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],
  webServer: {
    command: webServerCommand,
    url: 'http://127.0.0.1:3000',
    reuseExistingServer: false,
    timeout: 180000,
  },
});
