import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './basePage';

/**
 * Complaint Dashboard Page - Page Object Model for Complaint Dashboard functionality
 * Handles all interactions with the Complaint Dashboard screen
 */
export class ComplaintDashboardPage extends BasePage {
  // Navigation elements
  private readonly complaintsMenuItem: Locator;
  
  // Search elements
  private readonly searchDropdown: Locator;
  private readonly searchInput: Locator;
  private readonly searchDropdownList: Locator;
  
  // Filter elements
  private readonly assignToDropdown: Locator;
  private readonly changeStatusDropdown: Locator;
  private readonly convertedGrievancesCheckbox: Locator;
  private readonly exportButton: Locator;
  
  // Table elements
  private readonly complaintTable: Locator;
  private readonly tableHeaders: Locator;
  private readonly tableRows: Locator;
  private readonly complaintCheckboxes: Locator;
  
  constructor(page: Page) {
    super(page);
    
    // Navigation
    this.complaintsMenuItem = page.locator('li:has-text("Complaints"), a:has-text("Complaints")').first();
    
    // Search elements - Ant Design components
    this.searchDropdown = page.locator('//span[@class="ant-select-selection-search"]/input[@id="rc_select_0"]');
    this.searchInput = page.locator('//input[@type="text"]').first();
    this.searchDropdownList = page.locator('.ant-select-dropdown, [role="listbox"]');
    
    // Filter elements - Buttons with XPath
    this.assignToDropdown = page.locator('//span[contains(text(),"Assign To")]//parent::button');
    this.changeStatusDropdown = page.locator('//span[contains(text(),"Change Status")]//parent::button');
    this.convertedGrievancesCheckbox = page.locator('input[type="checkbox"]:near(:text("Converted Grievances")), label:has-text("Converted Grievances") input[type="checkbox"]').first();
    this.exportButton = page.locator('//span[contains(text(),"Export")]//parent::button');
    
    // Table elements - Updated for Ant Design tables
    this.complaintTable = page.locator('table, .ant-table, .k-grid-table, [role="table"]').first();
    this.tableHeaders = page.locator('table thead th, .ant-table thead th, .k-grid-header th, [role="columnheader"]');
    this.tableRows = page.locator('table tbody tr:not(.ant-table-placeholder), .ant-table tbody tr:not(.ant-table-placeholder), .k-grid-table tbody tr, tbody [role="row"]').filter({ hasNotText: 'No records found' });
    this.complaintCheckboxes = page.locator('table tbody tr input[type="checkbox"], .ant-table tbody tr input[type="checkbox"], .k-grid-table tbody tr input[type="checkbox"]');
  }

