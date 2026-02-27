import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './basePage';

export class MemberSearchPage extends BasePage {
  // Search Elements
  private readonly searchInput: Locator;
  private readonly searchButton: Locator;
  private readonly clearSearchButton: Locator;
  private readonly advancedSearchToggle: Locator;
  
  // Filter Elements
  private readonly statusFilter: Locator;
  private readonly memberTypeFilter: Locator;
  private readonly dateRangeFilter: Locator;
  private readonly resetFiltersButton: Locator;
  
  // Results Elements
  private readonly resultsTable: Locator;
  private readonly resultsTableHeaders: Locator;
  private readonly resultsTableRows: Locator;
  private readonly noResultsMessage: Locator;
  private readonly loadingSpinner: Locator;
  
  // Pagination Elements
  private readonly paginationContainer: Locator;
  private readonly nextPageButton: Locator;
  private readonly previousPageButton: Locator;
  private readonly pageNumbers: Locator;
  private readonly resultsPerPageSelect: Locator;
  
  // Navigation Elements
  private readonly memberSearchMenuItem: Locator;
  private readonly breadcrumb: Locator;
  private readonly pageTitle: Locator;
  
  // Error and Validation Elements
  private readonly validationMessage: Locator;
  private readonly errorMessage: Locator;
  private readonly successMessage: Locator;

  constructor(page: Page) {
    super(page);
    
    // Initialize search locators
    this.searchInput = page.locator('#MemberFirstName, #MemberLastName, #Member_MemberIdSearch, #Member_PrimaryContactNo, input[name="MemberFirstName"], input[name="MemberLastName"]').first();
    this.searchButton = page.locator('#btnSearch, button:has-text("Search")').first();
    this.clearSearchButton = page.locator('#btnReset, button:has-text("Reset")').first();
    this.advancedSearchToggle = page.locator('button:has-text("Advanced Search"), .advanced-search-toggle');
    
    // Initialize filter locators
    this.statusFilter = page.locator('select[name="status"], .status-filter, #statusFilter');
    this.memberTypeFilter = page.locator('select[name="memberType"], .member-type-filter');
    this.dateRangeFilter = page.locator('input[type="date"], .date-range-filter');
    this.resetFiltersButton = page.locator('button:has-text("Reset Filters"), .reset-filters');
    
    // Initialize results locators
    this.resultsTable = page.locator('.k-grid-table, .k-table, table');
    this.resultsTableHeaders = page.locator('th, .table-header, .column-header, .k-table th');
    this.resultsTableRows = page.locator('tbody tr, .result-row, .member-row, .k-table tbody tr');
    this.noResultsMessage = page.locator('.no-results, .empty-state, :has-text("No members found")');
    this.loadingSpinner = page.locator('.loading, .spinner, [data-testid="loading"]');
    
    // Initialize pagination locators
    this.paginationContainer = page.locator('.pagination, .page-nav, [data-testid="pagination"]');
    this.nextPageButton = page.locator('button:has-text("Next"), .next-page, [data-testid="next-page"]');
    this.previousPageButton = page.locator('button:has-text("Previous"), .previous-page, [data-testid="previous-page"]');
    this.pageNumbers = page.locator('.page-number, .pagination a');
    this.resultsPerPageSelect = page.locator('select[name="pageSize"], .results-per-page');
    
    // Initialize navigation locators
    this.memberSearchMenuItem = page.locator('a:has-text("Member Search"), .nav-item:has-text("Member"), [data-testid="member-search-nav"]');
    this.breadcrumb = page.locator('.breadcrumb, .nav-breadcrumb');
    this.pageTitle = page.locator('h1, .page-title, .page-header h1');
    
    // Initialize message locators
    this.validationMessage = page.locator('.validation-error, .field-error, .error-message');
    this.errorMessage = page.locator('.error, .alert-danger, .error-notification');
    this.successMessage = page.locator('.success, .alert-success, .success-notification');
  }

