# CCERTS Test Automation Framework

A comprehensive test automation framework for the CCERTS application using Playwright with TypeScript and Cucumber BDD framework.

## 🚀 Project Overview

This project provides end-to-end test automation for the CCERTS application (https://ccerrts-dev.callthecar.com/) with a focus on:
- **Login functionality** 
- **Security testing** (SQL injection, XSS)
- **UI/UX validation**
- **Performance testing**
- **Accessibility testing**

## 📣 Client POC Deck

For a high-level, business-focused presentation (slides-ready), see the client deck:
- [docs/Client_POC_Deck.md](docs/Client_POC_Deck.md)

It includes overview, AI-driven development process, embedded screenshots, key metrics guidance, a traditional vs. AI comparison, and business value.

## 📁 Project Structure

```
├── .github/
│   └── copilot-instructions.md    # GitHub Copilot workspace instructions
├── config/
│   └── test.config.ts             # Test configuration
├── features/                      # Cucumber feature files (Gherkin)
│   ├── login.feature
│   └── forgotPassword.feature
├── src/
│   ├── pages/                     # Page Object Model
│   │   ├── basePage.ts
│   │   ├── loginPage.ts
│   │   └── dashboardPage.ts
│   ├── steps/                     # Cucumber step definitions  
│   │   └── loginSteps.ts
│   ├── utils/                     # Utility functions
│   │   ├── browserManager.ts
│   │   └── testHelper.ts
│   ├── fixtures/                  # Test data and fixtures
│   │   └── testData.ts
│   └── hooks/                     # Test hooks (setup/teardown)
│       └── hooks.ts
├── reports/                       # Test reports and screenshots
├── package.json                   # Node.js dependencies
├── playwright.config.ts           # Playwright configuration
├── cucumber.js                    # Cucumber configuration
├── tsconfig.json                  # TypeScript configuration
└── .env                          # Environment variables
```

## 🛠️ Technology Stack

- **Playwright** - Cross-browser automation
- **TypeScript** - Type-safe JavaScript
- **Cucumber** - Behavior Driven Development
- **Node.js** - Runtime environment
- **Allure** - Test reporting
- **ESLint** - Code linting
- **Prettier** - Code formatting

## ⚡ Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ccerts-test-automation
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npx playwright install
   ```

4. **Configure environment** (Optional)
   ```bash
   cp .env.example .env
   # Edit .env file with your configuration
   ```

## 🏃‍♂️ Running Tests

### All Tests
```bash
npm test
```

### Headed Mode (with browser UI)
```bash
npm run test:headed
```

### Debug Mode
```bash
npm run test:debug
```

### Specific Tags
```bash
# Smoke tests only
npm test -- --tags "@Smoke"

# Security tests only  
npm test -- --tags "@Security"

# Login tests only
npm test -- --tags "@Login"
```

### Specific Feature
```bash
npx cucumber-js features/login.feature
```

## 🎯 Test Scenarios

### Login Functionality
- ✅ Valid login credentials
- ❌ Invalid login credentials  
- 🔒 Empty field validation
- 🛡️ SQL injection protection
- 🚨 XSS attack protection
- 🎨 UI element validation
- ⚡ Performance testing

### Forgot Password
- 📧 Valid email reset request
- ❌ Invalid email handling
- 🛡️ Security vulnerability testing

## 🔧 Configuration

### Environment Variables (.env)
```env
BASE_URL=https://ccerrts-dev.callthecar.com/
HEADLESS=false
TEST_USERNAME=testuser1
TEST_PASSWORD=Password123!
TIMEOUT=30000
```

### Browser Configuration
Tests run on:
- ✅ Chromium
- ✅ Firefox

## 📊 Reporting

### HTML Report
```bash
npm run test:report
```

### Allure Report
```bash
npx allure serve reports/allure-results
```

Reports are generated in:
- `reports/cucumber-report.html` - Cucumber HTML report
- `reports/allure-results/` - Allure results
- `reports/playwright-report/` - Playwright HTML report

## 🧪 Test Data Management

Test data is centralized in `src/fixtures/testData.ts`:

```typescript
export const testData = {
  validUsers: [
    { username: 'testuser1', password: 'Password123!' }
  ],
  invalidUsers: [
    { username: 'invalid', password: 'wrong' }  
  ],
  securityTestData: [
    { username: \"' OR '1'='1\", password: \"' OR '1'='1\" }
  ]
};
```

## 🏗️ Page Object Model

Each page has its own class with:
- **Locators** - Element selectors
- **Actions** - User interactions  
- **Assertions** - Validation methods

Example:
```typescript
class LoginPage extends BasePage {
  private emailInput = this.page.locator('input[type=\"email\"]');
  
  async login(email: string, password: string) {
    await this.fillText(this.emailInput, email);
    // ...
  }
}
```

## 🔒 Security Testing

### SQL Injection Tests
```gherkin
Scenario: Prevent SQL injection
  When user enters username \"' OR '1'='1\"
  Then login should fail securely
```

### XSS Protection Tests  
```gherkin
Scenario: Prevent XSS attacks
  When user enters \"<script>alert(1)</script>\"
  Then no malicious code executes
```

## ⚡ Performance Testing

- Page load time validation
- Element visibility timeouts
- Network request monitoring
- Resource usage tracking

## 🐛 Debugging

### Debug Mode
```bash
npm run test:debug
```

### Screenshots
Automatic screenshots on failure in `reports/screenshots/`

### Console Logs
Browser console logs captured in test output

### Video Recording
Failed tests recorded in `reports/videos/`

## 📝 Best Practices

### 1. Locator Strategy
- Use `role` locators when possible
- Prefer `data-testid` over CSS selectors
- Avoid XPath for better performance

### 2. Wait Strategies  
- Use `waitForElement()` instead of `setTimeout()`
- Wait for network idle on navigation
- Use proper loading state waits

### 3. Error Handling
- Comprehensive try-catch blocks
- Meaningful error messages
- Screenshot capture on failures

### 4. Code Organization
- Follow Page Object Model
- Keep step definitions simple
- Use utility functions for common operations

## 🚀 CI/CD Integration

### GitHub Actions Example
```yaml
name: E2E Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npm test
```

## 📈 Extending the Framework

### Adding New Pages
1. Create page class in `src/pages/`
2. Extend `BasePage`
3. Add locators and methods
4. Export from page class

### Adding New Tests
1. Create `.feature` file in `features/`
2. Add step definitions in `src/steps/`
3. Update test data if needed

### Adding New Utilities
1. Add functions to `src/utils/`
2. Import in step definitions
3. Add TypeScript types

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)  
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Troubleshooting

### Common Issues

**Browser not found**
```bash
npx playwright install
```

**Tests timing out**
- Increase timeout in `playwright.config.ts`
- Check network connectivity
- Verify application availability

**Element not found**
- Update locators in page objects
- Check element loading states
- Verify DOM structure changes

## 📞 Support

For questions and support:
- Create an issue in the repository
- Contact the QA team
- Check existing documentation

---

**Happy Testing! 🧪✨**