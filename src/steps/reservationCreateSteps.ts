import { Given, When, Then } from '@cucumber/cucumber';
import { Page } from 'playwright';
import { ReservationCreatePage } from '../pages/ReservationCreatePage';
import { LoginPage } from '../pages/loginPage';
import { MemberCreatePage } from '../pages/MemberCreatePage';
import { expect } from '@playwright/test';

let reservationCreatePage: ReservationCreatePage;
let loginPage: LoginPage;
let memberCreatePage: MemberCreatePage;
let page: Page;
let createdMemberId: string;
let memberData: any;

// Background Steps - Initialize page objects when needed
function initializePageObjects(pageInstance: Page) {
    // Always create fresh instances for each test to prevent URL contamination
    page = pageInstance;
    loginPage = new LoginPage(page);
    memberCreatePage = new MemberCreatePage(page);
    reservationCreatePage = new ReservationCreatePage(page);
}

Given('the user creates a new member for reservation testing', async function () {
    console.log('👤 Creating a new member for reservation testing...');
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

        // Step 3: Generate member data for reservation testing
        console.log('🔄 Step 3: Generating member data...');
        memberData = memberCreatePage.generateMemberData('adult', {
            firstName: 'TestReservation',
            lastName: 'User',
            dateOfBirth: '01/01/1990',
            email: `reservation.test.${Date.now()}@example.com`,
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

        // Step 7: Extract the unmasked member ID by clicking on the Member ID field
        console.log(`🔄 Step 7: Saving created member ID... ${memberData.uniqueId}`);
        createdMemberId = memberData.uniqueId; // Default to masked ID
        
        
    } catch (error: any) {
        console.error('❌ Member creation failed:', error.message);
        throw new Error(`Failed to create member for reservation testing: ${error.message}`);
    }
});

Given('the user navigates to the reservation create screen', async function () {
    initializePageObjects(this.page);
    await reservationCreatePage.navigateToReservationCreatePage();
    console.log('🔄 Navigating to reservation create screen...');
});

// Scenario Steps
Then('the reservation create screen should be displayed', async function () {
    initializePageObjects(this.page);
    await reservationCreatePage.verifyReservationCreateFormDisplayed();
    await reservationCreatePage.verifyPageTitle();
    console.log('✅ Reservation create screen is displayed');
});

When('I enter the member id for reservation', async function () {
    initializePageObjects(this.page);
    if (!createdMemberId) {
        throw new Error('No member ID available. Member should be created in background steps.');
    }
    await reservationCreatePage.enterMemberId(createdMemberId);
    console.log(`📝 Entered member ID: ${createdMemberId}`);
});

When('I select current date for reservation', async function () {
    await reservationCreatePage.selectCurrentDate();
    console.log('📅 Selected current date for reservation');
});

When('I fill additional reservation details', async function () {
    initializePageObjects(this.page);
    await reservationCreatePage.fillAdditionalReservationFields();
    console.log('📝 Filled additional reservation details');
});

When('I select future date for reservation', async function () {
    await reservationCreatePage.selectFutureDate();
    console.log('📅 Selected future date for reservation');
});

When('I configure single leg with will call option', async function () {
    await reservationCreatePage.configureSingleLegWillCall();
    console.log('🚗 Configured single leg with will call option');
});

When('I configure leg with appointment time', async function () {
    await reservationCreatePage.configureLegWithAppointment();
    console.log('🔄 Configured leg with appointment time');
});

When('I click on tick button', async function () {
    await reservationCreatePage.tickSaveReservation();
    console.log('💾 Saving the reservation...');
});

When('I click on Will Call option for return leg', async function () {
    await reservationCreatePage.selectWillCallForReturnLeg();
    console.log('🚗 Selected Will Call option for return leg');
});

When('I click on return trip', async function () {
    await reservationCreatePage.clickOnReturnTripButton();
    console.log('💾 Saving the reservation...');
});

When('I start measuring performance for reservation creation', async function () {
    initializePageObjects(this.page);
    await reservationCreatePage.startPerformanceMeasurement();
});

When('I save the reservation', async function () {
    initializePageObjects(this.page);
    // Mark save operation start time for performance tracking
    reservationCreatePage.markSaveOperationStart();
    await reservationCreatePage.saveReservation();
    console.log('💾 Saving the reservation...');
});

Then('the reservation should be created successfully', async function () {
    await reservationCreatePage.verifyReservationCreatedSuccessfully();
    console.log('✅ Reservation created successfully');
});

Then('I should see the reservation confirmation', async function () {
    await reservationCreatePage.verifyReservationConfirmation();
    console.log('✅ Reservation confirmation displayed');
});

When('I click on Create Standing Order button', async function () {
    await reservationCreatePage.clickCreateStandingOrderButton();
    console.log('🔄 Clicked on Create Standing Order button');
});

Then('I should be redirected to Create Standing Order screen', async function () {
    await reservationCreatePage.verifyCreateStandingOrderScreenDisplayed();
    console.log('✅ Redirected to Create Standing Order screen');
});

When('I click on Copy Reservation button', async function () {
    await reservationCreatePage.clickCopyReservationButton();
    console.log('🔄 Clicked on Copy Reservation button');
});

Then('I should be redirected to Create Reservation screen', async function () {
    await reservationCreatePage.verifyCreateReservationScreenDisplayed();
    console.log('✅ Redirected to Create Reservation screen');
});

When('I click on Client Format Note button', async function () {
    await reservationCreatePage.clickClientFormatNoteButton();
    console.log('🔄 Clicked on Client Format Note button');
});

Then('Modal Pop up should be displayed with the details of the reservation', async function () {
    await reservationCreatePage.verifyClientFormatNoteModalDisplayed();
    console.log('✅ Modal Pop up displayed with reservation details');
});

Then('I should measure and validate the performance metrics for reservation creation', async function () {
    initializePageObjects(this.page);
    const performanceMetrics = await reservationCreatePage.measureAndValidatePerformanceMetrics();
    // Store metrics for reporting
    this.performanceMetrics = performanceMetrics;
});



















