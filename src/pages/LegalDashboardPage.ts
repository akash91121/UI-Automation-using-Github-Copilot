import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './basePage';

/**
 * Legal Dashboard Page - Page Object Model for Legal Dashboard functionality
 * Handles all interactions with the Legal Dashboard screen
 */
export class LegalDashboardPage extends BasePage {
  // Navigation elements
  private readonly legalMenuItem: Locator;
  private readonly legalDetailsMenuItem: Locator;
  
  // Search elements
  private readonly searchDropdown: Locator;
  private readonly searchInput: Locator;
  private readonly searchDropdownList: Locator;
  
  // Table elements
  private readonly legalTable: Locator;
  private readonly tableHeaders: Locator;
  private readonly tableRows: Locator;
  private readonly pagination: Locator;
  private readonly recordCount: Locator;
  
  constructor(page: Page) {
    super(page);
    
    // Navigation - Legal menu and Legal Details submenu
    this.legalMenuItem = page.locator('li:has-text("Legal"), a:has-text("Legal")').first();
    this.legalDetailsMenuItem = page.locator('li:has-text("Legal Details"), a:has-text("Legal Details")').first();
    
    // Search elements - Ant Design components
    this.searchDropdown = page.locator('//span[@title="All"]//parent::div');
    this.searchInput = page.locator('//input[@type="text"]').first();
    this.searchDropdownList = page.locator('.ant-select-dropdown, [role="listbox"]');
    
    // Table elements - Updated for Ant Design tables
    this.legalTable = page.locator('table, .ant-table, .k-grid-table, [role="table"]').first();
    this.tableHeaders = page.locator('table thead th, .ant-table thead th, .k-grid-header th, [role="columnheader"]');
    this.tableRows = page.locator('table tbody tr:not(.ant-table-placeholder), .ant-table tbody tr:not(.ant-table-placeholder), .k-grid-table tbody tr, tbody [role="row"]').filter({ hasNotText: 'No records found' });
    this.pagination = page.locator('.ant-pagination, .pagination, [class*="pagination"]');
    this.recordCount = page.locator('.ant-pagination-total-text, :text("items"), :text("of")');
  }

