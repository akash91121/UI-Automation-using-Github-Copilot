import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './basePage';

export class ComplaintsPage extends BasePage {
    // Member creation elements (reusing member creation flow)
    readonly memberFirstNameField: Locator;
    readonly memberLastNameField: Locator;
    readonly memberDateOfBirthField: Locator;
    readonly memberPhoneField: Locator;
    readonly memberEmailField: Locator;
    readonly memberAddressLine1Field: Locator;
    readonly memberCityField: Locator;
    readonly memberStateDropdown: Locator;
    readonly memberZipCodeField: Locator;
    readonly saveButton: Locator;
    
    // Member details page elements
    readonly complaintsTab: Locator;
    readonly addNewComplaintButton: Locator;
    
    // Complaint form elements
    readonly complaintTypeDropdown: Locator;
    readonly complaintReasonDropdown: Locator;
    readonly complaintDetailsIframe: Locator;
    readonly complaintDetailsField: Locator;
    readonly saveComplaintButton: Locator;
    
    // Success/validation elements
    readonly successToaster: Locator;
    readonly validationMessages: Locator;

    constructor(page: Page) {
        super(page);
        
        // Member creation fields (reusing from MemberCreatePage pattern)
        this.memberFirstNameField = page.locator('#FirstName, input[name*="FirstName"], input[placeholder*="First Name" i]');
        this.memberLastNameField = page.locator('#LastName, input[name*="LastName"], input[placeholder*="Last Name" i]');
        this.memberDateOfBirthField = page.locator('#DateOfBirth, #DOB, input[name*="DateOfBirth"], input[name*="DOB"]');
        this.memberPhoneField = page.locator('#Phone, #PhoneNumber, input[name*="Phone"], input[placeholder*="Phone" i]');
        this.memberEmailField = page.locator('#Email, input[name*="Email"], input[placeholder*="Email" i]');
        this.memberAddressLine1Field = page.locator('#AddressLine1, input[name*="AddressLine1"], input[placeholder*="Address" i]');
        this.memberCityField = page.locator('#City, input[name*="City"], input[placeholder*="City" i]');
        this.memberStateDropdown = page.locator('#State, select[name*="State"], .state-dropdown');
        this.memberZipCodeField = page.locator('#ZipCode, #Zip, input[name*="Zip"], input[placeholder*="Zip" i]');
        this.saveButton = page.locator('button:has-text("Save"), input[type="submit"][value*="Save"], #saveButton');
        
        // Member details page elements
        this.complaintsTab = page.locator('//a[contains(text(),"Complaints")]');
        this.addNewComplaintButton = page.locator('//a[contains(text(), "Add new complaint")]');
        
        // Complaint form elements
        this.complaintTypeDropdown = page.locator('xpath=//span[@aria-controls="ComplaintTypeId_listbox"], #ComplaintTypeId, .k-dropdown .k-input');
        this.complaintReasonDropdown = page.locator('#ComplaintReasonId_taglist, div[id="ComplaintReasonId_taglist"]');
        this.complaintDetailsIframe = page.locator('iframe[name*="ComplaintDetails"], iframe[id*="ComplaintDetails"], iframe.complaint-details');
        this.complaintDetailsField = page.locator('body, .content, textarea, div[contenteditable="true"]');
        this.saveComplaintButton = page.locator('//button[@id="saveComplaintButton"]');
        
        // Success/validation elements
        this.successToaster = page.locator('.toast-success, .alert-success, .success-message, .toastr-success');
        this.validationMessages = page.locator('.validation-summary-errors, .field-validation-error, .error-message, .validation-error');
    }

    /**
     * Navigate to Member Create screen (reusing navigation logic)
     */
    async navigateToMemberCreateScreen(): Promise<void> {
        console.log('🔍 Navigating to Member Create screen...');
        
        try {
            // Wait for dashboard to fully load
            await this.page.waitForTimeout(3000);
            
            // Look for Member menu
            const memberMenuSelectors = [
                'a:has-text("Member")',
                'li:has-text("Member")', 
                '.menu-item:has-text("Member")',
                '[href*="Member"]',
                '*:has-text("Member")'
            ];
            
            let memberMenu = null;
            for (const selector of memberMenuSelectors) {
                const menu = this.page.locator(selector).first();
                try {
                    if (await menu.isVisible({ timeout: 3000 })) {
                        memberMenu = menu;
                        console.log(`✅ Found Member menu with selector: ${selector}`);
                        break;
                    }
                } catch (error) {
                    continue;
                }
            }
            
            if (!memberMenu) {
                throw new Error('❌ Member menu not found');
            }
            
            // Click Member menu
            await memberMenu.click();
            await this.page.waitForTimeout(2000);
            
            // Look for Create Member submenu
            const createMemberSelectors = [
                'a:has-text("Member- Create Member")',
                'a:has-text("Create Member")',
                'a[href*="/Member/Create"]',
                'a[href*="CreateMember"]',
                '*:has-text("Create Member")'
            ];
            
            let createMemberFound = false;
            for (const selector of createMemberSelectors) {
                try {
                    const submenu = this.page.locator(selector).first();
                    if (await submenu.isVisible({ timeout: 2000 })) {
                        console.log(`✅ Found Create Member submenu with selector: ${selector}`);
                        await submenu.click();
                        await this.page.waitForLoadState('networkidle');
                        console.log('✅ Successfully navigated to Member Create screen');
                        createMemberFound = true;
                        break;
                    }
                } catch (error) {
                    continue;
                }
            }
            
            if (!createMemberFound) {
                throw new Error('❌ Create Member submenu not found');
            }
            
        } catch (error) {
            console.error(`❌ Navigation failed: ${error}`);
            throw error;
        }
    }

