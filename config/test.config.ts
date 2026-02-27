export interface TestEnvironment {
  name: string;
  baseURL: string;
  timeout: number;
  retries: number;
}

export interface TestConfig {
  environments: {
    dev: TestEnvironment;
    staging: TestEnvironment;
    production: TestEnvironment;
  };
  browsers: string[];
  defaultTimeout: number;
  screenshot: {
    mode: 'off' | 'only-on-failure' | 'on';
    fullPage: boolean;
  };
  video: {
    mode: 'off' | 'on' | 'retain-on-failure';
  };
  parallel: {
    workers: number;
  };
}

export const testConfig: TestConfig = {
  environments: {
    dev: {
      name: 'Development',
      baseURL: 'https://ccerrts-dev.callthecar.com/',
      timeout: 30000,
      retries: 2
    },
    staging: {
      name: 'Staging',
      baseURL: 'https://ccerrts-staging.callthecar.com/',
      timeout: 30000,
      retries: 1
    },
    production: {
      name: 'Production',
      baseURL: 'https://ccerrts.callthecar.com/',
      timeout: 60000,
      retries: 0
    }
  },
  browsers: ['chromium', 'firefox'],
  defaultTimeout: 30000,
  screenshot: {
    mode: 'only-on-failure',
    fullPage: true
  },
  video: {
    mode: 'retain-on-failure'
  },
  parallel: {
    workers: 2
  }
};

export const getCurrentEnvironment = (): TestEnvironment => {
  const env = process.env.TEST_ENV || 'dev';
  return testConfig.environments[env as keyof typeof testConfig.environments];
};