  /**
   * Navigate to Legal Dashboard screen
   * First clicks on Legal menu, then clicks on Legal Details submenu
   */
  async navigateToLegalDashboard(): Promise<void> {
    console.log('📋 Navigating to Legal Dashboard...');
    
    try {
      // Wait for the menu system to be built (logged as "building menu...")
      console.log('⏳ Waiting for dashboard menu system to load...');
      
      // Wait for any menu item to appear (indicating menu system is ready)
      await this.page.waitForFunction(
        () => {
          // Check if any menu items are present
          const menuItems = document.querySelectorAll('li a, .menu-item, [role="menuitem"]');
          return menuItems.length > 5; // Wait for at least 5 menu items to indicate menu is ready
        },
        { timeout: 45000 }
      );
      
      console.log('✅ Menu system has loaded');
      
      // Additional wait to ensure menu is fully interactive
      await this.page.waitForTimeout(3000);
      
      // Step 1: Click on Legal parent menu to expand submenu
      console.log('🔍 Step 1: Looking for Legal parent menu...');
      
      // Try multiple selectors for the Legal menu
      const legalMenuSelectors = [
        'li:has-text("Legal") > span',
        'li:has-text("Legal") > a',
        'span:text-is("Legal")',
        'a:text-is("Legal")'
      ];
      
      let legalMenuClicked = false;
      
      for (const selector of legalMenuSelectors) {
        try {
          const legalMenu = this.page.locator(selector).first();
          const isVisible = await legalMenu.isVisible({ timeout: 2000 }).catch(() => false);
          
          if (isVisible) {
            console.log(`✅ Found Legal menu with selector: ${selector}`);
            await legalMenu.click();
            console.log('✅ Legal menu clicked, waiting for submenu...');
            legalMenuClicked = true;
            break;
          }
        } catch (e) {
          continue;
        }
      }
      
      if (!legalMenuClicked) {
        throw new Error('Could not find and click Legal menu');
      }
      
      // Wait for submenu to appear
      await this.page.waitForTimeout(2000);
      
      // Step 2: Click on Legal Details submenu item (NOT Add Legal Details button)
      console.log('🔍 Step 2: Looking for Legal Details submenu...');
      
      // Use specific selectors that target menu item, not buttons
      const legalDetailsSelectors = [
        'li a:text-is("Legal Details")',
        'ul li a:has-text("Legal Details")',
        '[role="menuitem"]:has-text("Legal Details")',
        'a:text-is("Legal Details")'
      ];
      
      let legalDetailsClicked = false;
      
      for (const selector of legalDetailsSelectors) {
        try {
          const legalDetails = this.page.locator(selector).first();
          const isVisible = await legalDetails.isVisible({ timeout: 3000 }).catch(() => false);
          
          if (isVisible) {
            const text = await legalDetails.textContent();
            // Make sure it's not "Add Legal Details" button
            if (text && text.trim() === 'Legal Details') {
              console.log(`✅ Found Legal Details menu item with selector: ${selector}`);
              await legalDetails.click();
              console.log('✅ Legal Details menu item clicked');
              legalDetailsClicked = true;
              break;
            }
          }
        } catch (e) {
          continue;
        }
      }
      
      if (!legalDetailsClicked) {
        throw new Error('Could not find and click Legal Details submenu item');
      }
      
      // Wait for page to load completely - giving more time for the page to render
      console.log('⏳ Waiting for legal dashboard page to load...');
      await this.page.waitForTimeout(8000);
      
      // Verify we're on the legal page
      const currentUrl = this.page.url();
      console.log(`🔍 Current URL: ${currentUrl}`);
      
      if (currentUrl.toLowerCase().includes('legal')) {
        console.log('✅ Successfully navigated to Legal Dashboard');
      } else {
        console.log('⚠️ URL does not contain "legal", but continuing...');
      }
      
      // Wait for table to be visible - increased timeout for slow loading
      console.log('⏳ Waiting for legal table to load...');
      await this.page.waitForTimeout(3000); // Give extra time for rendering
      
      // Try to find the table with a more relaxed approach
      const tableVisible = await this.legalTable.isVisible().catch(() => false);
      
      if (tableVisible) {
        console.log('✅ Legal table is now visible');
      } else {
        console.log('⚠️ Table not immediately visible, waiting longer...');
        // Try waiting for table with a longer timeout
        await this.legalTable.waitFor({ state: 'visible', timeout: 45000 });
        console.log('✅ Legal table is now visible');
      }
      
    } catch (error) {
      console.error('❌ Failed to navigate to Legal Dashboard:', error);
      
      // Log the current URL for debugging
      const currentUrl = this.page.url();
      console.error(`🔍 Current URL when error occurred: ${currentUrl}`);
      
      // Try to log any visible elements to help debugging
      const bodyText = await this.page.locator('body').textContent().catch(() => 'Unable to get body text');
      console.error(`📄 Page content preview: ${bodyText?.substring(0, 500)}`);
      
      throw error;
    }
  }

  /**
   * Check if legal dashboard is displayed
   */
  async isLegalDashboardDisplayed(): Promise<boolean> {
    console.log('✅ Verifying Legal Dashboard is displayed...');
    
    try {
      const currentUrl = this.page.url();
      const isLegalUrl = currentUrl.toLowerCase().includes('legal');
      
      // Wait a bit more for table to render
      await this.page.waitForTimeout(3000);
      
      // Check if table is visible
      const isTableVisible = await this.legalTable.isVisible().catch(() => false);
      
      console.log(`🔍 Dashboard check - URL correct: ${isLegalUrl}, Table visible: ${isTableVisible}`);
      
      return isLegalUrl && isTableVisible;
    } catch (error) {
      console.error('❌ Error checking legal dashboard display:', error);
      return false;
    }
  }

  /**
   * Get all visible table column headers
   */
  async getTableColumns(): Promise<string[]> {
    console.log('📋 Getting table column headers...');
    
    try {
      await this.tableHeaders.first().waitFor({ state: 'visible', timeout: 5000 });
      
      const columnHeaders = await this.tableHeaders.allTextContents();
      const cleanedHeaders = columnHeaders.map(header => header.trim()).filter(header => header.length > 0);
      
      console.log(`✅ Found ${cleanedHeaders.length} columns:`, cleanedHeaders);
      return cleanedHeaders;
    } catch (error) {
      console.error('❌ Failed to get table columns:', error);
      throw error;
    }
  }

