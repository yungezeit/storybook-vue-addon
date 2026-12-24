#!/usr/bin/env node

import { execFileSync } from 'node:child_process';

const { bump, dryRun, quiet, useVersion } = JSON.parse(process.env.ARG_0 ?? '{}');
const version = useVersion || bump;

if (!version) {
  throw new Error('Auto did not provide a version bump.');
}

if (dryRun) {
  if (quiet) {
    console.log(version);
  } else {
    console.log(`Would have published: ${version}`);
  }
  process.exit(0);
}

execFileSync(
  'pnpm',
  ['version', version, '--no-commit-hooks', '-m', 'Bump version to: %s [skip ci]'],
  { stdio: 'inherit' },
);