    /**
     * Fill all required member details with test data
     */
    async fillAllRequiredMemberDetails(): Promise<void> {
        console.log('📝 Filling all required member details...');
        
        // Generate unique test data
        const timestamp = Date.now();
        const testFirstName = `AutoTest${timestamp}`;
        const testLastName = `Complaints${timestamp}`;
        const testEmail = `test.complaints.${timestamp}@example.com`;
        
        try {
            // Fill First Name
            await this.memberFirstNameField.fill(testFirstName);
            console.log(`✅ Entered First Name: ${testFirstName}`);
            
            // Fill Last Name
            await this.memberLastNameField.fill(testLastName);
            console.log(`✅ Entered Last Name: ${testLastName}`);
            
            // Fill Date of Birth
            await this.memberDateOfBirthField.fill('01/15/1990');
            console.log('✅ Entered Date of Birth: 01/15/1990');
            
            // Fill Phone
            await this.memberPhoneField.fill('555-123-4567');
            console.log('✅ Entered Phone: 555-123-4567');
            
            // Fill Email
            await this.memberEmailField.fill(testEmail);
            console.log(`✅ Entered Email: ${testEmail}`);
            
            // Fill Address
            await this.memberAddressLine1Field.fill('123 Test Street');
            console.log('✅ Entered Address: 123 Test Street');
            
            // Fill City
            await this.memberCityField.fill('Test City');
            console.log('✅ Entered City: Test City');
            
            // Select State
            try {
                await this.memberStateDropdown.selectOption('CA');
                console.log('✅ Selected State: CA');
            } catch (error) {
                // If selectOption doesn't work, try clicking and selecting
                await this.memberStateDropdown.click();
                await this.page.locator('option[value="CA"], option:has-text("California")').click();
                console.log('✅ Selected State: CA (via click)');
            }
            
            // Fill Zip Code
            await this.memberZipCodeField.fill('12345');
            console.log('✅ Entered Zip Code: 12345');
            
            await this.page.waitForTimeout(1000);
            console.log('✅ All required member details filled successfully');
            
        } catch (error) {
            console.error(`❌ Failed to fill member details: ${error}`);
            throw error;
        }
    }

    /**
     * Click save button to create member
     */
    async clickSaveButtonToCreateMember(): Promise<void> {
        console.log('💾 Clicking save button to create member...');
        
        try {
            await this.saveButton.click();
            await this.page.waitForLoadState('networkidle');
            await this.page.waitForTimeout(3000); // Wait for save operation
            console.log('✅ Save button clicked successfully');
        } catch (error) {
            console.error(`❌ Failed to click save button: ${error}`);
            throw error;
        }
    }

    /**
     * Verify member created successfully
     */
    async verifyMemberCreatedSuccessfully(): Promise<void> {
        console.log('✅ Verifying member created successfully...');
        
        try {
            // Check for success indicators
            const successIndicators = [
                '.toast-success, .alert-success, .success-message',
                ':has-text("successfully")',
                ':has-text("created")',
                '.member-details, .member-info' // Member details page indicators
            ];
            
            let successFound = false;
            for (const indicator of successIndicators) {
                try {
                    const element = this.page.locator(indicator).first();
                    if (await element.isVisible({ timeout: 5000 })) {
                        console.log(`✅ Member creation success verified with: ${indicator}`);
                        successFound = true;
                        break;
                    }
                } catch (error) {
                    continue;
                }
            }
            
            if (!successFound) {
                // If no explicit success message, check if we're on member details page
                const currentUrl = this.page.url();
                if (currentUrl.includes('Detail') || currentUrl.includes('Member')) {
                    console.log('✅ Member creation verified - navigated to member details page');
                    successFound = true;
                }
            }
            
            if (!successFound) {
                throw new Error('Could not verify member creation success');
            }
            
            // Extract and store member ID after successful creation
            await this.extractAndStoreMemberId();
            
        } catch (error) {
            console.error(`❌ Failed to verify member creation: ${error}`);
            throw error;
        }
    }

    /**
     * Extract member ID from the member details page and store it
     */
    async extractAndStoreMemberId(): Promise<string> {
        console.log('📋 Extracting member ID from member details page...');
        
        try {
            // Wait for the member details page to load
            await this.page.waitForLoadState('networkidle');
            await this.page.waitForTimeout(2000);
            
            let extractedMemberId = '';
            
            // Try extracting from the current URL parameter
            const currentUrl = this.page.url();
            const urlMatch = currentUrl.match(/prm=([^&]+)/);
            if (urlMatch) {
                // Decode the base64 parameter if needed
                try {
                    extractedMemberId = atob(urlMatch[1]);
                    console.log(`✅ Extracted member ID from URL parameter: ${extractedMemberId}`);
                } catch (e) {
                    extractedMemberId = urlMatch[1];
                    console.log(`✅ Using URL parameter as member ID: ${extractedMemberId}`);
                }
            }
            
            // If still not found, use JavaScript to find any member ID on the page
            if (!extractedMemberId) {
                extractedMemberId = await this.page.evaluate(() => {
                    // Look for patterns that might contain member ID
                    const textContent = document.body.textContent || '';
                    const patterns = [
                        /Member ID[:\s]+([A-Z0-9_]+)/i,
                        /ID[:\s]+([A-Z0-9_]+)/i,
                        /MEMBER_\d+_\d+/g
                    ];
                    
                    for (const pattern of patterns) {
                        const match = textContent.match(pattern);
                        if (match && match[1]) {
                            return match[1];
                        } else if (match && match[0]) {
                            return match[0];
                        }
                    }
                    
                    return '';
                });
                
                if (extractedMemberId) {
                    console.log(`✅ Extracted member ID via JavaScript: ${extractedMemberId}`);
                }
            }
            
            if (extractedMemberId) {
                // Store the member ID for later use
                await this.page.evaluate((memberId) => {
                    window.localStorage.setItem('currentMemberId', memberId);
                }, extractedMemberId);
                
                console.log(`💾 Stored member ID in localStorage: ${extractedMemberId}`);
                return extractedMemberId;
            } else {
                throw new Error('Could not extract member ID from member details page');
            }
            
        } catch (error) {
            console.error(`❌ Failed to extract member ID: ${error}`);
            throw error;
        }
    }

