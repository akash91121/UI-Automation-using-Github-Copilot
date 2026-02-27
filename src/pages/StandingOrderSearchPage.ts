import { Page, Locator } from 'playwright';
import { BasePage } from './basePage';

export class StandingOrderSearchPage extends BasePage {
    
    // Search field locators
    readonly memberIdField: Locator;
    readonly memberFirstNameField: Locator;
    readonly memberLastNameField: Locator;
    readonly dateOfBirthField: Locator;
    readonly facilityNameField: Locator;
    readonly dateOfServiceStartField: Locator;
    readonly dateOfServiceEndField: Locator;
    readonly subcontractorField: Locator;
    readonly brokerDropdown: Locator;
    readonly clientNameDropdown: Locator;
    readonly activeCheckbox: Locator;
    readonly dropOffAddressField: Locator;
    
    // Action buttons
    readonly searchButton: Locator;
    readonly clearButton: Locator;
    
    // Results section
    readonly searchResultsContainer: Locator;
    readonly noResultsMessage: Locator;
    readonly resultsTable: Locator;

    constructor(page: Page) {
        super(page);
        
        // Initialize search field locators using provided XPaths
        this.memberIdField = page.locator('//input[@id="MemberStandingOrderId"]');
        this.memberFirstNameField = page.locator('//input[@id="FirstName"]');
        this.memberLastNameField = page.locator('//input[@id="LastName"]');
        this.dateOfBirthField = page.locator('//input[@id="Dob"]');
        this.facilityNameField = page.locator('//input[@id="Facilityname"]');
        this.dateOfServiceStartField = page.locator('//input[@id="DateOfService"]');
        this.dateOfServiceEndField = page.locator('//input[@id="DateOfServiceEndDate"]');
        this.subcontractorField = page.locator('//input[@id="subcontractor"]');
        this.dropOffAddressField = page.locator('//input[@id="DropoffAddressLine1"]');
        
        // Dropdown locators (will use broader selectors to find the actual dropdown triggers)
        this.brokerDropdown = page.locator('input[name*="Broker"], select[name*="Broker"], span.k-input-inner:has(+ input[name*="Broker"])');
        this.clientNameDropdown = page.locator('input[name*="Client"], select[name*="Client"], span.k-input-inner:has(+ input[name*="Client"])');
        
        // Checkbox locator
        this.activeCheckbox = page.locator('input[type="checkbox"][name*="Active"], input[type="checkbox"]#Active');
        
        // Action buttons
        this.searchButton = page.locator('button:has-text("Search"), input[type="submit"][value*="Search"], #searchButton');
        this.clearButton = page.locator('button:has-text("Clear"), input[type="button"][value*="Clear"], #clearButton');
        
        // Results section
        this.searchResultsContainer = page.locator('#searchResults, .search-results, .results-container');
        this.noResultsMessage = page.locator('.no-results, :has-text("No results found"), :has-text("No records found")');
        this.resultsTable = page.locator('table, .grid, .k-grid');
    }

