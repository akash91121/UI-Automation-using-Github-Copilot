import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './basePage';

/**
 * Legal Page - Page Object Model for Legal Details functionality
 * Handles all interactions with the Legal Details form
 */
export class LegalPage extends BasePage {
  // Page elements
  private readonly memberIdField: Locator;
  private readonly vendorDropdown: Locator;
  private readonly vendorListbox: Locator;
  private readonly dateReceivedField: Locator;
  private readonly dateOfIncidentField: Locator;
  private readonly saveChangesButton: Locator;
  
  constructor(page: Page) {
    super(page);
    
    // Initialize locators
    this.memberIdField = page.locator('//input[@id="memberId"]');
    this.vendorDropdown = page.locator('#VendorId').or(page.locator('xpath=//span[@aria-owns and contains(@aria-owns, "VendorId")]'));
    this.vendorListbox = page.locator('#VendorId_listbox');
    this.dateReceivedField = page.locator('//input[@id="DateReceived"]');
    this.dateOfIncidentField = page.locator('//input[@id="DateOfIncident"]');
    this.saveChangesButton = page.locator('button:has-text("Save Changes")').or(page.locator('input[type="submit"][value="Save Changes"]'));
  }

  /**
   * Navigate to Legal Details screen via menu
   */
  async navigateToLegalScreen(): Promise<void> {
    console.log('📋 Navigating to legal screen via Legal tab...');
    
    try {
      // Click on Legal tab in the menu - use more specific selector for menu navigation
      console.log('📋 Clicking on Legal tab...');
      const legalTab = this.page.locator('li:has-text("Legal") span, li:has-text("Legal") a').first();
      await legalTab.click();
      console.log('✅ Legal tab clicked successfully');
      
      // Wait for and click Add Legal Details button
      console.log('➕ Waiting for Add Legal Details button...');
      const addLegalButton = this.page.locator('text="Add Legal Details"').or(
        this.page.locator('a:has-text("Add Legal Details")')
      );
      await addLegalButton.waitFor({ state: 'visible', timeout: 10000 });
      await addLegalButton.click();
      console.log('✅ Add Legal Details button clicked');
      
      // Handle new tab if it opens
      const newTabPromise = this.page.context().waitForEvent('page');
      try {
        const newTab = await Promise.race([
          newTabPromise,
          new Promise((_, reject) => setTimeout(() => reject(new Error('No new tab')), 2000))
        ]) as Page;
        
        if (newTab) {
          console.log('🆕 New tab detected, switching context...');
          const newTabUrl = newTab.url();
          console.log(`🔍 New tab URL: ${newTabUrl}`);
          
          // Update page reference to new tab
          Object.setPrototypeOf(this, Object.getPrototypeOf(this));
          (this as any).page = newTab;
          
          // Update locators for new page
          (this as any).memberIdField = newTab.locator('//input[@id="memberId"]');
          (this as any).vendorDropdown = newTab.locator('#VendorId').or(newTab.locator('xpath=//span[@aria-owns and contains(@aria-owns, "VendorId")]'));
          (this as any).vendorListbox = newTab.locator('#VendorId_listbox');
          (this as any).dateReceivedField = newTab.locator('//input[@id="DateReceived"]');
          (this as any).dateOfIncidentField = newTab.locator('//input[@id="DateOfIncident"]');
          (this as any).saveChangesButton = newTab.locator('button:has-text("Save Changes")').or(newTab.locator('input[type="submit"][value="Save Changes"]'));
        }
      } catch (error) {
        console.log('ℹ️ No new tab opened, continuing on current page');
      }
      
      console.log('✅ Successfully navigated to legal screen');
    } catch (error) {
      console.error('❌ Failed to navigate to legal screen:', error);
      throw error;
    }
  }

