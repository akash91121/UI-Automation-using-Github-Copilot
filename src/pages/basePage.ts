import { Page, Locator, expect } from '@playwright/test';

export class BasePage {
  protected page: Page;
  protected baseURL: string;

  constructor(page: Page) {
    this.page = page;
    this.baseURL = process.env.BASE_URL || 'https://ccerrts-dev.callthecar.com/';
  }

  /**
   * Navigate to a specific URL
   * @param url - The URL to navigate to
   */
  async navigateTo(url: string): Promise<void> {
    await this.page.goto(url, { waitUntil: 'networkidle' });
  }

  /**
   * Wait for element to be visible
   * @param locator - The locator to wait for
   * @param timeout - Optional timeout in milliseconds
   */
  async waitForElement(locator: Locator, timeout: number = 100000): Promise<void> {
    await expect(locator).toBeVisible({ timeout });
  }

  /**
   * Wait for element to be hidden
   * @param locator - The locator to wait for
   * @param timeout - Optional timeout in milliseconds
   */
  async waitForElementToBeHidden(locator: Locator, timeout: number = 100000): Promise<void> {
    await expect(locator).toBeHidden({ timeout });
  }

  /**
   * Click on an element with retry mechanism
   * @param locator - The locator to click
   * @param options - Click options
   */
  async clickElement(locator: Locator, options?: { force?: boolean; timeout?: number }): Promise<void> {
    await this.waitForElement(locator);
    await locator.click(options);
  }

  /**
   * Fill text in an input field
   * @param locator - The input locator
   * @param text - The text to fill
   */
  async fillText(locator: Locator, text: string): Promise<void> {
    await this.waitForElement(locator);
    
    // For Material-UI inputs, click first to focus
    await locator.click();
    await this.page.waitForTimeout(500); // Brief wait for focus
    
    // Clear existing content
    await locator.selectText();
    await locator.press('Delete');
    
    // Fill the text
    await locator.fill(text);
    
    // Verify text was entered
    const enteredText = await locator.inputValue();
    if (enteredText !== text) {
      console.log(`⚠️ Text verification failed. Expected: "${text}", Actual: "${enteredText}"`);
      // Retry once
      await locator.clear();
      await locator.fill(text);
    }
  }

  /**
   * Get text content of an element
   * @param locator - The locator to get text from
   * @returns The text content
   */
  async getTextContent(locator: Locator): Promise<string> {
    await this.waitForElement(locator);
    const text = await locator.textContent();
    return text || '';
  }

  /**
   * Check if element is visible
   * @param locator - The locator to check
   * @returns Boolean indicating visibility
   */
  async isElementVisible(locator: Locator): Promise<boolean> {
    try {
      await expect(locator).toBeVisible({ timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Take screenshot
   * @param name - Screenshot name
   */
  async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({ 
      path: `reports/screenshots/${name}_${Date.now()}.png`,
      fullPage: true 
    });
  }

  /**
   * Wait for page to load completely
   */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Scroll element into view
   * @param locator - The locator to scroll to
   */
  async scrollToElement(locator: Locator): Promise<void> {
    await locator.scrollIntoViewIfNeeded();
  }

  /**
   * Select option from dropdown
   * @param selectLocator - The select element locator
   * @param option - The option to select
   */
  async selectOption(selectLocator: Locator, option: string): Promise<void> {
    await this.waitForElement(selectLocator);
    await selectLocator.selectOption(option);
  }

  /**
   * Assert element text
   * @param locator - The locator to check
   * @param expectedText - The expected text
   */
  async assertElementText(locator: Locator, expectedText: string): Promise<void> {
    await expect(locator).toHaveText(expectedText);
  }

  /**
   * Assert element contains text
   * @param locator - The locator to check
   * @param expectedText - The text that should be contained
   */
  async assertElementContainsText(locator: Locator, expectedText: string): Promise<void> {
    await expect(locator).toContainText(expectedText);
  }

  /**
   * Get current page title
   * @returns The page title
   */
  async getPageTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * Get current page URL
   * @returns The page URL
   */
  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }

  /**
   * Get the page instance
   * @returns The page instance
   */
  getPage(): Page {
    return this.page;
  }
}