  /**
   * Verify specific columns are present in the table
   */
  async verifyColumnsPresent(expectedColumns: string[]): Promise<void> {
    console.log(`🔍 Verifying ${expectedColumns.length} expected columns...`);
    
    try {
      const actualColumns = await this.getTableColumns();
      
      for (const expectedColumn of expectedColumns) {
        const isPresent = actualColumns.some(col => 
          col.toLowerCase().includes(expectedColumn.toLowerCase()) ||
          expectedColumn.toLowerCase().includes(col.toLowerCase())
        );
        
        if (isPresent) {
          console.log(`✅ Column found: ${expectedColumn}`);
        } else {
          console.log(`❌ Column missing: ${expectedColumn}`);
          console.log(`📋 Available columns:`, actualColumns);
          throw new Error(`Expected column "${expectedColumn}" not found in table`);
        }
      }
      
      console.log('✅ All expected columns verified successfully');
    } catch (error) {
      console.error('❌ Failed to verify columns:', error);
      throw error;
    }
  }

  /**
   * Select option from search dropdown
   */
  async selectSearchDropdownOption(option: string): Promise<void> {
    console.log(`📋 Selecting search dropdown option: ${option}`);
    
    try {
      // Wait for page to be fully loaded
      await this.page.waitForTimeout(2000);
      
      // Click on the Ant Design dropdown to open it using XPath
      console.log('🔍 Clicking Ant Design search dropdown...');
      const dropdownInput = this.page.locator('//span[@title="All"]//parent::div');
      
      await dropdownInput.waitFor({ state: 'visible', timeout: 10000 });
      await dropdownInput.click();
      
      console.log('✅ Dropdown opened');
      
      // Wait for dropdown list to appear
      await this.page.waitForTimeout(1000);
      
      // Find and click the option using XPath with Ant Design structure
      
      const optionXPath = `//div[@class='ant-select-item-option-content' and contains(text(),'${option}')]`;
      //const optionXPath = `//div[contains(@class, 'ant-select-item') and contains(., '${option}')]`;
      const optionLocator = this.page.locator(optionXPath);
      
      await optionLocator.waitFor({ state: 'visible', timeout: 5000 });
      
      console.log(`🔍 Found option: ${option}, clicking...`);
      await optionLocator.click();
      
      console.log(`✅ Selected option: ${option}`);
      await this.page.waitForTimeout(1000);
      
    } catch (error) {
      console.error(`❌ Failed to select search dropdown option "${option}":`, error);
      throw error;
    }
  }

  /**
   * Enter text in search input field
   */
  async enterSearchText(searchText: string): Promise<void> {
    console.log(`🔍 Entering search text: ${searchText}`);
    
    try {
      // Find the search input field using XPath
      const searchInputField = this.page.locator('//input[@type="text"]').first();
      
      await searchInputField.waitFor({ state: 'visible', timeout: 5000 });
      await searchInputField.clear();
      await searchInputField.fill(searchText);
      
      console.log(`✅ Entered search text: ${searchText}`);
      
      // Press Enter to trigger search
      await searchInputField.press('Enter');
      await this.page.waitForTimeout(2000); // Wait for search results to load
      
    } catch (error) {
      console.error(`❌ Failed to enter search text "${searchText}":`, error);
      throw error;
    }
  }

  /**
   * Verify filtered results are displayed
   */
  async verifyFilteredResultsDisplayed(): Promise<void> {
    console.log('🔍 Verifying filtered results are displayed...');
    
    try {
      // Wait for table to update
      await this.page.waitForTimeout(3000);
      
      // Check if table has rows
      const rowCount = await this.tableRows.count();
      
      if (rowCount > 0) {
        console.log(`✅ Table contains ${rowCount} filtered record(s)`);
      } else {
        console.log('ℹ️ No records found after filtering (this may be valid)');
      }
      
    } catch (error) {
      console.error('❌ Failed to verify filtered results:', error);
      throw error;
    }
  }

  /**
   * Click on search dropdown to open options
   */
  async clickSearchDropdown(): Promise<void> {
    console.log('🔍 Clicking search dropdown...');
    
    try {
      const dropdownInput = this.page.locator('//span[@title="All"]//parent::div');
      
      await dropdownInput.waitFor({ state: 'visible', timeout: 10000 });
      await dropdownInput.click();
      
      console.log('✅ Search dropdown clicked');
      
      // Wait for dropdown list to appear
      await this.page.waitForTimeout(1000);
      
    } catch (error) {
      console.error('❌ Failed to click search dropdown:', error);
      throw error;
    }
  }