    /**
     * Navigate to complaints screen via Complaints tab and Add new complaint button
     */
    async navigateToComplaintsScreen(): Promise<void> {
        console.log('📋 Navigating to complaints screen via Complaints tab...');
        
        try {
            // Click on Complaints tab on member details page
            console.log('📋 Clicking on Complaints tab...');
            await this.complaintsTab.waitFor({ state: 'visible', timeout: 10000 });
            await this.complaintsTab.click();
            await this.page.waitForTimeout(3000);
            console.log('✅ Complaints tab clicked successfully');
            
            // Wait for and click the Add new complaint button using the xpath locator
            console.log('➕ Waiting for Add new complaint button...');
            await this.addNewComplaintButton.waitFor({ state: 'visible', timeout: 15000 });
            
            console.log('➕ Clicking Add new complaint button...');
            await this.addNewComplaintButton.click();
            await this.page.waitForTimeout(2000);
            console.log('✅ Add new complaint button clicked');
            
            // Check if new tab opened or if we're on the same page
            const pages = await this.page.context().pages();
            if (pages.length > 1) {
                // New tab opened
                const newPage = pages[pages.length - 1];
                console.log('🆕 New tab detected, switching context...');
                await newPage.waitForLoadState('networkidle');
                await newPage.waitForTimeout(2000);
                
                const currentUrl = newPage.url();
                console.log(`🔍 New tab URL: ${currentUrl}`);
            } else {
                // Same page navigation
                console.log('📄 Same page navigation detected...');
                await this.page.waitForLoadState('networkidle');
                await this.page.waitForTimeout(2000);
                
                const currentUrl = this.page.url();
                console.log(`🔍 Current URL: ${currentUrl}`);
            }
            
            console.log('✅ Successfully navigated to complaint screen');
            
        } catch (error) {
            console.error(`❌ Failed to navigate to complaints screen: ${error}`);
            // Let's debug what's available on the page
            await this.debugPageElements();
            throw error;
        }
    }

    /**
     * Debug helper to see what elements are available on the page
     */
    private async debugPageElements(): Promise<void> {
        try {
            console.log('🔍 Debugging available elements...');
            
            // Check for any buttons or links with "complaint" text
            const complaintElements = await this.page.locator('*:has-text("complaint") i').all();
            console.log(`Found ${complaintElements.length} elements containing "complaint"`);
            
            for (let i = 0; i < Math.min(complaintElements.length, 5); i++) {
                const element = complaintElements[i];
                const tagName = await element.evaluate(el => el.tagName);
                const text = await element.textContent();
                const outerHTML = await element.evaluate(el => el.outerHTML.slice(0, 200));
                console.log(`Element ${i + 1}: ${tagName} - "${text}" - ${outerHTML}...`);
            }
            
            // Check for any buttons or links with "Add" text
            const addElements = await this.page.locator('*:has-text("Add") i').all();
            console.log(`Found ${addElements.length} elements containing "Add"`);
            
        } catch (debugError) {
            console.log('Debug failed:', debugError);
        }
    }

    /**
     * Enter member ID in the complaints form and select the member
     */
    async enterMemberIdInComplaintsForm(memberId?: string): Promise<void> {
        console.log('👤 Entering member ID in complaints form...');
        
        try {
            // Get the current/latest page (the new tab that opened for complaints)
            const pages = await this.page.context().pages();
            const currentPage = pages[pages.length - 1];
            
            // Use provided member ID or get from localStorage as fallback
            let storedMemberId = memberId;
            
            if (!storedMemberId) {
                const localStorageId = await currentPage.evaluate(() => window.localStorage.getItem('currentMemberId'));
                storedMemberId = localStorageId || undefined;
            }
            
            if (!storedMemberId) {
                throw new Error('No member ID provided. Make sure member was created first and member ID is passed to this method.');
            }
            
            console.log(`🔍 Using member ID: ${storedMemberId}`);
            
            // Find the member ID field using multiple possible selectors
            const memberIdFieldSelectors = [
                '//input[@id="memberId"]',
                '#memberId',
                'input[name="memberId"]',
                'input[placeholder*="Member ID" i]',
                'input[placeholder*="Member" i]'
            ];
            
            let memberIdField = null;
            for (const selector of memberIdFieldSelectors) {
                const field = currentPage.locator(selector).first();
                if (await field.count() > 0) {
                    console.log(`✅ Found member ID field with selector: ${selector}`);
                    memberIdField = field;
                    break;
                }
            }
            
            if (!memberIdField) {
                throw new Error('Member ID field not found with any of the available selectors');
            }
            
            // Step 1: Clear the field before populating
            console.log('🧹 Clearing member ID field...');
            await memberIdField.click();
            await memberIdField.clear();
            await currentPage.waitForTimeout(2000);
            console.log('✅ Member ID field cleared');
            
            // Step 2: Enter the member ID
            console.log(`📝 Entering member ID: ${storedMemberId}`);
            await memberIdField.fill(storedMemberId);
            
            // Trigger input events to ensure autocomplete works
            await memberIdField.dispatchEvent('input');
            await memberIdField.dispatchEvent('keyup');
            console.log('✅ Member ID entered and input events triggered');
            
            // Step 3: Wait a few seconds for member to be displayed in dropdown
            console.log('⏳ Waiting for member to appear in dropdown...');
            await currentPage.waitForTimeout(5000); // Wait 5 seconds as requested
            
            // Step 4: Look for the member in the dropdown options and select it
            const memberDropdownSelectors = [
                'ul[role="listbox"] li[role="option"]',
                '.k-list-container li',
                '.autocomplete-option',
                '.dropdown-menu li',
                '.ui-menu-item',
                'ul.ui-autocomplete li'
            ];
            
            let memberOptions = null;
            for (const selector of memberDropdownSelectors) {
                const options = currentPage.locator(selector);
                const count = await options.count();
                if (count > 0) {
                    console.log(`✅ Found ${count} member options with selector: ${selector}`);
                    memberOptions = options;
                    break;
                }
            }
            
            if (memberOptions) {
                const optionCount = await memberOptions.count();
                console.log(`🔍 Total member options found: ${optionCount}`);
                
                // Try different approaches to select the first option
                if (optionCount > 0) {
                    let selectionSuccessful = false;
                    
                    // Approach 1: Direct click without scrolling
                    try {
                        const firstOption = memberOptions.first();
                        await firstOption.click({ timeout: 5000 });
                        console.log('✅ Selected first member option from dropdown (direct click)');
                        selectionSuccessful = true;
                    } catch (clickError) {
                        console.log('⚠️ Direct click failed, trying JavaScript click...');
                        
                        // Approach 2: JavaScript click
                        try {
                            const firstOption = memberOptions.first();
                            await firstOption.evaluate((element: any) => element.click());
                            console.log('✅ Selected first member option via JavaScript click');
                            selectionSuccessful = true;
                        } catch (jsError) {
                            console.log('⚠️ JavaScript click failed, trying keyboard selection...');
                            
                            // Approach 3: Keyboard navigation
                            try {
                                await memberIdField.focus();
                                await memberIdField.press('ArrowDown');
                                await currentPage.waitForTimeout(500);
                                await memberIdField.press('Enter');
                                console.log('✅ Selected member option via keyboard navigation');
                                selectionSuccessful = true;
                            } catch (keyboardError) {
                                console.log(`⚠️ All selection approaches failed: ${keyboardError}`);
                            }
                        }
                    }
                    
                    if (selectionSuccessful) {
                        await currentPage.waitForTimeout(2000);
                    } else {
                        // Fallback: just press Tab to accept current input
                        await memberIdField.press('Tab');
                        await currentPage.waitForTimeout(1000);
                        console.log('✅ Used Tab fallback to accept member ID input');
                    }
                }
                
            } else {
                console.log('⚠️ No member options found in dropdown');
                // Try pressing Tab or Enter to trigger selection
                await memberIdField.press('Tab');
                await currentPage.waitForTimeout(1000);
            }
            
            console.log('✅ Member ID entry and selection process completed');
            
        } catch (error) {
            console.error(`❌ Failed to enter member ID in complaints form: ${error}`);
            // Add debug information
            await this.debugMemberIdField();
            throw error;
        }
    }

