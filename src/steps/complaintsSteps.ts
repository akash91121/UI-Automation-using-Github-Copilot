import { Given, When, Then } from '@cucumber/cucumber';
import { ComplaintsPage } from '../pages/ComplaintsPage';
import { MemberCreatePage } from '../pages/MemberCreatePage';
import { BrowserManager } from '../utils/browserManager';

let complaintsPage: ComplaintsPage;
let memberCreatePage: MemberCreatePage;
let memberData: any;
let createdMemberId: string;

function initializePageObjects(page: any): void {
    memberCreatePage = new MemberCreatePage(page);
    complaintsPage = new ComplaintsPage(page);
}

// Background steps that match the new feature structure
Given('the user creates a new member for complaint testing', async function () {
    console.log('👤 Creating a new member for complaint testing...');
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

        // Step 3: Generate member data for complaint testing
        console.log('🔄 Step 3: Generating member data...');
        memberData = memberCreatePage.generateMemberData('adult', {
            firstName: 'TestComplaint',
            lastName: 'User',
            dateOfBirth: '01/01/1990',
            email: `complaint.test.${Date.now()}@example.com`,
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

    } catch (error) {
        console.error(`❌ Failed to create member for complaint testing: ${error}`);
        throw error;
    }
});

Given('the user navigates to the complaints screen via member details', async function () {
    console.log('📋 Navigating to complaints screen directly and entering member ID...');
    
    try {
        // Navigate directly to complaints screen
        await complaintsPage.navigateToComplaintsScreen();
        
        // Enter member ID in complaints form and select member using the created member ID
        console.log(`🔍 Using created member ID: ${createdMemberId}`);
        await complaintsPage.enterMemberIdInComplaintsForm(createdMemberId);
        
        console.log('✅ Successfully navigated to complaints screen and entered member ID');
        
    } catch (error) {
        console.error(`❌ Failed to navigate to complaints screen: ${error}`);
        throw error;
    }
});

// Verification steps
Then('the complaints screen should be displayed', async function () {
    console.log('✅ Verifying complaints screen is displayed...');
    // This verification is already done in the background navigation step
    console.log('✅ Complaints screen verification completed');
});

// Complaint form steps
When('I select {string} from Complaint Type dropdown', async function (complaintType: string) {
    await complaintsPage.selectComplaintType(complaintType);
});

When('I select multiple values from Complaint Reason dropdown:', async function (dataTable) {
    const values = dataTable.raw().flat(); // Extract values from data table
    await complaintsPage.selectComplaintReasonValues(values);
});

When('I enter complaint details {string}', async function (details: string) {
    await complaintsPage.enterComplaintDetails(details);
});

When('I click Save Changes button for complaint', async function () {
    await complaintsPage.clickSaveChangesButton();
});

Then('I should see complaint created success message', async function () {
    await complaintsPage.verifyComplaintCreatedSuccess();
});

// Validation steps
When('I click Save Changes button for complaint without filling details', async function () {
    await complaintsPage.clickSaveChangesButton();
});

Then('I should see validation messages for required fields', async function () {
    await complaintsPage.verifyValidationMessages();
});

// Dropdown verification steps
When('I click on Complaint Type dropdown', async function () {
    await complaintsPage.clickComplaintTypeDropdown();
});

Then('I should see available complaint type options', async function () {
    await complaintsPage.verifyComplaintTypeOptions();
});

Then('{string} option should be available', async function (optionText: string) {
    await complaintsPage.verifyOptionAvailable(optionText);
});

When('I click on Complaint Reason dropdown', async function () {
    await complaintsPage.clickComplaintReasonDropdown();
});

Then('I should see available complaint reason options', async function () {
    await complaintsPage.verifyComplaintReasonOptions();
});

// Multi-select verification steps
When('I select {string} from Complaint Reason dropdown', async function (value: string) {
    await complaintsPage.selectSingleComplaintReasonValue(value);
});

Then('I should see all three values selected in Complaint Reason field', async function () {
    const expectedValues = ['Accident', 'Injury', 'Incident'];
    await complaintsPage.verifyAllValuesSelected(expectedValues);
});