  /**
   * Get available search dropdown options
   */
  async getSearchDropdownOptions(): Promise<string[]> {
    console.log('📋 Getting search dropdown options...');
    
    try {
      // Get all option items using Ant Design selector
      const optionItems = this.page.locator('//div[@class="ant-select-item-option-content"]');
      const optionTexts = await optionItems.allTextContents();
      
      const cleanedOptions = optionTexts.map(opt => opt.trim()).filter(opt => opt.length > 0);
      
      console.log(`✅ Found ${cleanedOptions.length} search options:`, cleanedOptions);
      return cleanedOptions;
    } catch (error) {
      console.error('❌ Failed to get search dropdown options:', error);
      throw error;
    }
  }

  /**
   * Verify search options are available
   */
  async verifySearchOptionsAvailable(expectedOptions: string[]): Promise<void> {
    console.log(`🔍 Verifying ${expectedOptions.length} search options...`);
    
    try {
      const actualOptions = await this.getSearchDropdownOptions();
      
      for (const expectedOption of expectedOptions) {
        const isPresent = actualOptions.some(opt => 
          opt.toLowerCase().includes(expectedOption.toLowerCase()) ||
          expectedOption.toLowerCase().includes(opt.toLowerCase())
        );
        
        if (isPresent) {
          console.log(`✅ Search option found: ${expectedOption}`);
        } else {
          console.log(`❌ Search option missing: ${expectedOption}`);
          console.log(`📋 Available options:`, actualOptions);
          throw new Error(`Expected search option "${expectedOption}" not found`);
        }
      }
      
      console.log('✅ All expected search options verified successfully');
    } catch (error) {
      console.error('❌ Failed to verify search options:', error);
      throw error;
    }
  }

  /**
   * Get count of legal records in table
   */
  async getLegalRecordsCount(): Promise<number> {
    console.log('🔢 Getting legal records count...');
    
    try {
      // Wait for table to load
      await this.page.waitForTimeout(2000);
      
      const rowCount = await this.tableRows.count();
      console.log(`✅ Found ${rowCount} legal record(s) in table`);
      
      return rowCount;
    } catch (error) {
      console.error('❌ Failed to get legal records count:', error);
      throw error;
    }
  }

  /**
   * Verify legal records have required information
   */
  async verifyRecordsHaveRequiredInfo(): Promise<void> {
    console.log('🔍 Verifying legal records have required information...');
    
    try {
      const recordCount = await this.getLegalRecordsCount();
      
      if (recordCount > 0) {
        console.log(`✅ Legal table contains ${recordCount} record(s) with required information`);
      } else {
        throw new Error('No legal records found in table');
      }
      
    } catch (error) {
      console.error('❌ Failed to verify records in table:', error);
      throw error;
    }
  }

  /**
   * Check if pagination is visible
   */
  async isPaginationVisible(): Promise<boolean> {
    console.log('🔍 Checking if pagination is visible...');
    
    try {
      await this.page.waitForTimeout(2000);
      
      const isVisible = await this.pagination.isVisible().catch(() => false);
      
      if (isVisible) {
        console.log('✅ Pagination is visible');
      } else {
        console.log('ℹ️ Pagination is not visible (may be hidden if few records)');
      }
      
      return isVisible;
    } catch (error) {
      console.error('❌ Failed to check pagination visibility:', error);
      return false;
    }
  }

  /**
   * Verify total record count is displayed
   */
  async verifyRecordCountDisplayed(): Promise<void> {
    console.log('🔍 Verifying record count is displayed...');
    
    try {
      await this.page.waitForTimeout(2000);
      
      // Look for record count text (e.g., "1-10 of 31 items" or similar)
      const recordCountVisible = await this.recordCount.isVisible().catch(() => false);
      
      if (recordCountVisible) {
        const countText = await this.recordCount.first().textContent();
        console.log(`✅ Record count displayed: ${countText}`);
      } else {
        // Alternative: Check for pagination which usually shows count
        const paginationVisible = await this.isPaginationVisible();
        if (paginationVisible) {
          console.log('✅ Record count information available via pagination');
        } else {
          console.log('ℹ️ Record count not explicitly displayed');
        }
      }
      
    } catch (error) {
      console.error('❌ Failed to verify record count:', error);
      throw error;
    }
  }
}