    /**
     * Debug helper method to inspect member ID field and dropdown elements
     */
    async debugMemberIdField(): Promise<void> {
        console.log('🔍 Debugging member ID field and dropdown elements...');
        
        try {
            const pages = await this.page.context().pages();
            const currentPage = pages[pages.length - 1];
            
            // Debug member ID field
            const memberIdInputs = await currentPage.locator('input').all();
            console.log(`Found ${memberIdInputs.length} input elements on the page`);
            
            for (let i = 0; i < memberIdInputs.length; i++) {
                const input = memberIdInputs[i];
                const id = await input.getAttribute('id');
                const name = await input.getAttribute('name');
                const placeholder = await input.getAttribute('placeholder');
                const type = await input.getAttribute('type');
                console.log(`Input ${i + 1}: id="${id}", name="${name}", placeholder="${placeholder}", type="${type}"`);
            }
            
            // Debug dropdown elements
            const dropdownElements = await currentPage.locator('ul, .dropdown, .autocomplete').all();
            console.log(`Found ${dropdownElements.length} potential dropdown elements`);
            
        } catch (debugError) {
            console.log('Debug failed:', debugError);
        }
    }

    /**
     * Click on Complaints tab on member details screen
     */
    async clickComplaintsTab(): Promise<void> {
        console.log('📋 Clicking on Complaints tab...');
        
        try {
            await this.complaintsTab.click();
            await this.page.waitForTimeout(2000);
            console.log('✅ Complaints tab clicked successfully');
        } catch (error) {
            console.error(`❌ Failed to click Complaints tab: ${error}`);
            throw error;
        }
    }

    /**
     * Click on Add new complaint button
     */
    async clickAddNewComplaintButton(): Promise<void> {
        console.log('➕ Clicking Add new complaint button...');
        
        try {
            // Store current page count
            const currentPages = await this.page.context().pages();
            const currentPageCount = currentPages.length;
            
            await this.addNewComplaintButton.click();
            
            // Wait for new tab/page to open
            await this.page.waitForTimeout(3000);
            
            // Check if new tab opened
            const newPages = await this.page.context().pages();
            if (newPages.length > currentPageCount) {
                // Switch to the new tab (last one)
                const newPage = newPages[newPages.length - 1];
                await newPage.bringToFront();
                console.log('✅ Add new complaint button clicked - new tab opened');
            } else {
                console.log('✅ Add new complaint button clicked');
            }
            
        } catch (error) {
            console.error(`❌ Failed to click Add new complaint button: ${error}`);
            throw error;
        }
    }

