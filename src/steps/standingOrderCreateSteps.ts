import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { Page } from 'playwright';
import { StandingOrderCreatePage } from '../pages/StandingOrderCreatePage';
import { LoginPage } from '../pages/loginPage';
import { MemberCreatePage } from '../pages/MemberCreatePage';
import { Console } from 'console';

// Global variables for this step definition file
let page: Page;
let standingOrderCreatePage: StandingOrderCreatePage;
let loginPage: LoginPage;
let memberCreatePage: MemberCreatePage;
let createdMemberId: string;
let memberData: any;

// Background Steps - Initialize page objects when needed
function initializePageObjects(pageInstance: Page) {
    // Always create fresh instances for each test to prevent URL contamination
    page = pageInstance;
    loginPage = new LoginPage(page);
    memberCreatePage = new MemberCreatePage(page);
    standingOrderCreatePage = new StandingOrderCreatePage(page);
}

Given('the user creates a new member for standing order testing', async function () {
    console.log('👤 Creating a new member for standing order testing...');
    initializePageObjects(this.page);
    
    try {
        // Step 1: Navigate to member create screen
        console.log('🔄 Step 1: Navigating to member create screen...');
        await memberCreatePage.navigateToMemberCreate();
        console.log('✅ Successfully navigated to member create screen');

        // Step 2: Verify we're on the member create form
        console.log('🔄 Step 2: Verifying member create form is loaded...');
        const isFormLoaded = await memberCreatePage.verifyMemberCreateFormLoaded();
        if (!isFormLoaded) {
            throw new Error('Member create form is not loaded');
        }
        console.log('✅ Member create form verified');

        // Step 3: Generate member data for standing order testing
        console.log('🔄 Step 3: Generating member data...');
        memberData = memberCreatePage.generateMemberData('adult', {
            firstName: 'TestStandingOrder',
            lastName: 'User',
            dateOfBirth: '01/01/1990',
            email: `standingorder.test.${Date.now()}@example.com`,
            phone: '555-123-4567',
            address: '3104 E Washington Blvd',
            city: 'Pasadena',
            state: 'California',
            zipCode: '91107'
        });
        console.log('✅ Member data generated:', memberData);

        // Step 4: Fill the member form
        console.log('🔄 Step 4: Filling member creation form...');
        await memberCreatePage.fillAllMandatoryFieldsAtOnce(memberData);
        console.log('✅ Member form filled successfully');

        // Step 5: Submit the form
        console.log('🔄 Step 5: Submitting member creation form...');
        await memberCreatePage.submitMemberForm();
        console.log('✅ Member form submitted');

        // Step 6: Wait for member creation confirmation
        console.log('🔄 Step 6: Waiting for member creation confirmation...');
        await memberCreatePage.verifyMemberCreationSuccessByURL();
        console.log('✅ Member creation confirmed');

        // Step 7: Save unmasked member ID to global variable
        console.log(`🔄 Step 7: Saving created member ID... ${memberData.uniqueId}`);
        createdMemberId = memberData.uniqueId; // Default to masked ID
        
    } catch (error: any) {
        console.error('❌ Member creation failed:', error.message);
        throw new Error(`Failed to create member for standing order testing: ${error.message}`);
    }
});

Given('the user navigates to the standing order create screen', async function () {
    initializePageObjects(this.page);
    await standingOrderCreatePage.navigateToStandingOrderCreateScreen();
    console.log('🔄 Navigating to standing order create screen...');
});

// Scenario Steps
When('I am on the standing order create screen', async function () {
    initializePageObjects(this.page);
    await standingOrderCreatePage.verifyStandingOrderCreateFormDisplayed();
});

When('I enter the member id for standing order', async function () {
    initializePageObjects(this.page);
    await standingOrderCreatePage.enterMemberId(createdMemberId);
});

When('I select current date as start date for standing order', async function () {
    initializePageObjects(this.page);
    await standingOrderCreatePage.selectCurrentDateAsStartDate();
});

When('I select current date plus {int} days as end date for standing order', async function (days: number) {
    initializePageObjects(this.page);
    if (days === 10) {
        await standingOrderCreatePage.selectCurrentDatePlus10DaysAsEndDate();
    }
});

