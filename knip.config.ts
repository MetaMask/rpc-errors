import type { KnipConfig } from 'knip';

const config: KnipConfig = {
  ignoreDependencies: [
    // Invoked through `yarn allow-scripts`, configured in `package.json`.
    '@lavamoat/allow-scripts',
    // Referenced from `package.json` (`lavamoat`), not code.
    '@lavamoat/preinstall-always-fail',
  ],
};

export default config;