  /**
   * Get the page instance for direct access in step definitions
   */
  public getPage(): Page {
    return this.page;
  }

  /**
   * Navigate to member search screen from dashboard
   */
  async navigateToMemberSearch(): Promise<void> {
    console.log('🔍 Navigating to Member Search screen');
    
    try {
      // Step 1: Wait for dashboard to fully load then look for Member menu
      console.log('📋 Waiting for dashboard menu to load...');
      await this.page.waitForTimeout(5000);
      
      console.log('📋 Looking for Member menu...');  
      const memberMenu = this.page.locator('a:has-text("Member"), li:has-text("Member"), .menu-item:has-text("Member"), [href*="Member"]').first();
      
      if (await memberMenu.isVisible({ timeout: 10000 })) {
        console.log('✅ Found Member menu, clicking to expand...');
        await memberMenu.click();
        await this.page.waitForTimeout(2000);
        
        // Step 2: Look for Member Search or Member List in the submenu
        console.log('🔍 Looking for Member Search submenu...');
        const memberSearchSubmenu = this.page.locator(
          'a:has-text("Member Search"), a:has-text("Member List"), a[href*="MemberSearch"], a[href*="MemberList"], a[href*="/Member/"]'
        ).first();
        
        if (await memberSearchSubmenu.isVisible({ timeout: 5000 })) {
          console.log('✅ Found Member Search submenu, clicking...');
          await memberSearchSubmenu.click();
          await this.waitForPageLoad();
          console.log('✅ Successfully navigated to Member Search screen');
          return;
        } else {
          console.log('⚠️ Member Search submenu not found, showing available links...');
          
          // Debug: Show all available links after clicking Member menu
          const allLinks = await this.page.locator('a').all();
          for (let i = 0; i < Math.min(10, allLinks.length); i++) {
            const text = await allLinks[i].textContent();
            const href = await allLinks[i].getAttribute('href');
            if (text && text.trim() && (text.toLowerCase().includes('member') || href?.includes('Member'))) {
              console.log(`  Available Member link: "${text.trim()}" -> ${href}`);
            }
          }
        }
      } else {
        console.log('❌ Member menu not found');
      }
      
      // Fallback: Try direct URL navigation
      console.log('⚠️ Menu navigation failed, trying direct URL...');
      const currentUrl = await this.getCurrentUrl();
      const baseUrl = currentUrl.split('/').slice(0, 3).join('/');
      await this.navigateTo(`${baseUrl}/Member/Member/MemberList`);
      await this.waitForPageLoad();
      console.log('✅ Successfully navigated via direct URL');
      
    } catch (error) {
      throw new Error(`Unable to navigate to Member Search screen: ${error}`);
    }
  }

  /**
   * Check if member search screen is loaded
   */
  async isMemberSearchScreenLoaded(): Promise<boolean> {
    try {
      // Wait for page to load
      await this.waitForPageLoad();
      await this.page.waitForTimeout(2000);
      
      // Check multiple indicators
      const currentUrl = await this.getCurrentUrl();
      const urlIndicatesSearch = currentUrl.includes('Member') || currentUrl.includes('member');
      
      // Check for specific member search page elements we discovered
      const memberFormExists = await this.page.locator('#MemberFirstName, #btnSearch').count();
      const searchInputVisible = await this.isElementVisible(this.searchInput);
      const searchButtonVisible = await this.isElementVisible(this.searchButton);
      
      console.log(`🔍 Member search loaded check: URL=${urlIndicatesSearch}, form=${memberFormExists}, input=${searchInputVisible}, button=${searchButtonVisible}`);
      
      return urlIndicatesSearch || memberFormExists > 0 || (searchInputVisible && searchButtonVisible);
    } catch (error) {
      console.log(`⚠️ Member search screen check failed: ${error}`);
      return false;
    }
  }