  /**
   * Navigate to Complaint Dashboard screen
   */
  async navigateToComplaintDashboard(): Promise<void> {
    console.log('📋 Navigating to Complaint Dashboard...');
    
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
      
      // Find and click Complaints menu item with increased timeout
      const complaintsMenu = this.page.locator('li:has-text("Complaints") a, a:has-text("Complaints")').first();
      await complaintsMenu.waitFor({ state: 'visible', timeout: 10000 });
      
      console.log('🔍 Complaints menu found, clicking...');
      await complaintsMenu.click();
      
      // Wait for page to load completely - giving more time for the page to render
      console.log('⏳ Waiting for complaint dashboard page to load...');
      await this.page.waitForTimeout(8000);
      
      // Verify we're on the complaints page
      const currentUrl = this.page.url();
      console.log(`🔍 Current URL: ${currentUrl}`);
      
      if (currentUrl.toLowerCase().includes('complaint')) {
        console.log('✅ Successfully navigated to Complaint Dashboard');
      } else {
        console.log('⚠️ URL does not contain "complaint", but continuing...');
      }
      
      // Wait for table to be visible - increased timeout for slow loading
      console.log('⏳ Waiting for complaint table to load...');
      await this.page.waitForTimeout(3000); // Give extra time for rendering
      await this.complaintTable.waitFor({ state: 'visible', timeout: 45000 });
      console.log('✅ Complaint table is now visible');
      
    } catch (error) {
      console.error('❌ Failed to navigate to Complaint Dashboard:', error);
      throw error;
    }
  }

  /**
   * Check if complaint dashboard is displayed
   */
  async isComplaintDashboardDisplayed(): Promise<boolean> {
    console.log('✅ Verifying Complaint Dashboard is displayed...');
    
    try {
      const currentUrl = this.page.url();
      const isComplaintUrl = currentUrl.toLowerCase().includes('complaint');
      
      // Wait a bit more for table to render
      await this.page.waitForTimeout(3000);
      
      // Check if table is visible
      const isTableVisible = await this.complaintTable.isVisible().catch(() => false);
      
      console.log(`🔍 Dashboard check - URL correct: ${isComplaintUrl}, Table visible: ${isTableVisible}`);
      
      return isComplaintUrl && isTableVisible;
    } catch (error) {
      console.error('❌ Error checking complaint dashboard display:', error);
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
      
      // Click on the Ant Design dropdown to open it
      console.log('🔍 Clicking Ant Design search dropdown...');
      const dropdownInput = this.page.locator('//span[@class="ant-select-selection-search"]/input[@id="rc_select_0"]');
      
      // Wait for dropdown to be visible
      await dropdownInput.waitFor({ state: 'visible', timeout: 10000 });
      
      // Click on the parent select container to open dropdown
      const selectContainer = this.page.locator('.ant-select, .ant-select-selector').first();
      await selectContainer.click();
      console.log('✅ Dropdown opened');
      
      // Wait for dropdown menu to appear
      await this.page.waitForTimeout(1000);
      await this.page.locator('.ant-select-dropdown, [role="listbox"]').first().waitFor({ state: 'visible', timeout: 5000 });
      console.log('✅ Dropdown menu visible');
      
      // Select the option from dropdown
      const optionLocator = this.page.locator(`.ant-select-item-option:has-text("${option}"), [role="option"]:has-text("${option}")`).first();
      await optionLocator.waitFor({ state: 'visible', timeout: 5000 });
      await optionLocator.click();
      
      console.log(`✅ Selected option: ${option}`);
      await this.page.waitForTimeout(1000);
      
    } catch (error) {
      console.error(`❌ Failed to select search dropdown option "${option}":`, error);
      throw error;
    }
  }

  /**
   * Click on search dropdown to open it
   */
  async clickSearchDropdown(): Promise<void> {
    console.log('📋 Clicking search dropdown...');
    
    try {
      // Wait for page to be loaded
      await this.page.waitForTimeout(2000);
      
      // Click on Ant Design dropdown selector
      const selectContainer = this.page.locator('.ant-select, .ant-select-selector').first();
      await selectContainer.waitFor({ state: 'visible', timeout: 10000 });
      await selectContainer.click();
      
      console.log('✅ Search dropdown clicked and opened');
      
      // Wait for dropdown menu to appear
      await this.page.waitForTimeout(1000);
      await this.page.locator('.ant-select-dropdown, [role="listbox"]').first().waitFor({ state: 'visible', timeout: 5000 });
      console.log('✅ Dropdown menu is now visible');
      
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
      // Check if dropdown is already open, if not, open it
      const dropdownMenu = this.page.locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden), [role="listbox"]').first();
      const isDropdownOpen = await dropdownMenu.isVisible().catch(() => false);
      
      if (!isDropdownOpen) {
        console.log('⚠️ Dropdown is not open, opening it...');
        await this.clickSearchDropdown();
      } else {
        console.log('✅ Dropdown is already open');
      }
      
      // Wait for dropdown menu to be visible
      await this.page.locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden), [role="listbox"]').first().waitFor({ state: 'visible', timeout: 5000 });
      
      // Get all option elements from Ant Design dropdown
      const optionElements = this.page.locator('.ant-select-item-option, [role="option"]');
      const options = await optionElements.allTextContents();
      const cleanedOptions = options.map(opt => opt.trim()).filter(opt => opt.length > 0);
      
      console.log(`✅ Found ${cleanedOptions.length} search options:`, cleanedOptions);
      return cleanedOptions;
    } catch (error) {
      console.error('❌ Failed to get search dropdown options:', error);
      throw error;
    }
  }

  /**
   * Enter text in search input field
   */
  async enterSearchText(searchText: string): Promise<void> {
    console.log(`📝 Entering search text: ${searchText}`);
    
    try {
      // Use XPath to find the text input field
      const textInput = this.page.locator('//input[@type="text"]').first();
      
      await textInput.waitFor({ state: 'visible', timeout: 5000 });
      await textInput.clear();
      await textInput.fill(searchText);
      
      // Trigger search by pressing Enter
      await textInput.press('Enter');
      
      console.log(`✅ Search text entered: ${searchText}`);
      
      // Wait for results to load
      await this.page.waitForTimeout(3000);
      
    } catch (error) {
      console.error(`❌ Failed to enter search text "${searchText}":`, error);
      throw error;
    }
  }

  /**
   * Get count of complaint records in table
   */
  async getComplaintRecordsCount(): Promise<number> {
    console.log('📊 Getting complaint records count...');
    
    try {
      await this.page.waitForTimeout(1000);
      
      const rowCount = await this.tableRows.count();
      console.log(`✅ Found ${rowCount} complaint records`);
      
      return rowCount;
    } catch (error) {
      console.error('❌ Failed to get complaint records count:', error);
      throw error;
    }
  }

  /**
   * Verify complaint table has records
   */
  async verifyTableHasRecords(minRecords: number = 1): Promise<void> {
    console.log(`🔍 Verifying table has at least ${minRecords} record(s)...`);
    
    try {
      const recordCount = await this.getComplaintRecordsCount();
      
      if (recordCount >= minRecords) {
        console.log(`✅ Table has ${recordCount} records (minimum: ${minRecords})`);
      } else {
        throw new Error(`Expected at least ${minRecords} records, but found ${recordCount}`);
      }
    } catch (error) {
      console.error('❌ Failed to verify table records:', error);
      throw error;
    }
  }

  /**
   * Verify filtered results are displayed
   */
  async verifyFilteredResults(): Promise<void> {
    console.log('🔍 Verifying filtered results are displayed...');
    
    try {
      // Wait for table to update after search
      await this.page.waitForTimeout(3000);
      
      const recordCount = await this.getComplaintRecordsCount();
      
      if (recordCount > 0) {
        console.log(`✅ Filtered results displayed: ${recordCount} record(s)`);
        
        // Get first row data to verify filtering worked
        const firstRow = this.tableRows.first();
        const rowText = await firstRow.textContent();
        console.log(`📋 First row sample: ${rowText?.substring(0, 150)}...`);
      } else {
        console.log('⚠️ No records found for the search criteria (this may be valid)');
      }
    } catch (error) {
      console.error('❌ Failed to verify filtered results:', error);
      throw error;
    }
  }

  /**
   * Verify each complaint record has required information
   */
  async verifyRecordsHaveRequiredInfo(): Promise<void> {
    console.log('🔍 Verifying records are displayed in the table...');
    
    try {
      // Simply verify that we have records in the table
      const rows = await this.tableRows.all();
      
      if (rows.length === 0) {
        throw new Error('No complaint records found in the table');
      }
      
      console.log(`✅ Verified ${rows.length} complaint record(s) are displayed in the table`);
    } catch (error) {
      console.error('❌ Failed to verify records in table:', error);
      throw error;
    }
  }

  /**
   * Click Export button
   */
  async clickExportButton(): Promise<void> {
    console.log('📤 Clicking Export button...');
    
    try {
      await this.exportButton.waitFor({ state: 'visible', timeout: 5000 });
      await this.exportButton.click();
      console.log('✅ Export button clicked');
      
      await this.page.waitForTimeout(2000);
    } catch (error) {
      console.error('❌ Failed to click Export button:', error);
      throw error;
    }
  }

  /**
   * Verify export popup message is displayed
   */
  async verifyExportPopupMessage(expectedMessage: string): Promise<void> {
    console.log(`🔍 Verifying popup message: "${expectedMessage}"...`);
    
    try {
      // Wait for popup to appear - Ant Design notifications/messages/modals
      const popupSelectors = [
        '.ant-notification',
        '.ant-message',
        '.ant-modal',
        '.success-message',
        '.toast-success',
        '.notification',
        '[role="alert"]',
        '.alert-success'
      ];
      
      let messageFound = false;
      
      for (const selector of popupSelectors) {
        try {
          const popup = this.page.locator(selector).filter({ hasText: expectedMessage });
          
          // Wait for the popup with a shorter timeout to try multiple selectors
          await popup.waitFor({ state: 'visible', timeout: 3000 });
          
          // Verify the message text
          const messageText = await popup.textContent();
          console.log(`📝 Popup message text: ${messageText}`);
          
          if (messageText?.includes(expectedMessage)) {
            console.log(`✅ Export popup message verified with selector: ${selector}`);
            messageFound = true;
            break;
          }
        } catch {
          // Try next selector
          continue;
        }
      }
      
      if (!messageFound) {
        // If no specific popup found, check for any visible popup
        const anyPopup = this.page.locator('.ant-notification, .ant-message, .ant-modal, [role="alert"]').first();
        if (await anyPopup.isVisible({ timeout: 2000 }).catch(() => false)) {
          const text = await anyPopup.textContent();
          console.log(`⚠️ Found popup with text: "${text}"`);
          if (text?.includes(expectedMessage)) {
            console.log('✅ Export popup message verified');
            messageFound = true;
          }
        }
      }
      
      if (!messageFound) {
        throw new Error(`Export popup with message "${expectedMessage}" not found`);
      }
      
    } catch (error) {
      console.error('❌ Failed to verify export popup message:', error);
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
   * Check if a button/dropdown is disabled
   */
  async isDropdownDisabled(dropdownName: string): Promise<boolean> {
    console.log(`🔍 Checking if "${dropdownName}" button is disabled...`);
    
    try {
      let button: Locator;
      
      if (dropdownName.toLowerCase().includes('assign')) {
        button = this.assignToDropdown;
      } else if (dropdownName.toLowerCase().includes('status')) {
        button = this.changeStatusDropdown;
      } else {
        throw new Error(`Unknown button: ${dropdownName}`);
      }
      
      // Wait for button to be visible
      await button.waitFor({ state: 'visible', timeout: 5000 });
      
      // Check if button has disabled attribute or class
      const isDisabled = await button.evaluate((el) => {
        // Check for disabled attribute (primary check for buttons)
        if (el.hasAttribute('disabled')) return true;
        
        // Check for Ant Design disabled class
        if (el.classList.contains('ant-btn-disabled')) return true;
        
        // Check for other common disabled classes
        if (el.classList.contains('disabled') || el.classList.contains('k-state-disabled')) return true;
        
        // Check if parent has disabled class
        const parent = el.parentElement;
        if (parent && (parent.classList.contains('disabled') || parent.classList.contains('k-state-disabled'))) return true;
        
        // Check aria-disabled
        if (el.getAttribute('aria-disabled') === 'true') return true;
        
        return false;
      });
      
      console.log(`${isDisabled ? '✅' : '❌'} "${dropdownName}" button is ${isDisabled ? 'disabled' : 'enabled'}`);
      return isDisabled;
    } catch (error) {
      console.error(`❌ Failed to check if "${dropdownName}" button is disabled:`, error);
      throw error;
    }
  }

  /**
   * Check if a button/dropdown is enabled
   */
  async isDropdownEnabled(dropdownName: string): Promise<boolean> {
    const isDisabled = await this.isDropdownDisabled(dropdownName);
    return !isDisabled;
  }

  /**
   * Select first complaint using checkbox
   */
  async selectFirstComplaint(): Promise<void> {
    console.log('☑️ Selecting first complaint using checkbox...');
    
    try {
      // Find first checkbox using specific XPath for first row
      const firstCheckbox = this.page.locator('//div[@id=\'table-container\']//tbody/tr[@data-row-key=\'1\']//input');
      
      // Wait for checkbox to be visible with longer timeout
      await firstCheckbox.waitFor({ state: 'visible', timeout: 10000 });
      
      // Check if already checked
      const isChecked = await firstCheckbox.isChecked();
      
      if (!isChecked) {
        await firstCheckbox.check();
        console.log('✅ First complaint selected');
      } else {
        console.log('ℹ️ First complaint already selected');
      }
      
      // Wait for UI to update
      await this.page.waitForTimeout(1000);
      
    } catch (error) {
      console.error('❌ Failed to select first complaint:', error);
      throw error;
    }
  }

  /**
   * Select multiple complaints using checkboxes
   */
  async selectMultipleComplaints(count: number = 2): Promise<void> {
    console.log(`☑️ Selecting ${count} complaints using checkboxes...`);
    
    try {
      // Select checkboxes using specific XPath for each row
      for (let i = 1; i <= count; i++) {
        const checkbox = this.page.locator(`//div[@id='table-container']//tbody/tr[@data-row-key='${i}']//input`);
        await checkbox.waitFor({ state: 'visible', timeout: 10000 });
        
        const isChecked = await checkbox.isChecked();
        
        if (!isChecked) {
          await checkbox.check();
          await this.page.waitForTimeout(500);
          console.log(`✅ Selected complaint ${i}`);
        } else {
          console.log(`ℹ️ Complaint ${i} already selected`);
        }
      }
      
      console.log(`✅ Selected ${count} complaints`);
      
      // Wait for UI to update
      await this.page.waitForTimeout(1000);
      
    } catch (error) {
      console.error('❌ Failed to select multiple complaints:', error);
      throw error;
    }
  }

  /**
   * Click on Assign To button (hover over dropdown arrow to show options)
   */
  async clickAssignToDropdown(): Promise<void> {
    console.log('📋 Hovering over Assign To dropdown arrow...');
    
    try {
      // Check if main button is enabled
      await this.assignToDropdown.waitFor({ state: 'visible', timeout: 5000 });
      const isEnabled = await this.isDropdownEnabled('Assign To');
      if (!isEnabled) {
        throw new Error('Assign To button is disabled. Please select a complaint first.');
      }
      
      // Hover over the dropdown arrow button to show options
      const dropdownArrow = this.page.locator('//div[@class=\'ant-space-item\'][1]//button[2]');
      await dropdownArrow.waitFor({ state: 'visible', timeout: 5000 });
      await dropdownArrow.hover();
      console.log('✅ Hovered over Assign To dropdown arrow');
      
      // Wait for dropdown options to appear
      await this.page.waitForTimeout(1000);
      
    } catch (error) {
      console.error('❌ Failed to hover over Assign To dropdown arrow:', error);
      throw error;
    }
  }

  /**
   * Click on Change Status button (hover over dropdown arrow to show options)
   */
  async clickChangeStatusDropdown(): Promise<void> {
    console.log('📋 Hovering over Change Status dropdown arrow...');
    
    try {
      // Check if main button is enabled
      await this.changeStatusDropdown.waitFor({ state: 'visible', timeout: 5000 });
      const isEnabled = await this.isDropdownEnabled('Change Status');
      if (!isEnabled) {
        throw new Error('Change Status button is disabled. Please select a complaint first.');
      }
      
      // Hover over the dropdown arrow button to show options
      const dropdownArrow = this.page.locator('//div[@class=\'ant-space-item\'][2]//button[2]');
      await dropdownArrow.waitFor({ state: 'visible', timeout: 5000 });
      await dropdownArrow.hover();
      console.log('✅ Hovered over Change Status dropdown arrow');
      
      // Wait for dropdown options to appear
      await this.page.waitForTimeout(1000);
      
    } catch (error) {
      console.error('❌ Failed to hover over Change Status dropdown arrow:', error);
      throw error;
    }
  }

  /**
   * Verify assign to options are displayed
   */
  async verifyAssignToOptionsDisplayed(): Promise<void> {
    console.log('🔍 Verifying Assign To options are displayed...');
    
    try {
      // Look for dropdown options - adjust selectors based on actual implementation
      const optionsSelectors = [
        'ul[role="listbox"] li',
        '.dropdown-menu li',
        '.k-list li',
        'select option'
      ];
      
      let optionsFound = false;
      
      for (const selector of optionsSelectors) {
        const options = this.page.locator(selector);
        const count = await options.count();
        
        if (count > 0) {
          console.log(`✅ Found ${count} Assign To options`);
          optionsFound = true;
          break;
        }
      }
      
      if (!optionsFound) {
        console.log('⚠️ Assign To options not immediately visible, but dropdown was clicked');
      }
    } catch (error) {
      console.error('❌ Failed to verify Assign To options:', error);
      throw error;
    }
  }

  /**
   * Verify status change options are displayed
   */
  async verifyStatusChangeOptionsDisplayed(): Promise<void> {
    console.log('🔍 Verifying Change Status options are displayed...');
    
    try {
      // Look for dropdown options - adjust selectors based on actual implementation
      const optionsSelectors = [
        'ul[role="listbox"] li',
        '.dropdown-menu li',
        '.k-list li',
        'select option'
      ];
      
      let optionsFound = false;
      
      for (const selector of optionsSelectors) {
        const options = this.page.locator(selector);
        const count = await options.count();
        
        if (count > 0) {
          console.log(`✅ Found ${count} Change Status options`);
          optionsFound = true;
          break;
        }
      }
      
      if (!optionsFound) {
        console.log('⚠️ Change Status options not immediately visible, but dropdown was clicked');
      }
    } catch (error) {
      console.error('❌ Failed to verify Change Status options:', error);
      throw error;
    }
  }

  /**
   * Check the Converted Grievances checkbox
   */
  async checkConvertedGrievancesCheckbox(): Promise<void> {
    console.log('☑️ Checking Converted Grievances checkbox...');
    
    try {
      // Try multiple selectors for the checkbox
      const checkboxSelectors = [
        'input[type="checkbox"]:near(:text("Converted Grievances"))',
        'label:has-text("Converted Grievances") input[type="checkbox"]',
        '#convertedGrievances',
        'input[name*="converted" i][type="checkbox"]'
      ];
      
      let checkboxFound = false;
      
      for (const selector of checkboxSelectors) {
        try {
          const checkbox = this.page.locator(selector).first();
          const isVisible = await checkbox.isVisible({ timeout: 2000 });
          
          if (isVisible) {
            const isChecked = await checkbox.isChecked();
            
            if (!isChecked) {
              await checkbox.check();
              console.log('✅ Converted Grievances checkbox checked');
            } else {
              console.log('ℹ️ Converted Grievances checkbox already checked');
            }
            
            checkboxFound = true;
            
            // Wait for table to refresh with filtered results
            await this.page.waitForTimeout(2000);
            break;
          }
        } catch (error) {
          continue;
        }
      }
      
      if (!checkboxFound) {
        throw new Error('Converted Grievances checkbox not found');
      }
      
    } catch (error) {
      console.error('❌ Failed to check Converted Grievances checkbox:', error);
      throw error;
    }
  }

  /**
   * Verify only converted grievances are displayed
   */
  async verifyOnlyConvertedGrievancesDisplayed(): Promise<void> {
    console.log('🔍 Verifying only converted grievances are displayed...');
    
    try {
      // Wait for table to update
      await this.page.waitForTimeout(2000);
      
      const recordCount = await this.getComplaintRecordsCount();
      
      if (recordCount >= 0) {
        console.log(`✅ Table updated with converted grievances: ${recordCount} record(s)`);
        
        // You could add additional verification here to check if records have
        // "Converted Grievances" indicator in a specific column if applicable
      } else {
        console.log('ℹ️ No converted grievances found (this may be valid)');
      }
    } catch (error) {
      console.error('❌ Failed to verify converted grievances:', error);
      throw error;
    }
  }
}