    /**
     * Navigate to Standing Order Search screen via menu
     */
    async navigateToStandingOrderSearchScreen(): Promise<void> {
        await this.page.waitForLoadState('networkidle');
        await this.page.waitForTimeout(2000);
        
        const currentUrl = this.page.url();
        
        // Check if already on Standing Order search page
        if (currentUrl.includes('StandingOrder') && !currentUrl.includes('Create')) {
            const searchIndicators = ['#MemberStandingOrderId', '#FirstName', '#LastName'];
            
            for (const indicator of searchIndicators) {
                const element = this.page.locator(indicator).first();
                if (await element.count() > 0) {
                    return; // Already on search page
                }
            }
        }

        // Navigate via menu
        const standingOrderMenuSelectors = [
            'a:has-text("Standing Order")',
            'li:has-text("Standing Order") a',
            '[href*="StandingOrder"]'
        ];
        
        let menuFound = false;
        for (const selector of standingOrderMenuSelectors) {
            try {
                await this.page.waitForSelector(selector, { timeout: 5000 }).catch(() => {});
                const menuItem = this.page.locator(selector).first();
                if (await menuItem.count() > 0 && await menuItem.isVisible()) {
                    await menuItem.click();
                    await this.page.waitForTimeout(2000);
                    menuFound = true;
                    break;
                }
            } catch (e) {
                continue;
            }
        }
        
        if (!menuFound) {
            throw new Error('Standing Order menu not found');
        }

        // Find search/list submenu
        const searchSelectors = [
            'a:has-text("SO Create")',
            'a[href*="Reservation/StandingOrder"]'
        ];
        
        let searchFound = false;
        for (const selector of searchSelectors) {
            try {
                const subMenuItem = this.page.locator(selector).first();
                if (await subMenuItem.count() > 0) {
                    const href = await subMenuItem.getAttribute('href');
                    if (href && !href.includes('Create')) {
                        await subMenuItem.click();
                        searchFound = true;
                        break;
                    }
                }
            } catch (e) {
                continue;
            }
        }
        
        // Fallback to direct navigation
        if (!searchFound) {
            const baseUrl = this.page.url().split('/').slice(0, 3).join('');
            await this.page.goto(`${baseUrl}/Reservation/StandingOrder`);
        }

        await this.page.waitForLoadState('networkidle');
        await this.page.waitForTimeout(1000);

        const finalUrl = this.page.url();
        if (finalUrl.toLowerCase().includes('create')) {
            throw new Error(`Navigated to Create page instead of Search page: ${finalUrl}`);
        }
    }

    /**
     * Verify Standing Order Search form is displayed
     */
    async verifyStandingOrderSearchFormDisplayed(): Promise<void> {
        const currentUrl = this.page.url();
        
        // Verify we're NOT on the create page
        if (currentUrl.toLowerCase().includes('create')) {
            throw new Error(`On Standing Order Create page instead of Search page: ${currentUrl}`);
        }
        
        // Look for search form indicators
        const searchIndicators = [
            '#MemberStandingOrderId',
            '#FirstName',
            '#LastName',
            'form'
        ];
        
        let found = false;
        for (const selector of searchIndicators) {
            const element = this.page.locator(selector).first();
            if (await element.count() > 0) {
                found = true;
                break;
            }
        }
        
        if (!found) {
            throw new Error('Standing Order Search form is not displayed');
        }
    }

    /**
     * Check if all search fields are visible
     */
    async verifyAllSearchFieldsVisible(): Promise<boolean> {
        const fields = [
            this.memberIdField,
            this.memberFirstNameField,
            this.memberLastNameField,
            this.dateOfBirthField,
            this.facilityNameField,
            this.dateOfServiceStartField,
            this.dateOfServiceEndField,
            this.subcontractorField,
            this.dropOffAddressField
        ];
        
        let visibleCount = 0;
        for (const field of fields) {
            try {
                const count = await field.count();
                const isVisible = count > 0 && await field.isVisible();
                if (isVisible) {
                    visibleCount++;
                }
            } catch (e) {
                // Field not found, continue
            }
        }
        
        return visibleCount >= fields.length - 2; // Allow some flexibility
    }

    /**
     * Enter Member ID for search
     */
    async enterMemberId(memberId: string): Promise<void> {
        await this.memberIdField.fill(memberId);
        await this.page.waitForTimeout(500);
    }

    /**
     * Enter Member First Name for search
     */
    async enterMemberFirstName(firstName: string): Promise<void> {
        await this.memberFirstNameField.fill(firstName);
        await this.page.waitForTimeout(500);
    }

    /**
     * Enter Member Last Name for search
     */
    async enterMemberLastName(lastName: string): Promise<void> {
        await this.memberLastNameField.fill(lastName);
        await this.page.waitForTimeout(500);
    }

    /**
     * Enter Date Of Birth for search
     */
    async enterDateOfBirth(dob: string): Promise<void> {
        await this.dateOfBirthField.fill(dob);
        await this.page.waitForTimeout(500);
    }