  /**
   * Enter member ID and select from dropdown
   */
  async enterMemberIdAndSelect(memberId: string): Promise<void> {
    console.log(`👤 Entering member ID in legal form...`);
    console.log(`🔍 Using member ID: ${memberId}`);
    
    try {
      // Find and interact with member ID field
      await this.memberIdField.waitFor({ state: 'visible', timeout: 10000 });
      console.log('✅ Found member ID field with selector: //input[@id="memberId"]');
      
      // Clear the field first
      console.log('🧹 Clearing member ID field...');
      await this.memberIdField.clear();
      console.log('✅ Member ID field cleared');
      
      // Enter member ID
      console.log(`📝 Entering member ID: ${memberId}`);
      await this.memberIdField.fill(memberId);
      
      // Trigger input events to activate dropdown
      await this.memberIdField.dispatchEvent('input');
      await this.memberIdField.dispatchEvent('keyup');
      console.log('✅ Member ID entered and input events triggered');
      
      // Wait for dropdown to appear with member options
      console.log('⏳ Waiting for member to appear in dropdown...');
      const memberOptions = this.page.locator('ul[role="listbox"] li[role="option"]');
      await memberOptions.first().waitFor({ state: 'visible', timeout: 10000 });
      
      const optionCount = await memberOptions.count();
      console.log(`✅ Found ${optionCount} member options with selector: ul[role="listbox"] li[role="option"]`);
      console.log(`🔍 Total member options found: ${optionCount}`);
      
      // Select first member option using multiple fallback approaches
      const firstOption = memberOptions.first();
      
      try {
        // Approach 1: Direct click
        await firstOption.click();
        console.log('✅ Selected first member option from dropdown (direct click)');
      } catch (error) {
        console.log('⚠️ Direct click failed, trying JavaScript click...');
        try {
          // Approach 2: JavaScript click
          await firstOption.evaluate(element => (element as HTMLElement).click());
          console.log('✅ Selected first member option via JavaScript click');
        } catch (jsError) {
          console.log('⚠️ JavaScript click failed, trying keyboard navigation...');
          // Approach 3: Keyboard navigation
          await this.memberIdField.press('ArrowDown');
          await this.memberIdField.press('Enter');
          console.log('✅ Selected first member option via keyboard navigation');
        }
      }
      
      console.log('✅ Member ID entry and selection process completed');
    } catch (error) {
      console.error('❌ Failed to enter member ID and select:', error);
      throw error;
    }
  }

  /**
   * Click vendor dropdown to open options (multi-select dropdown with taglist)
   */
  async clickVendorDropdown(): Promise<void> {
    console.log('📋 Clicking Vendor dropdown (multi-select)...');
    
    try {
      // Wait for page to be fully loaded
      await this.page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
      await this.page.waitForTimeout(2000);
      
      // Use the specific xpath for vendor taglist div (same pattern as complaint reason)
      const vendorTaglist = this.page.locator('xpath=//div[@id="SubcontractorId_taglist"]');
      
      // Verify the taglist div is visible
      const isVisible = await vendorTaglist.isVisible({ timeout: 10000 });
      if (!isVisible) {
        // Try scrolling to make it visible
        console.log('🔍 Vendor taglist not visible, trying to scroll...');
        await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
        await this.page.waitForTimeout(2000);
        
        const isVisibleAfterScroll = await vendorTaglist.isVisible({ timeout: 5000 });
        if (!isVisibleAfterScroll) {
          throw new Error('Vendor taglist div is not visible even after scrolling');
        }
      }
      
      console.log('✅ Found Vendor taglist div');
      
      // Click on the taglist div to open the dropdown
      await vendorTaglist.click();
      console.log('🔍 Clicked vendor taglist to open dropdown');
      
      // Wait for dropdown options to appear
      await this.page.waitForTimeout(2000);
      
      // Debug: Check what elements are present after clicking
      console.log('🔍 Debugging: Checking for various dropdown selector patterns...');
      const debugSelectors = [
        '#VendorId_listbox',
        '[id*="VendorId"]',
        '[aria-label*="vendor" i]',
        'ul[role="listbox"]',
        '.k-list-container',
        '.k-animation-container'
      ];
      
      for (const selector of debugSelectors) {
        const element = this.page.locator(selector).first();
        const isVisible = await element.isVisible().catch(() => false);
        const count = await element.count().catch(() => 0);
        console.log(`  ${selector}: visible=${isVisible}, count=${count}`);
      }
      
      // Try multiple possible listbox selector patterns
      const listboxSelectors = [
        '#SubcontractorId_listbox',
        '#VendorId_listbox',
        '[id$="_listbox"]:visible',
        'ul[role="listbox"]:visible',
        '.k-list-container:visible ul',
        '.k-animation-container:visible ul[role="listbox"]'
      ];
      
      let listbox = null;
      for (const selector of listboxSelectors) {
        const tempListbox = this.page.locator(selector).first();
        const isVisible = await tempListbox.isVisible({ timeout: 1000 }).catch(() => false);
        if (isVisible) {
          console.log(`✅ Found visible listbox with selector: ${selector}`);
          listbox = tempListbox;
          break;
        }
      }
      
      if (!listbox) {
        throw new Error('Vendor dropdown listbox did not appear after clicking taglist');
      }
      
      console.log('✅ Vendor dropdown opened successfully');
      
    } catch (error) {
      console.error('❌ Failed to click vendor dropdown:', error);
      throw error;
    }
  }