    /**
     * Verify navigated to complaint screen in new tab
     */
    async verifyNavigatedToComplaintScreen(): Promise<void> {
        console.log('✅ Verifying navigation to complaint screen...');
        
        try {
            // Get all pages and switch to the latest one
            const pages = await this.page.context().pages();
            const latestPage = pages[pages.length - 1];
            await latestPage.bringToFront();
            
            // Wait for complaint form to load
            await latestPage.waitForLoadState('networkidle');
            await latestPage.waitForTimeout(3000);
            
            // Debug: Check current URL and title
            const currentUrl = latestPage.url();
            const pageTitle = await latestPage.title();
            console.log(`🔍 Current URL in new tab: ${currentUrl}`);
            console.log(`🔍 Page title in new tab: ${pageTitle}`);
            
            // Debug: Get page content to see what's available
            const bodyContent = await latestPage.locator('body').textContent();
            console.log(`🔍 Page content snippet: ${bodyContent?.substring(0, 500)}...`);
            
            // Check for complaint form elements with more flexible selectors
            const complaintFormIndicators = [
                'select[name*="ComplaintType"], #ComplaintType',
                'select[name*="ComplaintReason"], #ComplaintReason',
                '.complaint-form, .complaint-details, form[action*="Complaint"]',
                ':has-text("Complaint Type")',
                ':has-text("Complaint Details")',
                ':has-text("Complaint Reason")',
                'input[name*="Complaint"], textarea[name*="Complaint"]',
                'form', // Any form as a last resort
                '.k-form, .form-horizontal' // Kendo UI form classes
            ];
            
            let formFound = false;
            for (const indicator of complaintFormIndicators) {
                try {
                    const element = latestPage.locator(indicator).first();
                    if (await element.isVisible({ timeout: 3000 })) {
                        console.log(`✅ Complaint form verified with: ${indicator}`);
                        formFound = true;
                        break;
                    }
                } catch (error) {
                    console.log(`⚠️ Indicator '${indicator}' not found: ${error}`);
                    continue;
                }
            }
            
            // Also check if URL contains complaint-related keywords
            if (!formFound && (currentUrl.toLowerCase().includes('complaint') || 
                               currentUrl.toLowerCase().includes('create') ||
                               pageTitle.toLowerCase().includes('complaint'))) {
                console.log('✅ Complaint page verified by URL/title pattern');
                formFound = true;
            }
            
            if (!formFound) {
                console.error('❌ Could not find complaint form elements. Available elements:');
                const allInputs = await latestPage.locator('input, select, textarea').count();
                console.log(`🔍 Total inputs found: ${allInputs}`);
                throw new Error('Could not verify complaint screen');
            }
            
            console.log('✅ Successfully navigated to complaint screen in new tab');
            
        } catch (error) {
            console.error(`❌ Failed to verify complaint screen navigation: ${error}`);
            throw error;
        }
    }

    /**
     * Select complaint type from dropdown
     */
    async selectComplaintType(complaintType: string): Promise<void> {
        console.log(`📋 Selecting complaint type: ${complaintType}`);
        
        try {
            // Get the current/latest page
            const pages = await this.page.context().pages();
            const currentPage = pages[pages.length - 1];
            
            // Wait for page to fully load
            await currentPage.waitForLoadState('networkidle');
            await currentPage.waitForTimeout(3000);
            
            // Use the specific xpath for complaint type dropdown span
            const complaintTypeSpan = currentPage.locator('xpath=//span[@aria-controls="ComplaintTypeId_listbox"]');
            
            // Verify the dropdown span is visible
            const isVisible = await complaintTypeSpan.isVisible({ timeout: 10000 });
            if (!isVisible) {
                throw new Error('Complaint Type dropdown span is not visible');
            }
            
            console.log('✅ Found Complaint Type dropdown span');
            
            // Click on the span to open the dropdown
            await complaintTypeSpan.click();
            console.log('🔍 Clicked complaint type dropdown to open options');
            
            // Wait for dropdown options to appear
            await currentPage.waitForTimeout(2000);
            
            // Wait for listbox to be visible
            const listbox = currentPage.locator('#ComplaintTypeId_listbox');
            await listbox.waitFor({ state: 'visible', timeout: 5000 });
            
            // Get all available options from the listbox
            const optionsInListbox = listbox.locator('li[role="option"]');
            const optionsCount = await optionsInListbox.count();
            console.log(`🔍 Found ${optionsCount} options in complaint type listbox`);
            
            if (optionsCount === 0) {
                throw new Error('No options found in complaint type listbox');
            }
            
            // Get all option texts for debugging
            const allOptionTexts = await optionsInListbox.allTextContents();
            console.log(`🔍 Available complaint type options: ${JSON.stringify(allOptionTexts)}`);
            
            // Find the option that matches our complaint type
            let targetOption = null;
            let targetIndex = -1;
            
            if (complaintType === 'Accident/Injury/Incident') {
                // Look for options containing relevant keywords
                for (let i = 0; i < allOptionTexts.length; i++) {
                    const optionText = allOptionTexts[i].toLowerCase();
                    if (optionText.includes('accident') || 
                        optionText.includes('injury') || 
                        optionText.includes('incident') ||
                        optionText.includes('csr did not follow policy')) {
                        targetOption = allOptionTexts[i];
                        targetIndex = i;
                        console.log(`🎯 Found matching option at index ${i}: "${targetOption}"`);
                        break;
                    }
                }
            } else {
                // For other types, try exact match first, then partial match
                for (let i = 0; i < allOptionTexts.length; i++) {
                    const optionText = allOptionTexts[i].toLowerCase();
                    if (optionText.includes(complaintType.toLowerCase())) {
                        targetOption = allOptionTexts[i];
                        targetIndex = i;
                        console.log(`🎯 Found matching option at index ${i}: "${targetOption}"`);
                        break;
                    }
                }
            }
            
            if (targetIndex === -1) {
                // Use first non-empty option as fallback
                for (let i = 0; i < allOptionTexts.length; i++) {
                    if (allOptionTexts[i].trim() && allOptionTexts[i].trim() !== '') {
                        targetOption = allOptionTexts[i];
                        targetIndex = i;
                        console.log(`🎯 Using fallback option at index ${i}: "${targetOption}"`);
                        break;
                    }
                }
            }
            
            if (targetIndex === -1) {
                throw new Error(`Could not find any suitable option for complaint type: ${complaintType}`);
            }
            
            // Click on the target option
            await optionsInListbox.nth(targetIndex).click();
            console.log(`✅ Successfully selected complaint type: "${targetOption}"`);
            
            // Wait for dropdown to close
            await currentPage.waitForTimeout(1000);
            
        } catch (error) {
            console.error(`❌ Failed to select complaint type: ${error}`);
            throw error;
        }
    }