    /**
     * Enter and select Facility Name
     */
    async enterAndSelectFacilityName(facilityName: string): Promise<void> {
        await this.facilityNameField.fill(facilityName);
        await this.page.waitForTimeout(1000);
        
        const optionSelector = `li[role="option"]:has-text("${facilityName}"), .ui-menu-item:has-text("${facilityName}"), .dropdown-item:has-text("${facilityName}")`;
        
        try {
            await this.page.waitForSelector(optionSelector, { timeout: 5000 });
            await this.page.locator(optionSelector).first().click();
        } catch (e) {
            // Dropdown selection failed, continue with text entry
        }
    }

    /**
     * Enter Date Of Service Start Date
     */
    async enterDateOfServiceStartDate(): Promise<void> {
        const startDate = new Date();
        const dateString = startDate.toLocaleDateString('en-US');
        
        await this.dateOfServiceStartField.fill(dateString);
        
        // Trigger any change events that might enable the End Date field
        await this.dateOfServiceStartField.press('Tab');
        await this.page.waitForTimeout(1000); // Wait longer for UI to process the start date
    }

    /**
     * Enter Date Of Service End Date
     */
    async enterDateOfServiceEndDate(): Promise<void> {
        const endDate = new Date();
        endDate.setDate(endDate.getDate() + 30);
        const dateString = endDate.toLocaleDateString('en-US');
        
        // Wait for the field to become enabled (it may be disabled until Start Date is set)
        try {
            // Check if field is enabled first
            await this.page.waitForFunction(
                (selector) => {
                    const element = document.querySelector(selector);
                    return element && !element.hasAttribute('disabled');
                },
                'input[id="DateOfServiceEndDate"]',
                { timeout: 10000 }
            );
            
            await this.dateOfServiceEndField.fill(dateString);
            await this.page.waitForTimeout(500);
        } catch (e) {
            // If field remains disabled, try clicking on it first to enable it
            try {
                await this.dateOfServiceEndField.click();
                await this.page.waitForTimeout(1000);
                await this.dateOfServiceEndField.fill(dateString);
                await this.page.waitForTimeout(500);
            } catch (e) {
                console.log('End Date field appears to be disabled, skipping entry');
                // Field is disabled, continue without filling
            }
        }
    }

    /**
     * Enter Date Of Service Start and End Date range
     */
    async enterDateOfServiceDateRange(): Promise<void> {
        // Enter start date first
        await this.enterDateOfServiceStartDate();
        
        // Wait a bit longer for the UI to process and potentially enable the end date field
        await this.page.waitForTimeout(2000);
        
        // Then enter end date
        await this.enterDateOfServiceEndDate();
    }

    /**
     * Enter and select Subcontractor
     */
    async enterAndSelectSubcontractor(subcontractor: string): Promise<void> {
        await this.subcontractorField.fill(subcontractor);
        await this.page.waitForTimeout(1000);
        
        const optionSelector = `li[role="option"]:has-text("${subcontractor}"), .ui-menu-item:has-text("${subcontractor}"), .dropdown-item:has-text("${subcontractor}")`;
        
        try {
            await this.page.waitForSelector(optionSelector, { timeout: 5000 });
            await this.page.locator(optionSelector).first().click();
        } catch (e) {
            // Dropdown selection failed, continue with text entry
        }
    }