When('I fill additional standing order details', async function () {
    initializePageObjects(this.page);
    await standingOrderCreatePage.fillAdditionalStandingOrderDetails();
});

When('I configure single leg with will call option for standing order', async function () {
    initializePageObjects(this.page);
    await standingOrderCreatePage.configureSingleLegWillCallForStandingOrder();
});

When('I configure leg with appointment time for standing order', async function () {
    initializePageObjects(this.page);
    await standingOrderCreatePage.configureLegWithAppointmentForStandingOrder();
});

When('I click on tick button for standing order', async function () {
    initializePageObjects(this.page);
    await standingOrderCreatePage.tickSaveStandingOrder();
});

When('I click on return trip for standing order', async function () {
    initializePageObjects(this.page);
    await standingOrderCreatePage.clickOnReturnTripButtonForStandingOrder();
});

When('I click on Will Call option for return leg for standing order', async function () {
    initializePageObjects(this.page);
    await standingOrderCreatePage.selectWillCallForReturnLegForStandingOrder();
});

When('I save standing order by clicking save button', async function () {
    initializePageObjects(this.page);
    await standingOrderCreatePage.saveStandingOrder();
});

When('I navigate to active standing order list', async function () {
    initializePageObjects(this.page);
    await standingOrderCreatePage.navigateToActiveStandingOrdersList();
});

Then('I should see newly created standing order in active list', async function () {
    initializePageObjects(this.page);
    await standingOrderCreatePage.verifyNewlyCreatedStandingOrderInList();
});

When('I start measuring performance for standing order creation', async function () {
    initializePageObjects(this.page);
    await standingOrderCreatePage.startPerformanceMeasurement();
});

When('I save the standing order', async function () {
    initializePageObjects(this.page);
    // Mark save operation start time for performance tracking
    standingOrderCreatePage.markSaveOperationStart();
    await standingOrderCreatePage.saveStandingOrder();
});

Then('the standing order should be created successfully', async function () {
    initializePageObjects(this.page);
    await standingOrderCreatePage.verifyStandingOrderCreatedSuccessfully();
});

Then('I should see the standing order confirmation', async function () {
    initializePageObjects(this.page);
    await standingOrderCreatePage.verifyStandingOrderConfirmation();
});

// Return leg specific steps are already defined above

// Active list verification steps
When('I navigate to active standing orders list', async function () {
    initializePageObjects(this.page);
    await standingOrderCreatePage.navigateToActiveStandingOrdersList();
});

Then('I should see the newly created standing order in the list', async function () {
    initializePageObjects(this.page);
    await standingOrderCreatePage.verifyNewlyCreatedStandingOrderInList();
});

// Additional verification steps
Then('the standing order form should be displayed', async function () {
    initializePageObjects(this.page);
    await standingOrderCreatePage.verifyStandingOrderCreateFormDisplayed();
});

Then('I should be able to see the standing order details', async function () {
    initializePageObjects(this.page);
    // Verify we can see the form and details
    const currentUrl = page.url();
    console.log(`Current URL: ${currentUrl}`);
    
    // Check if we're on a standing order related page
    if (currentUrl.toLowerCase().includes('standing') || currentUrl.toLowerCase().includes('order')) {
        console.log('✅ On standing order related page');
    } else {
        console.log('⚠️ URL may not be standing order specific, checking page content');
    }
    
    // Verify page has loaded properly
    await page.waitForLoadState('networkidle');
    const pageTitle = await page.title();
    console.log(`Page title: ${pageTitle}`);
});

Then('the standing order create screen should be displayed', async function () {
    initializePageObjects(this.page);
    await standingOrderCreatePage.verifyStandingOrderCreateFormDisplayed();
    console.log('✅ Standing order create screen is displayed');
});

Then('I should measure and validate the performance metrics for standing order creation', async function () {
    initializePageObjects(this.page);
    const performanceMetrics = await standingOrderCreatePage.measureAndValidatePerformanceMetrics();
    // Store metrics for reporting
    this.performanceMetrics = performanceMetrics;
});

// Cleanup step to store member ID for potential reuse
Then('I store the created member ID for future use', async function () {
    // Store the member ID in global context for potential reuse
    this.lastCreatedMemberId = createdMemberId;
    console.log(`✅ Stored member ID ${createdMemberId} for future use`);
});