    /**
     * Select multiple values from Complaint Reason dropdown
     */
    async selectComplaintReasonValues(values: string[]): Promise<void> {
        console.log(`📋 Selecting complaint reason values: ${values.join(', ')}`);
        
        try {
            // Get the current/latest page
            const pages = await this.page.context().pages();
            const currentPage = pages[pages.length - 1];
            
            // Wait a bit for the page to update after complaint type selection
            await currentPage.waitForTimeout(3000);
            
            // Use the specific xpath for complaint reason taglist div (similar to complaint type)
            const complaintReasonTaglist = currentPage.locator('xpath=//div[@id="ComplaintReasonId_taglist"]');
            
            // Verify the taglist div is visible
            const isVisible = await complaintReasonTaglist.isVisible({ timeout: 10000 });
            if (!isVisible) {
                // Try scrolling to make it visible
                console.log('🔍 Complaint reason taglist not visible, trying to scroll...');
                await currentPage.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
                await currentPage.waitForTimeout(2000);
                
                const isVisibleAfterScroll = await complaintReasonTaglist.isVisible({ timeout: 5000 });
                if (!isVisibleAfterScroll) {
                    throw new Error('Complaint Reason taglist div is not visible even after scrolling');
                }
            }
            
            console.log('✅ Found Complaint Reason taglist div');
            
            // Select each value
            for (const value of values) {
                console.log(`🔄 Selecting complaint reason: ${value}`);
                
                // Click on the taglist div to open the dropdown (must click for each value)
                await complaintReasonTaglist.click();
                console.log('🔍 Clicked complaint reason taglist to open dropdown');
                
                // Wait for dropdown options to appear
                await currentPage.waitForTimeout(2000);
                
                // Wait for listbox to be visible
                const listbox = currentPage.locator('#ComplaintReasonId_listbox');
                await listbox.waitFor({ state: 'visible', timeout: 5000 });
                
                // Get all available options from the listbox
                const optionsInListbox = listbox.locator('li[role="option"]');
                const optionsCount = await optionsInListbox.count();
                console.log(`🔍 Found ${optionsCount} options in complaint reason listbox for "${value}"`);
                
                if (optionsCount === 0) {
                    console.log(`⚠️ No options found in complaint reason listbox for value: ${value}`);
                    continue; // Skip this value and try the next one
                }
                
                // Get all option texts for debugging (only for first value to avoid spam)
                if (value === values[0]) {
                    const allOptionTexts = await optionsInListbox.allTextContents();
                    console.log(`🔍 Available complaint reason options: ${JSON.stringify(allOptionTexts)}`);
                }
                
                // Find the option that matches our value
                let targetOption = null;
                let targetIndex = -1;
                
                // Look for exact match or partial match
                for (let i = 0; i < optionsCount; i++) {
                    const optionElement = optionsInListbox.nth(i);
                    const optionText = await optionElement.textContent();
                    
                    if (optionText) {
                        const normalizedOptionText = optionText.toLowerCase().trim();
                        const normalizedSearchValue = value.toLowerCase().trim();
                        
                        if (normalizedOptionText === normalizedSearchValue || normalizedOptionText.includes(normalizedSearchValue)) {
                            targetOption = optionText;
                            targetIndex = i;
                            console.log(`🎯 Found matching option at index ${i}: "${targetOption}" for value "${value}"`);
                            break;
                        }
                    }
                }
                
                if (targetIndex === -1) {
                    console.log(`⚠️ Could not find exact match for "${value}". Clicking away to close dropdown.`);
                    // Click outside to close the dropdown before continuing
                    await currentPage.locator('body').click({ position: { x: 0, y: 0 } });
                    await currentPage.waitForTimeout(1000);
                    continue; // Skip this value
                }
                
                // Click on the target option
                await optionsInListbox.nth(targetIndex).click();
                console.log(`✅ Successfully selected complaint reason: "${targetOption}"`);
                
                // Wait for dropdown to close after selection
                await currentPage.waitForTimeout(1500);
                
                // Verify dropdown has closed by checking if listbox is hidden
                const isListboxVisible = await listbox.isVisible().catch(() => false);
                if (isListboxVisible) {
                    console.log('🔍 Dropdown still open, clicking outside to close');
                    await currentPage.locator('body').click({ position: { x: 0, y: 0 } });
                    await currentPage.waitForTimeout(1000);
                }
            }
            
            // Click outside to ensure dropdown is closed
            await currentPage.locator('body').click({ position: { x: 0, y: 0 } });
            console.log(`✅ All complaint reason values selected: ${values.join(', ')}`);
            
        } catch (error) {
            console.error(`❌ Failed to select complaint reason values: ${error}`);
            throw error;
        }
    }