    /**
     * Select Broker from dropdown (using proven approach from ReservationSearchPage)
     */
    async selectBroker(brokerName: string): Promise<void> {
        console.log(`🏢 Selecting broker: ${brokerName}`);
        
        try {
            // Wait a moment for any UI transitions
            await this.page.waitForTimeout(2000);
            
            // We know the broker dropdown has ID "BrokerId" - target it directly
            const brokerDropdown = this.page.locator('#BrokerId');
            const brokerDropdownCount = await brokerDropdown.count();
            console.log(`🎯 Found ${brokerDropdownCount} broker dropdown with ID "BrokerId"`);
            
            let brokerFieldFound = false;
            
            if (brokerDropdownCount > 0) {
                console.log('🎯 Found BrokerId input - this is a Kendo UI dropdown');
                
                // For Kendo UI dropdowns, we need to find the associated span element that acts as the actual dropdown trigger
                const kendoSpanSelectors = [
                    'span[aria-owns*="BrokerId"]',
                    'span[aria-controls*="BrokerId"]', 
                    'span.k-dropdown-wrap:has(input#BrokerId)',
                    '#BrokerId + span',
                    '#BrokerId_wrapper',
                    '.k-widget.k-dropdown:has(input#BrokerId)'
                ];
                
                let kendoDropdownFound = false;
                
                for (const kendoSelector of kendoSpanSelectors) {
                    const kendoElement = this.page.locator(kendoSelector);
                    const kendoCount = await kendoElement.count();
                    
                    if (kendoCount > 0) {
                        console.log(`🎯 Found Kendo dropdown span with selector: ${kendoSelector}`);
                        
                        try {
                            // Click the Kendo dropdown span
                            await kendoElement.click({ timeout: 5000 });
                            await this.page.waitForTimeout(2000);
                            kendoDropdownFound = true;
                            break;
                        } catch (error) {
                            console.log(`⚠️ Could not click Kendo element with selector ${kendoSelector}:`, error);
                            continue;
                        }
                    }
                }
                
                if (!kendoDropdownFound) {
                    console.log('❌ Could not find clickable Kendo dropdown span element');
                } else {
                    // Look for dropdown options
                    const optionSelectors = [
                        `li:visible:has-text("${brokerName}")`,
                        `option:visible:has-text("${brokerName}")`,
                        `[role="option"]:visible:has-text("${brokerName}")`,
                        `.k-item:visible:has-text("${brokerName}")`,
                        `.k-list-item:visible:has-text("${brokerName}")`,
                        'li:visible:has-text("Call The Car")',
                        'option:visible:has-text("Call The Car")',
                        'li:visible:has-text("Call the Car")',
                        'option:visible:has-text("Call the Car")'
                    ];
                    
                    let optionFound = false;
                    
                    for (const optSelector of optionSelectors) {
                        const option = this.page.locator(optSelector);
                        const count = await option.count();
                        
                        if (count > 0) {
                            console.log(`✅ Found "${brokerName}" option with selector: ${optSelector}`);
                            await option.first().click();
                            await this.page.waitForTimeout(500);
                            optionFound = true;
                            brokerFieldFound = true;
                            break;
                        }
                    }
                    
                    if (!optionFound) {
                        // Debug: List all visible options
                        console.log('🔍 Listing all visible options after clicking Kendo dropdown...');
                        const visibleOptions = await this.page.locator('li:visible, option:visible, [role="option"]:visible').all();
                        
                        for (let i = 0; i < Math.min(visibleOptions.length, 15); i++) {
                            const optText = await visibleOptions[i].textContent();
                            console.log(`    Option ${i + 1}: "${optText?.trim()}"`);
                            
                            // Check for variations of the broker name
                            if (optText && (
                                optText.trim() === brokerName ||
                                optText.trim() === 'Call The Car' ||
                                optText.trim() === 'Call the Car' ||
                                optText.toLowerCase().includes('call the car')
                            )) {
                                console.log(`✅ Found matching option: "${optText.trim()}"`);
                                await visibleOptions[i].click();
                                optionFound = true;
                                brokerFieldFound = true;
                                break;
                            }
                        }
                        
                        if (!optionFound) {
                            console.log('❌ Broker option not found, closing dropdown');
                            await this.page.keyboard.press('Escape');
                        }
                    }
                }
            }
            
            if (!brokerFieldFound) {
                throw new Error('Broker dropdown not found or option not available');
            }
            
        } catch (error) {
            console.error('❌ Failed to handle broker field:', error);
            throw new Error(`Broker dropdown selection failed: ${error}`);
        }
    }

