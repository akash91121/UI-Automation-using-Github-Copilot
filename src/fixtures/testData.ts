export interface TestUser {
  username: string;
  email: string;
  password: string;
  role?: string;
}

export interface TestData {
  validUsers: TestUser[];
  invalidUsers: TestUser[];
  securityTestData: TestUser[];
  passwordTestData: {
    weakPasswords: string[];
    strongPasswords: string[];
  };
  errorMessages: {
    invalidCredentials: string;
    emptyFields: string;
    emptyUsername: string;
    emptyPassword: string;
  };
}

export const testData: TestData = {
  validUsers: [
    {
      username: 'amistry',
      email: 'amistry@callthecar.com',
      password: 'Password@123',
      role: 'admin'
    },
    {
      username: 'arun.r', 
      email: 'arun.r@callthecar.com',
      password: 'Ctc@1234567890',
      role: 'user'
    }
  ],
  
  invalidUsers: [
    {
      username: 'invalidUser',
      email: 'invalid@example.com', 
      password: 'WrongPassword123!'
    },
    {
      username: 'amistry',
      email: 'amistry@callthecar.com',
      password: 'WrongPass!'
    },
    {
      username: '',
      email: '',
      password: ''
    },
    {
      username: 'amistry',
      email: 'amistry@callthecar.com', 
      password: ''
    },
    {
      username: '',
      email: '',
      password: 'Password@123456'
    }
  ],
  
  securityTestData: [
    {
      username: "' OR '1'='1",
      email: "' OR '1'='1",
      password: "' OR '1'='1"
    },
    {
      username: '<script>alert(1)</script>',
      email: 'test@example.com',
      password: 'Password@123456'
    },
    {
      username: 'admin"; DROP TABLE users; --',
      email: 'admin@example.com',
      password: 'password'
    }
  ],
  
  passwordTestData: {
    weakPasswords: [
      '123456',
      'password',
      'admin',
      'test',
      '12345678'
    ],
    strongPasswords: [
      'Password123!@#',
      'MyStr0ng_P@ssw0rd',
      'C0mpl3x!P@ssw0rd#2024'
    ]
  },
  
  errorMessages: {
    invalidCredentials: 'That was an incorrect username or password. Please try again.',
    emptyFields: 'Username and password required', 
    emptyUsername: 'Username is required',
    emptyPassword: 'Password is required'
  }
};

export const urls = {
  login: 'https://ccerrts-dev.callthecar.com/',
  dashboard: 'https://ccerrts-dev.callthecar.com/dashboard',
  forgotPassword: 'https://ccerrts-dev.callthecar.com/account/forgotpassword',
  memberSearch: 'https://ccerrts-dev.callthecar.com/members/search'
};

// Member search test data
export interface MemberSearchData {
  searchTerms: {
    valid: string[];
    invalid: string[];
    malicious: string[];
    sqlInjection: string[];
  };
  filters: {
    status: string[];
    memberType: string[];
  };
  performance: {
    maxSearchTimeSeconds: number;
    maxLoadTimeSeconds: number;
  };
}

export const memberSearchData: MemberSearchData = {
  searchTerms: {
    valid: [
      'John',
      'Smith', 
      'john.doe@example.com',
      '12345',
      'Test User',
      'Member'
    ],
    invalid: [
      '', // Empty search
      'a', // Too short
      '@@@@', // Special characters only
      'xyz123nonexistent', // Unlikely to exist
    ],
    malicious: [
      '<script>alert("xss")</script>',
      '<img src=x onerror=alert(1)>',
      'javascript:alert(1)',
      '<svg onload=alert(1)>',
      '\x3Cscript\x3Ealert(1)\x3C/script\x3E'
    ],
    sqlInjection: [
      "'; DROP TABLE members; --",
      "' OR '1'='1",
      "1' UNION SELECT * FROM users --",
      "'; DELETE FROM members WHERE '1'='1' --",
      "admin'--",
      "' OR 1=1#",
      "1' AND (SELECT COUNT(*) FROM members)>0--"
    ]
  },
  filters: {
    status: [
      'Active',
      'Inactive', 
      'Pending',
      'Suspended',
      'All'
    ],
    memberType: [
      'Premium',
      'Standard',
      'Basic',
      'VIP',
      'All'
    ]
  },
  performance: {
    maxSearchTimeSeconds: 3,
    maxLoadTimeSeconds: 5
  }
};