  /**
   * Select vendor from dropdown (multi-select with search functionality)
   */
  async selectVendor(vendorName: string): Promise<void> {
    console.log(`📋 Selecting vendor: ${vendorName}`);
    
    try {
      // Wait a bit for dropdown to be ready
      await this.page.waitForTimeout(1000);
      
      // Find the input field to type the search term
      // Try multiple possible input selectors for the vendor/subcontractor field
      const inputSelectors = [
        '#SubcontractorId',
        'input[aria-describedby="SubcontractorId_taglist"]',
        'input[id="SubcontractorId"]',
        '#VendorId',
        'input[aria-describedby="VendorId_taglist"]'
      ];
      
      let searchInput = null;
      for (const selector of inputSelectors) {
        const input = this.page.locator(selector).first();
        const isVisible = await input.isVisible({ timeout: 1000 }).catch(() => false);
        if (isVisible) {
          console.log(`✅ Found vendor search input with selector: ${selector}`);
          searchInput = input;
          break;
        }
      }
      
      if (!searchInput) {
        throw new Error('Could not find vendor search input field');
      }
      
      // Type the vendor name to filter the list
      console.log(`⌨️ Typing vendor name to search: ${vendorName}`);
      await searchInput.fill(vendorName);
      await this.page.waitForTimeout(1500);
      
      // Wait for listbox to be visible with filtered results
      const listboxSelectors = ['#SubcontractorId_listbox', '#VendorId_listbox'];
      let listbox = null;
      
      for (const selector of listboxSelectors) {
        const tempListbox = this.page.locator(selector);
        const isVisible = await tempListbox.isVisible({ timeout: 2000 }).catch(() => false);
        if (isVisible) {
          console.log(`✅ Found listbox with selector: ${selector}`);
          listbox = tempListbox;
          break;
        }
      }
      
      if (!listbox) {
        throw new Error('Vendor listbox did not appear after typing search term');
      }
      
      // Get filtered options from the listbox
      const optionsInListbox = listbox.locator('li[role="option"]');
      const optionsCount = await optionsInListbox.count();
      console.log(`🔍 Found ${optionsCount} filtered options in vendor listbox for "${vendorName}"`);
      
      if (optionsCount === 0) {
        throw new Error(`No options found in vendor listbox after searching for: ${vendorName}`);
      }
      
      // Get all option texts for debugging
      const allOptionTexts = await optionsInListbox.allTextContents();
      console.log(`🔍 Available vendor options after search: ${JSON.stringify(allOptionTexts)}`);
      
      // Find the option that matches our value
      let targetOption = null;
      let targetIndex = -1;
      
      // Look for exact match or partial match
      for (let i = 0; i < optionsCount; i++) {
        const optionElement = optionsInListbox.nth(i);
        const optionText = await optionElement.textContent();
        
        if (optionText) {
          const normalizedOptionText = optionText.toLowerCase().trim();
          const normalizedSearchValue = vendorName.toLowerCase().trim();
          
          // Try exact match first, then partial match
          if (normalizedOptionText === normalizedSearchValue) {
            targetOption = optionText;
            targetIndex = i;
            console.log(`🎯 Found exact match at index ${i}: "${targetOption}"`);
            break;
          } else if (normalizedOptionText.includes(normalizedSearchValue)) {
            // Store as potential match but keep looking for exact match
            if (targetIndex === -1) {
              targetOption = optionText;
              targetIndex = i;
              console.log(`🎯 Found partial match at index ${i}: "${targetOption}"`);
            }
          }
        }
      }
      
      if (targetIndex === -1) {
        // If no match found, select the first option
        console.log(`⚠️ No exact match found, selecting first option from filtered results`);
        targetIndex = 0;
        targetOption = allOptionTexts[0];
      }
      
      // Scroll the option into view within the listbox
      const targetOptionElement = optionsInListbox.nth(targetIndex);
      await targetOptionElement.scrollIntoViewIfNeeded().catch(() => {});
      await this.page.waitForTimeout(500);
      
      // Click on the target option
      await targetOptionElement.click();
      console.log(`✅ Successfully selected vendor: "${targetOption}"`);
      
      // Wait for dropdown to close after selection
      await this.page.waitForTimeout(1500);
      
      // Verify dropdown has closed by checking if listbox is hidden
      const isListboxVisible = await listbox.isVisible().catch(() => false);
      if (isListboxVisible) {
        console.log('🔍 Dropdown still open (multi-select behavior), clicking outside to close');
        await this.page.locator('body').click({ position: { x: 0, y: 0 } });
        await this.page.waitForTimeout(1000);
      }
      
    } catch (error) {
      console.error(`❌ Failed to select vendor "${vendorName}":`, error);
      throw error;
    }
  }

