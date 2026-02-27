<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## CCERTS Test Automation Project

This project uses Playwright with TypeScript and Cucumber framework for testing the CCERTS application at https://ccerrts-dev.callthecar.com/

### Project Structure
- `/src/pages/` - Page Object Model classes
- `/src/steps/` - Cucumber step definitions  
- `/features/` - Gherkin feature files
- `/src/fixtures/` - Test fixtures and data
- `/src/utils/` - Utility functions and helpers
- `/config/` - Configuration files

### Development Guidelines
- Follow Page Object Model pattern
- Use proper TypeScript typing
- Implement comprehensive error handling
- Use meaningful assertion messages
- Avoid hard sleeps, use proper wait strategies
- Follow naming conventions for test files and functions

### Testing Standards
- Use role-based locators when possible
- Implement both positive and negative test scenarios
- Include security testing (SQL injection, XSS)
- Add performance and accessibility checks
- Maintain data-driven test approach