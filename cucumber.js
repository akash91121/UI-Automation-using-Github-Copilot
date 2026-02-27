module.exports = {
  default: {
    require: [
      'ts-node/register',
      './src/hooks/hooks.ts',
      './src/steps/*.ts'
    ],
    requireModule: [
      'ts-node/register'
    ],
    format: [
      'progress-bar',
      'json:reports/cucumber-report.json',
      'html:reports/cucumber-report.html'
    ],
    formatOptions: {
      snippetInterface: 'async-await',
      colorsEnabled: true
    },
    parallel: 1,
    dryRun: false,
    retry: 0,
    failFast: false,
    strict: false,
    worldParameters: {
      parallel: false
    }
  }
};