// @ts-check
// Report-only target. See docs/mutation-testing.md for the baseline.
/** @type {import('@stryker-mutator/api/core').PartialStrykerOptions} */
export default {
  appendPlugins: ['@hughescr/stryker-bun-runner'],
  testRunner: 'bun',
  coverageAnalysis: 'perTest',
  mutate: ['src/tools/ast-grep/**/*.ts', '!src/tools/ast-grep/**/*.test.ts'],
  // Non-file path skips Stryker's TS 7-incompatible tsconfig preprocessor.
  tsconfigFile: 'tsconfig.stryker-unused.json',
  ignorePatterns: ['/.slim', '/dist'],
  thresholds: { high: 90, low: 85, break: null },
  reporters: ['clear-text', 'json'],
  // Separate file: the default name is the foreground-fallback report.
  jsonReporter: { fileName: 'reports/mutation/ast-grep.json' },
  concurrency: 2,
  bun: {
    bunPath: 'bun',
    timeout: 30000,
    testFiles: [
      'src/tools/ast-grep/cli.test.ts',
      'src/tools/ast-grep/cli-execution.test.ts',
      'src/tools/ast-grep/cli-recovery.test.ts',
      'src/tools/ast-grep/apply-rewrites.test.ts',
      'src/tools/ast-grep/utils.test.ts',
      'src/tools/ast-grep/tools.test.ts',
    ],
  },
};