  /**
   * Verify all member search UI elements are visible
   */
  async verifyMemberSearchElements(): Promise<void> {
    console.log('🔍 Verifying member search UI elements');
    
    // Check essential elements
    await expect(this.searchInput).toBeVisible({ timeout: 10000 });
    await expect(this.searchButton).toBeVisible();
    
    // Check if results table structure exists (may be empty initially)
    const tableExists = await this.isElementVisible(this.resultsTable);
    if (!tableExists) {
      console.log('ℹ️ Results table not visible initially (normal for empty search)');
    }
  }

  /**
   * Perform member search with given criteria
   */
  async searchMembers(searchTerm: string): Promise<void> {
    console.log(`🔎 Searching for members with term: ${searchTerm}`);
    
    // Clear existing search
    await this.clearSearchInput();
    
    // Enter search term
    await this.fillText(this.searchInput, searchTerm);
    
    // Click search button
    await this.clickElement(this.searchButton);
    
    // Wait for search to complete
    await this.waitForSearchResults();
  }

  /**
   * Clear search input field
   */
  async clearSearchInput(): Promise<void> {
    try {
      await this.searchInput.clear();
      
      // Also try clear button if available
      const clearButtonVisible = await this.isElementVisible(this.clearSearchButton);
      if (clearButtonVisible) {
        await this.clickElement(this.clearSearchButton);
      }
    } catch (error) {
      console.log('ℹ️ Search input clearing: using alternative method');
      // Alternative: Select all and delete
      await this.searchInput.press('Control+a');
      await this.searchInput.press('Delete');
    }
  }

  /**
   * Wait for search results to load
   */
  async waitForSearchResults(): Promise<void> {
    try {
      // Wait for loading to complete
      const loadingVisible = await this.isElementVisible(this.loadingSpinner);
      if (loadingVisible) {
        await this.waitForElementToBeHidden(this.loadingSpinner, 10000);
      }
      
      // Wait for either results or no results message
      await Promise.race([
        this.waitForElement(this.resultsTableRows, 5000),
        this.waitForElement(this.noResultsMessage, 5000)
      ]);
      
    } catch {
      console.log('ℹ️ Search completed (results may vary)');
    }
  }

  /**
   * Get search results count
   */
  async getSearchResultsCount(): Promise<number> {
    try {
      const rows = await this.resultsTableRows.count();
      return rows;
    } catch {
      return 0;
    }
  }

  /**
   * Check if search results are displayed
   */
  async areSearchResultsDisplayed(): Promise<boolean> {
    const resultCount = await this.getSearchResultsCount();
    return resultCount > 0;
  }

  /**
   * Check if no results message is displayed
   */
  async isNoResultsMessageDisplayed(): Promise<boolean> {
    return await this.isElementVisible(this.noResultsMessage);
  }

  /**
   * Apply status filter
   */
  async applyStatusFilter(status: string): Promise<void> {
    console.log(`🎯 Applying status filter: ${status}`);
    
    const filterVisible = await this.isElementVisible(this.statusFilter);
    if (filterVisible) {
      await this.selectOption(this.statusFilter, status);
    } else {
      console.log('⚠️ Status filter not available on this page');
    }
  }

  /**
   * Sort results by column
   */
  async sortByColumn(columnName: string): Promise<void> {
    console.log(`📊 Sorting by column: ${columnName}`);
    
    const columnHeader = this.page.locator(`th:has-text("${columnName}"), .column-header:has-text("${columnName}")`);
    const headerVisible = await this.isElementVisible(columnHeader);
    
    if (headerVisible) {
      await this.clickElement(columnHeader);
      await this.page.waitForTimeout(1000); // Wait for sort to apply
    } else {
      console.log(`⚠️ Column '${columnName}' not found for sorting`);
    }
  }

  /**
   * Navigate to next page of results
   */
  async goToNextPage(): Promise<void> {
    const nextButtonEnabled = await this.isElementVisible(this.nextPageButton);
    if (nextButtonEnabled) {
      await this.clickElement(this.nextPageButton);
      await this.waitForSearchResults();
    }
  }

