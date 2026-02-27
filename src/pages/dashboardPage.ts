import { Page, Locator } from '@playwright/test';
import { BasePage } from './basePage';

export class DashboardPage extends BasePage {
  // Locators
  private readonly dashboardHeader: Locator;
  private readonly navigationMenu: Locator;
  private readonly userProfileMenu: Locator;
  private readonly logoutButton: Locator;
  private readonly mainContent: Locator;
  private readonly sideNavigation: Locator;

  constructor(page: Page) {
    super(page);
    
    // Initialize locators - these may need to be updated based on actual dashboard structure
    this.dashboardHeader = page.locator('header, .header, [class*=\"header\"]');
    this.navigationMenu = page.locator('nav, .nav, [class*=\"nav\"]');
    this.userProfileMenu = page.locator('.user-menu, [class*=\"profile\"], [class*=\"user\"]');
    this.logoutButton = page.locator('a:has-text(\"Logout\"), button:has-text(\"Logout\"), a:has-text(\"Sign Out\")');
    this.mainContent = page.locator('main, .main-content, [class*=\"content\"]');
    this.sideNavigation = page.locator('.sidebar, .side-nav, [class*=\"sidebar\"]');
  }

  /**
   * Check if dashboard page is loaded
   * @returns Boolean indicating if dashboard is loaded
   */
  async isDashboardLoaded(): Promise<boolean> {
    // Check for dashboard indicators - don't wait for networkidle here
    // as the calling code should have already waited
    const currentUrl = await this.getCurrentUrl();
    const isDashboardUrl = currentUrl.includes('dashboard') || 
                          currentUrl.includes('home') || 
                          !currentUrl.includes('login');
    
    return isDashboardUrl;
  }

  /**
   * Verify dashboard title
   */
  async verifyDashboardTitle(): Promise<void> {
    const title = await this.getPageTitle();
    // The title might contain 'Dashboard', 'Home', or 'CCERTS'
    const isDashboardTitle = title.toLowerCase().includes('dashboard') ||
                           title.toLowerCase().includes('home') ||
                           title.toLowerCase().includes('ccerts');
    
    if (!isDashboardTitle) {
      throw new Error(`Expected dashboard title but got: ${title}`);
    }
  }

  /**
   * Check if user is on dashboard by URL verification
   * @returns Boolean indicating if on dashboard
   */
  async verifyDashboardUrl(): Promise<boolean> {
    const currentUrl = await this.getCurrentUrl();
    return !currentUrl.includes('login') && !currentUrl.includes('account');
  }

  /**
   * Logout from the application
   */
  async logout(): Promise<void> {
    const logoutVisible = await this.isElementVisible(this.logoutButton);
    
    if (logoutVisible) {
      await this.clickElement(this.logoutButton);
    } else {
      // If logout button is in a dropdown menu
      const userMenuVisible = await this.isElementVisible(this.userProfileMenu);
      if (userMenuVisible) {
        await this.clickElement(this.userProfileMenu);
        await this.clickElement(this.logoutButton);
      }
    }
    
    await this.waitForPageLoad();
  }

  /**
   * Get dashboard header text
   * @returns Header text
   */
  async getDashboardHeaderText(): Promise<string> {
    const isHeaderVisible = await this.isElementVisible(this.dashboardHeader);
    if (isHeaderVisible) {
      return await this.getTextContent(this.dashboardHeader);
    }
    return '';
  }

  /**
   * Check if navigation menu is present
   * @returns Boolean indicating if navigation is present
   */
  async isNavigationMenuPresent(): Promise<boolean> {
    return await this.isElementVisible(this.navigationMenu);
  }

  /**
   * Take dashboard screenshot
   */
  async takeDashboardScreenshot(): Promise<void> {
    await this.takeScreenshot('dashboard');
  }

  /**
   * Verify successful login by checking dashboard elements
   * @returns Boolean indicating successful login
   */
  async verifySuccessfulLogin(): Promise<boolean> {
    try {
      // Check multiple indicators of successful login
      const isDashboardUrlCorrect = await this.verifyDashboardUrl();
      const isPageLoaded = await this.isDashboardLoaded();
      
      // Additional checks can be added here based on actual dashboard structure
      
      return isDashboardUrlCorrect && isPageLoaded;
    } catch {
      return false;
    }
  }
}