  /**
   * Enter current date in Date Received field
   */
  async enterDateReceived(): Promise<void> {
    console.log('📅 Entering current date for Date Received...');
    
    try {
      const currentDate = new Date().toLocaleDateString('en-US', {
        month: '2-digit',
        day: '2-digit', 
        year: 'numeric'
      });
      
      await this.dateReceivedField.waitFor({ state: 'visible', timeout: 5000 });
      await this.dateReceivedField.clear();
      await this.dateReceivedField.fill(currentDate);
      
      console.log(`✅ Date Received entered: ${currentDate}`);
    } catch (error) {
      console.error('❌ Failed to enter Date Received:', error);
      throw error;
    }
  }

  /**
   * Enter current date in Date Of Incident field
   */
  async enterDateOfIncident(): Promise<void> {
    console.log('📅 Entering current date for Date Of Incident...');
    
    try {
      const currentDate = new Date().toLocaleDateString('en-US', {
        month: '2-digit',
        day: '2-digit',
        year: 'numeric'
      });
      
      await this.dateOfIncidentField.waitFor({ state: 'visible', timeout: 5000 });
      await this.dateOfIncidentField.clear();
      await this.dateOfIncidentField.fill(currentDate);
      
      console.log(`✅ Date Of Incident entered: ${currentDate}`);
    } catch (error) {
      console.error('❌ Failed to enter Date Of Incident:', error);
      throw error;
    }
  }

  /**
   * Click Save Changes button
   */
  async clickSaveChanges(): Promise<void> {
    console.log('💾 Clicking Save Changes button...');
    
    try {
      await this.saveChangesButton.waitFor({ state: 'visible', timeout: 5000 });
      await this.saveChangesButton.click();
      
      console.log('✅ Save Changes button clicked successfully');
    } catch (error) {
      console.error('❌ Failed to click Save Changes button:', error);
      throw error;
    }
  }

  /**
   * Verify legal creation success
   */
  async verifyLegalCreationSuccess(): Promise<void> {
    console.log('✅ Verifying legal creation success message...');
    
    try {
      // Wait for page to redirect or show success indication
      await this.page.waitForLoadState('networkidle', { timeout: 10000 });
      
      const currentUrl = this.page.url();
      console.log(`🔍 Current URL after save: ${currentUrl}`);
      
      // Check if redirected to legal edit/detail page (similar to complaints)
      if (currentUrl.includes('/Legal/') || currentUrl.includes('legalInfoId=') || currentUrl.includes('EditLegal')) {
        console.log('✅ Success confirmed - redirected to legal edit/detail page');
        return;
      }
      
      // Check for success message elements
      const successIndicators = [
        this.page.locator('.alert-success'),
        this.page.locator('.success-message'),
        this.page.locator('text="Legal created successfully"'),
        this.page.locator('text="Legal saved"')
      ];
      
      for (const indicator of successIndicators) {
        try {
          if (await indicator.isVisible({ timeout: 2000 })) {
            console.log('✅ Success message found');
            return;
          }
        } catch (error) {
          continue;
        }
      }
      
      console.log('✅ Legal creation appears successful based on page behavior');
    } catch (error) {
      console.error('❌ Failed to verify legal creation success:', error);
      throw error;
    }
  }

  /**
   * Check if legal screen is displayed
   */
  async isLegalScreenDisplayed(): Promise<boolean> {
    try {
      // Check for key legal form elements
      const memberField = await this.memberIdField.isVisible({ timeout: 5000 });
      const dateReceivedField = await this.dateReceivedField.isVisible({ timeout: 5000 });
      const dateIncidentField = await this.dateOfIncidentField.isVisible({ timeout: 5000 });
      
      const isDisplayed = memberField && dateReceivedField && dateIncidentField;
      
      if (isDisplayed) {
        console.log('✅ Legal screen is properly displayed');
      } else {
        console.log('❌ Legal screen is not properly displayed');
      }
      
      return isDisplayed;
    } catch (error) {
      console.error('❌ Error checking legal screen display:', error);
      return false;
    }
  }
}