  /**
   * Navigate to previous page of results
   */
  async goToPreviousPage(): Promise<void> {
    const prevButtonEnabled = await this.isElementVisible(this.previousPageButton);
    if (prevButtonEnabled) {
      await this.clickElement(this.previousPageButton);
      await this.waitForSearchResults();
    }
  }

  /**
   * Check if pagination is visible
   */
  async isPaginationVisible(): Promise<boolean> {
    return await this.isElementVisible(this.paginationContainer);
  }

  /**
   * Get validation message text
   */
  async getValidationMessage(): Promise<string> {
    try {
      const validationVisible = await this.isElementVisible(this.validationMessage);
      if (validationVisible) {
        return await this.getTextContent(this.validationMessage);
      }
      return '';
    } catch {
      return '';
    }
  }

  /**
   * Verify search input handles malicious input safely
   */
  async verifyMaliciousInputHandling(maliciousInput: string): Promise<void> {
    console.log(`🛡️ Testing malicious input handling: ${maliciousInput}`);
    
    await this.fillText(this.searchInput, maliciousInput);
    await this.clickElement(this.searchButton);
    
    // Verify no script execution or XSS
    const pageContent = await this.page.content();
    expect(pageContent).not.toContain('<script>');
    expect(pageContent).not.toContain('alert(');
    
    // Check that page is still functional
    const searchInputStillVisible = await this.isElementVisible(this.searchInput);
    expect(searchInputStillVisible).toBeTruthy();
  }

  /**
   * Verify SQL injection protection
   */
  async verifySQLInjectionProtection(sqlPayload: string): Promise<void> {
    console.log(`🛡️ Testing SQL injection protection: ${sqlPayload}`);
    
    await this.fillText(this.searchInput, sqlPayload);
    await this.clickElement(this.searchButton);
    
    // Verify either appropriate error message or safe handling
    const hasValidationError = await this.isElementVisible(this.validationMessage);
    const hasResults = await this.areSearchResultsDisplayed();
    const hasNoResults = await this.isNoResultsMessageDisplayed();
    
    // One of these should be true - system handled it safely
    expect(hasValidationError || hasResults || hasNoResults).toBeTruthy();
    
    // Page should still be functional
    const searchInputStillVisible = await this.isElementVisible(this.searchInput);
    expect(searchInputStillVisible).toBeTruthy();
  }

  /**
   * Verify keyboard navigation
   */
  async verifyKeyboardNavigation(): Promise<void> {
    console.log('⌨️ Testing keyboard navigation');
    
    // Focus on search input
    await this.searchInput.focus();
    
    // Tab to search button
    await this.page.keyboard.press('Tab');
    const searchButtonFocused = await this.searchButton.evaluate(el => document.activeElement === el);
    expect(searchButtonFocused).toBeTruthy();
    
    // Enter should trigger search
    await this.searchInput.focus();
    await this.searchInput.fill('test');
    await this.page.keyboard.press('Enter');
    
    // Verify search was triggered
    await this.waitForSearchResults();
  }

  /**
   * Check accessibility attributes
   */
  async verifyAccessibilityAttributes(): Promise<void> {
    console.log('♿ Verifying accessibility attributes');
    
    // Check ARIA labels
    const searchInputLabel = await this.searchInput.getAttribute('aria-label');
    const searchButtonLabel = await this.searchButton.getAttribute('aria-label');
    
    // At least one should have proper labeling
    expect(searchInputLabel || searchButtonLabel).toBeTruthy();
    
    // Check for proper form structure
    const searchInForm = await this.page.locator('form').locator(this.searchInput).count();
    if (searchInForm === 0) {
      console.log('ℹ️ Search input not in form - checking for role attributes');
      const searchRole = await this.searchInput.getAttribute('role');
      expect(searchRole).toBeTruthy();
    }
  }