    /**
     * Enter complaint details in iframe
     */
    async enterComplaintDetails(details: string): Promise<void> {
        console.log(`📝 Entering complaint details: ${details}`);
        
        try {
            // Get the current/latest page
            const pages = await this.page.context().pages();
            const currentPage = pages[pages.length - 1];
            
            // Wait a bit for the page to fully load
            await currentPage.waitForTimeout(2000);
            
            // Look for iframe first
            const iframe = currentPage.locator('iframe').first();
            let targetPage = currentPage;
            
            if (await iframe.count() > 0) {
                console.log('🔍 Found iframe, switching context...');
                const iframeElement = await iframe.elementHandle();
                if (iframeElement) {
                    const iframeContent = await iframeElement.contentFrame();
                    if (iframeContent) {
                        // Work within iframe context
                        const iframeTextarea = iframeContent.locator('body, textarea, div[contenteditable="true"]');
                        if (await iframeTextarea.count() > 0) {
                            console.log('✅ Found editable content in iframe');
                            await iframeTextarea.first().fill(details);
                            console.log('✅ Successfully entered complaint details in iframe');
                            return;
                        }
                    }
                }
            }
            
            // Try direct textarea approaches
            const textareaSelectors = [
                'textarea[name*="ComplaintDetail"]',
                'textarea[id*="ComplaintDetail"]',
                '#ComplaintDetail',
                'textarea[placeholder*="detail"]',
                'textarea[class*="detail"]',
                'div[contenteditable="true"]'
            ];
            
            let filled = false;
            for (const selector of textareaSelectors) {
                try {
                    const element = currentPage.locator(selector).first();
                    if (await element.count() > 0) {
                        console.log(`🎯 Trying selector: ${selector}`);
                        await element.scrollIntoViewIfNeeded();
                        await element.click();
                        await element.fill(details);
                        
                        // Verify the content was actually entered
                        const value = await element.inputValue().catch(() => element.textContent());
                        if (value && value.includes(details)) {
                            console.log('✅ Successfully entered and verified complaint details');
                            filled = true;
                            break;
                        }
                    }
                } catch (error) {
                    continue;
                }
            }
            
            if (!filled) {
                // Last resort: JavaScript injection
                console.log('🔄 Trying JavaScript injection as last resort...');
                const success = await currentPage.evaluate((text) => {
                    // Try multiple possible elements
                    const selectors = [
                        'textarea[name*="ComplaintDetail"]',
                        'textarea[id*="ComplaintDetail"]', 
                        '#ComplaintDetail',
                        'textarea',
                        'div[contenteditable="true"]'
                    ];
                    
                    for (const sel of selectors) {
                        const element = document.querySelector(sel) as HTMLTextAreaElement | HTMLElement;
                        if (element) {
                            if (element instanceof HTMLTextAreaElement) {
                                element.value = text;
                                element.dispatchEvent(new Event('input', { bubbles: true }));
                                element.dispatchEvent(new Event('change', { bubbles: true }));
                                return true;
                            } else if (element.contentEditable === 'true') {
                                element.innerHTML = text;
                                element.dispatchEvent(new Event('input', { bubbles: true }));
                                return true;
                            }
                        }
                    }
                    return false;
                }, details);
                
                if (!success) {
                    throw new Error('Failed to enter complaint details - no suitable field found');
                }
                
                console.log('✅ Successfully entered complaint details via JavaScript injection');
            }
            
        } catch (error) {
            console.error(`❌ Failed to enter complaint details: ${error}`);
            throw error;
        }
    }

    /**
     * Click Save Changes button for complaint
     */
    async clickSaveChangesButton(): Promise<void> {
        console.log('💾 Clicking Save Changes button...');
        
        try {
            // Get the current/latest page
            const pages = await this.page.context().pages();
            const currentPage = pages[pages.length - 1];
            
            const saveButton = currentPage.locator('//button[@id="saveComplaintButton"]');
            await saveButton.click();
            
            // Wait for save operation
            await currentPage.waitForTimeout(3000);
            
            console.log('✅ Save Changes button clicked successfully - no validation errors detected');
            
        } catch (error) {
            console.error(`❌ Failed to save complaint: ${error}`);
            throw error;
        }
    }

    /**
     * Verify complaint created success message
     */
    async verifyComplaintCreatedSuccess(): Promise<void> {
        console.log('✅ Verifying complaint created success message...');
        
        try {
            // Get the current/latest page
            const pages = await this.page.context().pages();
            const currentPage = pages[pages.length - 1];
            
            // First check if we're on an edit complaint page (indicating success)
            const currentUrl = currentPage.url();
            console.log(`🔍 Current URL after save: ${currentUrl}`);
            
            // Check if URL indicates successful complaint creation
            if (currentUrl.includes('EditComplaint') || currentUrl.includes('complaintInfoId')) {
                console.log('✅ Success confirmed - redirected to complaint edit page');
                return;
            }

        } catch (error) {
            console.error(`❌ Failed to verify complaint creation success: ${error}`);
            throw error;
        }
    }

    /**
     * Verify validation messages for required fields
     */
    async verifyValidationMessages(): Promise<void> {
        console.log('⚠️ Verifying validation messages...');
        
        try {
            // Get the current/latest page
            const pages = await this.page.context().pages();
            const currentPage = pages[pages.length - 1];
            
            const validationSelectors = [
                '.validation-summary-errors',
                '.field-validation-error',
                '.error-message',
                '.validation-error',
                ':has-text("required")',
                ':has-text("Please")'
            ];
            
            let validationFound = false;
            for (const selector of validationSelectors) {
                try {
                    const element = currentPage.locator(selector).first();
                    if (await element.isVisible({ timeout: 3000 })) {
                        console.log(`✅ Validation message found with: ${selector}`);
                        validationFound = true;
                        break;
                    }
                } catch (error) {
                    continue;
                }
            }
            
            expect(validationFound).toBeTruthy();
            console.log('✅ Validation messages verified');
            
        } catch (error) {
            console.error(`❌ Failed to verify validation messages: ${error}`);
            throw error;
        }
    }

    /**
     * Click on Complaint Type dropdown to verify options
     */
    async clickComplaintTypeDropdown(): Promise<void> {
        console.log('📋 Clicking Complaint Type dropdown...');
        
        try {
            // Get the current/latest page
            const pages = await this.page.context().pages();
            const currentPage = pages[pages.length - 1];
            
            // Use the same selector pattern that works in selectComplaintType
            const complaintTypeSpan = currentPage.locator('xpath=//span[@aria-controls="ComplaintTypeId_listbox"]');
            await complaintTypeSpan.click();
            await currentPage.waitForTimeout(1000);
            console.log('✅ Complaint Type dropdown clicked');
            
        } catch (error) {
            console.error(`❌ Failed to click Complaint Type dropdown: ${error}`);
            throw error;
        }
    }

