import { expect } from '@playwright/test';

export class TestHelper {
  /**
   * Generate random email address
   * @param prefix - Email prefix
   * @returns Random email address
   */
  static generateRandomEmail(prefix: string = 'test'): string {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `${prefix}_${timestamp}_${random}@example.com`;
  }

  /**
   * Generate random password
   * @param length - Password length
   * @returns Random password
   */
  static generateRandomPassword(length: number = 12): string {
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';
    
    const allChars = uppercase + lowercase + numbers + symbols;
    let password = '';
    
    // Ensure at least one character from each type
    password += uppercase[Math.floor(Math.random() * uppercase.length)];
    password += lowercase[Math.floor(Math.random() * lowercase.length)];
    password += numbers[Math.floor(Math.random() * numbers.length)];
    password += symbols[Math.floor(Math.random() * symbols.length)];
    
    // Fill remaining length
    for (let i = 4; i < length; i++) {
      password += allChars[Math.floor(Math.random() * allChars.length)];
    }
    
    // Shuffle password
    return password.split('').sort(() => 0.5 - Math.random()).join('');
  }

  /**
   * Wait for specified duration
   * @param ms - Milliseconds to wait
   */
  static async wait(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Format current date and time
   * @returns Formatted date string
   */
  static getCurrentDateTime(): string {
    return new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
  }

  /**
   * Validate email format
   * @param email - Email to validate
   * @returns Boolean indicating if email is valid
   */
  static isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Validate password strength
   * @param password - Password to validate
   * @returns Object with validation results
   */
  static validatePasswordStrength(password: string): {
    isValid: boolean;
    hasMinLength: boolean;
    hasUppercase: boolean;
    hasLowercase: boolean;
    hasNumber: boolean;
    hasSpecialChar: boolean;
  } {
    const minLength = password.length >= 12;
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(password);
    
    return {
      isValid: minLength && hasUppercase && hasLowercase && hasNumber && hasSpecialChar,
      hasMinLength: minLength,
      hasUppercase,
      hasLowercase,
      hasNumber,
      hasSpecialChar
    };
  }

  /**
   * Create test screenshot name
   * @param testName - Test name
   * @param status - Test status
   * @returns Screenshot filename
   */
  static createScreenshotName(testName: string, status: 'pass' | 'fail'): string {
    const sanitizedName = testName.replace(/[^a-zA-Z0-9]/g, '_');
    const timestamp = this.getCurrentDateTime();
    return `${sanitizedName}_${status}_${timestamp}`;
  }

  /**
   * Log test step
   * @param step - Step description
   * @param data - Optional data to log
   */
  static logStep(step: string, data?: any): void {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] 📝 ${step}`);
    if (data) {
      console.log(`[${timestamp}] 📊 Data:`, JSON.stringify(data, null, 2));
    }
  }

  /**
   * Assert soft expectation with custom message
   * @param actual - Actual value
   * @param expected - Expected value
   * @param message - Custom error message
   */
  static async softAssert(actual: any, expected: any, message: string): Promise<void> {
    try {
      expect(actual).toBe(expected);
      console.log(`✅ ${message}`);
    } catch (error) {
      console.error(`❌ ${message}: Expected ${expected}, but got ${actual}`);
      throw error;
    }
  }

  /**
   * Retry operation with exponential backoff
   * @param operation - Operation to retry
   * @param maxRetries - Maximum number of retries
   * @param delay - Initial delay in milliseconds
   */
  static async retryOperation<T>(
    operation: () => Promise<T>,
    maxRetries: number = 3,
    delay: number = 1000
  ): Promise<T> {
    let lastError: Error;
    
    for (let i = 0; i <= maxRetries; i++) {
      try {
        return await operation();
      } catch (error) {
        lastError = error as Error;
        
        if (i === maxRetries) {
          throw lastError;
        }
        
        const waitTime = delay * Math.pow(2, i);
        console.log(`⚠️ Attempt ${i + 1} failed, retrying in ${waitTime}ms...`);
        await this.wait(waitTime);
      }
    }
    
    throw lastError!;
  }
}