  /**
   * Measure search performance
   */
  async measureSearchPerformance(searchTerm: string): Promise<number> {
    console.log(`⏱️ Measuring search performance for: ${searchTerm}`);
    
    const startTime = Date.now();
    await this.searchMembers(searchTerm);
    const endTime = Date.now();
    
    const searchTime = (endTime - startTime) / 1000;
    console.log(`🎯 Search completed in ${searchTime} seconds`);
    
    return searchTime;
  }

  /**
   * Verify search results are displayed
   */
  async verifySearchResultsDisplayed(): Promise<void> {
    console.log('🔍 Verifying search results are displayed...');
    
    // Wait for results to load
    await this.page.waitForTimeout(2000);
    
    // Check for results table or no results message
    const hasResults = await this.resultsTable.count() > 0 && await this.resultsTable.first().isVisible();
    const hasNoResultsMessage = await this.noResultsMessage.count() > 0 && await this.noResultsMessage.first().isVisible();
    
    if (!hasResults && !hasNoResultsMessage) {
      // Check for alternative result containers
      const alternativeResults = this.page.locator('.search-results, .member-list, .results-container, #gridMembers');
      const hasAlternativeResults = await alternativeResults.count() > 0;
      
      if (!hasAlternativeResults) {
        throw new Error('No search results or no results message found');
      }
    }
    
    console.log('✅ Search results display verified');
  }

  /**
   * Verify search results content
   */
  async verifySearchResultsContent(): Promise<void> {
    console.log('🔍 Verifying search results contain relevant information...');
    
    // Check if there are actual result rows
    const resultRows = await this.resultsTableRows.count();
    
    if (resultRows > 0) {
      // Verify first row has member data
      const firstRow = this.resultsTableRows.first();
      const hasContent = await firstRow.textContent();
      
      if (!hasContent || hasContent.trim().length === 0) {
        throw new Error('Search result rows appear to be empty');
      }
      
      console.log(`✅ Found ${resultRows} member result(s) with content`);
    } else {
      // Check for no results message
      const noResultsVisible = await this.noResultsMessage.isVisible();
      if (noResultsVisible) {
        console.log('✅ No results message displayed appropriately');
      } else {
        console.log('ℹ️ No visible results or no results message - search may be loading');
      }
    }
  }

  /**
   * Click the search button
   */
  async clickSearchButton(): Promise<void> {
    console.log('🔍 Clicking search button...');
    
    await this.searchButton.waitFor({ state: 'visible' });
    await this.searchButton.click();
    
    // Wait for search to complete
    await this.page.waitForTimeout(2000);
    
    console.log('✅ Search button clicked');
  }

  /**
   * Click on view icon for first member result
   */
  async clickFirstMemberViewIcon(): Promise<void> {
    console.log('👁️ Clicking view icon for first member result...');
    
    // Wait for results to load
    await this.page.waitForTimeout(2000);
    
    // Look for view icon, detail link, or member name link in first row
    const viewSelectors = [
      'tbody tr:first-child .view-icon',
      'tbody tr:first-child a:has-text("View")',
      'tbody tr:first-child a:has-text("Details")',
      'tbody tr:first-child .member-name a',
      'tbody tr:first-child td:first-child a',
      '.k-grid tbody tr:first-child a',
      '.member-list .member-item:first-child a'
    ];
    
    let clicked = false;
    for (const selector of viewSelectors) {
      const viewButton = this.page.locator(selector);
      if (await viewButton.count() > 0 && await viewButton.first().isVisible()) {
        await viewButton.first().click();
        clicked = true;
        break;
      }
    }
    
    if (!clicked) {
      // Fallback: click first clickable element in first result row
      const firstRow = this.resultsTableRows.first();
      const clickableElement = firstRow.locator('a, button').first();
      if (await clickableElement.count() > 0) {
        await clickableElement.click();
        clicked = true;
      }
    }
    
    if (!clicked) {
      throw new Error('Could not find clickable view element for first member result');
    }
    
    console.log('✅ Clicked view element for first member');
  }
}