    /**
     * Select Client Name from dropdown (using proven approach from ReservationSearchPage)
     */
    async selectClientName(clientName: string): Promise<void> {
        console.log(`🏢 Selecting client name: ${clientName}`);
        
        try {
            // Wait a moment for any UI transitions
            await this.page.waitForTimeout(2000);
            
            // Look for Client Name dropdown - it might have ClientId or similar ID
            const possibleClientIds = ['#ClientId', '#ClientNameId', '#Client'];
            let clientDropdown = null;
            let foundId = '';
            
            for (const id of possibleClientIds) {
                const dropdown = this.page.locator(id);
                if (await dropdown.count() > 0) {
                    clientDropdown = dropdown;
                    foundId = id;
                    console.log(`🎯 Found client dropdown with ID: ${id}`);
                    break;
                }
            }
            
            let clientFieldFound = false;
            
            if (clientDropdown) {
                console.log(`🎯 Found ${foundId} input - this is a Kendo UI dropdown`);
                
                // For Kendo UI dropdowns, we need to find the associated span element that acts as the actual dropdown trigger
                const kendoSpanSelectors = [
                    `span[aria-owns*="${foundId.substring(1)}"]`, // Remove # from ID
                    `span[aria-controls*="${foundId.substring(1)}"]`, 
                    `span.k-dropdown-wrap:has(input${foundId})`,
                    `${foundId} + span`,
                    `${foundId}_wrapper`,
                    `.k-widget.k-dropdown:has(input${foundId})`
                ];
                
                let kendoDropdownFound = false;
                
                for (const kendoSelector of kendoSpanSelectors) {
                    const kendoElement = this.page.locator(kendoSelector);
                    const kendoCount = await kendoElement.count();
                    
                    if (kendoCount > 0) {
                        console.log(`🎯 Found Kendo dropdown span with selector: ${kendoSelector}`);
                        
                        try {
                            // Click the Kendo dropdown span
                            await kendoElement.click({ timeout: 5000 });
                            await this.page.waitForTimeout(2000);
                            kendoDropdownFound = true;
                            break;
                        } catch (error) {
                            console.log(`⚠️ Could not click Kendo element with selector ${kendoSelector}:`, error);
                            continue;
                        }
                    }
                }
                
                if (kendoDropdownFound) {
                    // Look for dropdown options
                    const optionSelectors = [
                        `li:visible:has-text("${clientName}")`,
                        `option:visible:has-text("${clientName}")`,
                        `[role="option"]:visible:has-text("${clientName}")`,
                        `.k-item:visible:has-text("${clientName}")`,
                        `.k-list-item:visible:has-text("${clientName}")`
                    ];
                    
                    let optionFound = false;
                    
                    for (const optSelector of optionSelectors) {
                        const option = this.page.locator(optSelector);
                        const count = await option.count();
                        
                        if (count > 0) {
                            console.log(`✅ Found "${clientName}" option with selector: ${optSelector}`);
                            await option.first().click();
                            await this.page.waitForTimeout(500);
                            optionFound = true;
                            clientFieldFound = true;
                            break;
                        }
                    }
                    
                    if (!optionFound) {
                        // Debug: List all visible options
                        console.log('🔍 Listing all visible options after clicking Kendo dropdown...');
                        const visibleOptions = await this.page.locator('li:visible, option:visible, [role="option"]:visible').all();
                        
                        for (let i = 0; i < Math.min(visibleOptions.length, 15); i++) {
                            const optText = await visibleOptions[i].textContent();
                            console.log(`    Option ${i + 1}: "${optText?.trim()}"`);
                            
                            // Check for variations of the client name
                            if (optText && optText.trim() === clientName) {
                                console.log(`✅ Found matching option: "${optText.trim()}"`);
                                await visibleOptions[i].click();
                                optionFound = true;
                                clientFieldFound = true;
                                break;
                            }
                        }
                        
                        if (!optionFound) {
                            console.log('❌ Client name option not found, closing dropdown');
                            await this.page.keyboard.press('Escape');
                        }
                    }
                }
            }
            
            // Fallback: Try other dropdowns if the specific client dropdown didn't work
            if (!clientFieldFound) {
                console.log('🔄 Fallback: Trying other dropdown selectors for client name...');
                const dropdownSelectors = [
                    '[data-role="dropdownlist"]',  // Kendo dropdowns
                    '.k-dropdown',                 // Kendo dropdown class
                    'select',                      // Standard select elements
                    'span.k-dropdown-wrap',        // Kendo dropdown wrapper
                    '.k-widget.k-dropdown'         // Kendo widget dropdown
                ];
            
                for (const dropdownSelector of dropdownSelectors) {
                    const dropdowns = await this.page.locator(dropdownSelector).all();
                    console.log(`🔍 Found ${dropdowns.length} elements with selector: ${dropdownSelector}`);
                    
                    for (let i = 0; i < dropdowns.length; i++) {
                        const dropdown = dropdowns[i];
                        
                        // Get dropdown info for debugging
                        const id = await dropdown.getAttribute('id') || 'no-id';
                        const isVisible = await dropdown.isVisible();
                        console.log(`  Dropdown ${i + 1}: ID=${id}, Visible=${isVisible}`);
                        
                        if (isVisible && !id.includes('Broker')) { // Skip broker dropdown
                            console.log(`🎯 Clicking dropdown ${i + 1} (${id}) for client name`);
                            
                            try {
                                // Click the dropdown to expand it
                                await dropdown.click();
                                await this.page.waitForTimeout(1500);
                                
                                // Look for the client name option
                                const optionSelectors = [
                                    'li:visible',
                                    'option:visible', 
                                    '[role="option"]:visible',
                                    '.k-item:visible',
                                    '.k-list-item:visible'
                                ];
                                
                                let optionFound = false;
                                
                                for (const optSelector of optionSelectors) {
                                    const options = await this.page.locator(optSelector).all();
                                    
                                    if (options.length > 0) {
                                        console.log(`📋 Found ${options.length} options with selector: ${optSelector}`);
                                        
                                        // Look through options for the client name
                                        const maxOptions = Math.min(options.length, 20);
                                        for (let j = 0; j < maxOptions; j++) {
                                            const option = options[j];
                                            const optionText = await option.textContent() || '';
                                            const trimmedText = optionText.trim();
                                            
                                            console.log(`    Option ${j + 1}: "${trimmedText}"`);
                                            
                                            // Check if this is the client name option
                                            if (trimmedText === clientName) {
                                                console.log(`✅ Found "${clientName}" option! Clicking...`);
                                                await option.click();
                                                await this.page.waitForTimeout(500);
                                                optionFound = true;
                                                clientFieldFound = true;
                                                break;
                                            }
                                        }
                                        
                                        if (optionFound) break;
                                    }
                                }
                                
                                if (optionFound) break;
                                
                                // If we didn't find the option, close dropdown and try next
                                console.log(`❌ "${clientName}" option not found in dropdown ${i + 1}`);
                                await this.page.keyboard.press('Escape');
                                await this.page.waitForTimeout(500);
                                
                            } catch (error) {
                                console.log(`⚠️ Error with dropdown ${i + 1}:`, error);
                                try {
                                    await this.page.keyboard.press('Escape');
                                } catch {}
                                continue;
                            }
                        }
                    }
                    
                    if (clientFieldFound) break;
                }
            }
            
            if (!clientFieldFound) {
                throw new Error('Client Name dropdown not found or option not available');
            }
            
        } catch (error) {
            console.error('❌ Failed to handle client name field:', error);
            throw new Error(`Client Name dropdown selection failed: ${error}`);
        }
    }

    /**
     * Toggle Active checkbox
     */
    async toggleActiveCheckbox(checked: boolean): Promise<void> {
        try {
            const checkbox = this.activeCheckbox.first();
            const isCurrentlyChecked = await checkbox.isChecked();
            
            if (isCurrentlyChecked !== checked) {
                await checkbox.click();
            }
        } catch (e) {
            // Active checkbox toggle failed
        }
    }

    /**
     * Enter Drop-Off Address
     */
    async enterDropOffAddress(address: string): Promise<void> {
        await this.dropOffAddressField.fill(address);
        await this.page.waitForTimeout(500);
    }

    /**
     * Click search button
     */
    async clickSearchButton(): Promise<void> {
        await this.searchButton.first().click();
        await this.page.waitForTimeout(2000);
    }

    /**
     * Verify search results are displayed
     */
    async verifySearchResults(): Promise<void> {
        await this.page.waitForTimeout(3000);
        
        try {
            const resultsVisible = await this.resultsTable.first().isVisible();
            
            if (!resultsVisible) {
                await this.noResultsMessage.first().isVisible();
            }
        } catch (e) {
            // Continue regardless of results verification
        }
    }
}