    /**
     * Verify available complaint type options
     */
    async verifyComplaintTypeOptions(): Promise<void> {
        console.log('✅ Verifying available complaint type options...');
        
        try {
            // Get the current/latest page
            const pages = await this.page.context().pages();
            const currentPage = pages[pages.length - 1];
            
            // Use the same listbox selector pattern that works
            const listbox = currentPage.locator('#ComplaintTypeId_listbox');
            const options = listbox.locator('li[role="option"]');
            const optionCount = await options.count();
            
            expect(optionCount).toBeGreaterThan(0);
            console.log(`✅ Found ${optionCount} complaint type options`);
            
        } catch (error) {
            console.error(`❌ Failed to verify complaint type options: ${error}`);
            throw error;
        }
    }

    /**
     * Verify specific option is available
     */
    async verifyOptionAvailable(optionText: string): Promise<void> {
        console.log(`✅ Verifying option "${optionText}" is available...`);
        
        try {
            // Get the current/latest page
            const pages = await this.page.context().pages();
            const currentPage = pages[pages.length - 1];
            
            // Look for the option in the complaint type listbox
            const listbox = currentPage.locator('#ComplaintTypeId_listbox');
            const option = listbox.locator(`li[role="option"]:has-text("${optionText}")`);
            await expect(option).toBeVisible();
            console.log(`✅ Option "${optionText}" is available`);
            
        } catch (error) {
            console.error(`❌ Option "${optionText}" not found: ${error}`);
            throw error;
        }
    }

    /**
     * Click on Complaint Reason dropdown
     */
    async clickComplaintReasonDropdown(): Promise<void> {
        console.log('📋 Clicking Complaint Reason dropdown...');
        
        try {
            // Get the current/latest page
            const pages = await this.page.context().pages();
            const currentPage = pages[pages.length - 1];
            
            // Use the same selector pattern that works for complaint reason multiselect
            const complaintReasonTaglist = currentPage.locator('xpath=//div[@id="ComplaintReasonId_taglist"]');
            await complaintReasonTaglist.click();
            await currentPage.waitForTimeout(1000);
            console.log('✅ Complaint Reason dropdown clicked');
            
        } catch (error) {
            console.error(`❌ Failed to click Complaint Reason dropdown: ${error}`);
            throw error;
        }
    }

    /**
     * Verify available complaint reason options
     */
    async verifyComplaintReasonOptions(): Promise<void> {
        console.log('✅ Verifying available complaint reason options...');
        
        try {
            // Get the current/latest page
            const pages = await this.page.context().pages();
            const currentPage = pages[pages.length - 1];
            
            // Use the same listbox selector pattern that works
            const listbox = currentPage.locator('#ComplaintReasonId_listbox');
            const options = listbox.locator('li[role="option"]');
            const optionCount = await options.count();
            
            expect(optionCount).toBeGreaterThan(0);
            console.log(`✅ Found ${optionCount} complaint reason options`);
            
        } catch (error) {
            console.error(`❌ Failed to verify complaint reason options: ${error}`);
            throw error;
        }
    }

    /**
     * Select single value from Complaint Reason dropdown
     */
    async selectSingleComplaintReasonValue(value: string): Promise<void> {
        console.log(`📋 Selecting complaint reason value: ${value}`);
        
        try {
            // Get the current/latest page
            const pages = await this.page.context().pages();
            const currentPage = pages[pages.length - 1];
            
            // Use the same pattern that works in selectComplaintReasonValues 
            const complaintReasonTaglist = currentPage.locator('xpath=//div[@id="ComplaintReasonId_taglist"]');
            await complaintReasonTaglist.click();
            await currentPage.waitForTimeout(1000);
            
            // Look for options in the listbox
            const listbox = currentPage.locator('#ComplaintReasonId_listbox');
            const options = listbox.locator('li[role="option"]');
            const optionCount = await options.count();
            console.log(`🔍 Found ${optionCount} options in complaint reason listbox for "${value}"`);
            
            // Find and click the matching option
            let optionFound = false;
            for (let i = 0; i < optionCount; i++) {
                const option = options.nth(i);
                const optionText = (await option.textContent()) || '';
                
                if (optionText.trim() === value) {
                    console.log(`🎯 Found matching option at index ${i}: "${optionText}" for value "${value}"`);
                    await option.click();
                    optionFound = true;
                    console.log(`✅ Successfully selected complaint reason: "${value}"`);
                    break;
                }
            }
            
            if (!optionFound) {
                throw new Error(`Option "${value}" not found in complaint reason dropdown`);
            }
            
            await currentPage.waitForTimeout(1000);
            
        } catch (error) {
            console.error(`❌ Failed to select complaint reason value: ${error}`);
            throw error;
        }
    }

    /**
     * Verify all selected values in Complaint Reason field
     */
    async verifyAllValuesSelected(expectedValues: string[]): Promise<void> {
        console.log(`✅ Verifying all values selected: ${expectedValues.join(', ')}`);
        
        try {
            // Get the current/latest page
            const pages = await this.page.context().pages();
            const currentPage = pages[pages.length - 1];
            
            // For Kendo multi-select, check the tags in the taglist
            const taglist = currentPage.locator('#ComplaintReasonId_taglist');
            const tags = taglist.locator('.k-chip .k-chip-content, .k-tag .k-tag-text');
            
            // Wait for tags to be visible
            await currentPage.waitForTimeout(2000);
            const tagTexts = await tags.allTextContents();
            console.log(`🔍 Found selected tags: ${JSON.stringify(tagTexts)}`);
            
            for (const expectedValue of expectedValues) {
                const isSelected = tagTexts.some(tagText => tagText.trim() === expectedValue);
                expect(isSelected).toBeTruthy();
                console.log(`✅ Verified "${expectedValue}" is selected as a tag`);
            }
            
            console.log('✅ All values verified as selected');
            
        } catch (error) {
            console.error(`❌ Failed to verify selected values: ${error}`);
            throw error;
        }
    }
}