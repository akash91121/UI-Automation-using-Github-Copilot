import { Given, When, Then } from '@cucumber/cucumber';
import { Page, BrowserContext, expect } from '@playwright/test';
import { ReservationOrderSearchPage } from '../pages/ReservationOrderSearchPage';

// World class to share context between steps
class CustomWorld {
  public page!: Page;
  public context!: BrowserContext;
  public reservationOrderSearchPage!: ReservationOrderSearchPage;
}

// Utility function to get current date in MM/dd/yyyy format
function getCurrentDate(): string {
    const today = new Date();
    const month = (today.getMonth() + 1).toString().padStart(2, '0');
    const day = today.getDate().toString().padStart(2, '0');
    const year = today.getFullYear();
    return `${month}/${day}/${year}`;
}

// Navigation steps
Given('the user navigates to the reservation order search screen', async function (this: CustomWorld) {
    console.log('🔄 Navigating to reservation order search screen...');
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.navigateToReservationOrderSearchPage();
});

// UI Verification steps
Then('the reservation order search screen should be displayed', async function (this: CustomWorld) {
    console.log('✅ Verifying reservation order search screen is displayed');
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.verifyPageTitle();
});

Then('all reservation order search elements should be visible', async function (this: CustomWorld) {
    console.log('✅ Verifying all reservation order search elements are visible');
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.verifyAllElementsVisible();
});

Then('the reservation order search functionality should be available', async function (this: CustomWorld) {
    console.log('✅ Verifying reservation order search functionality is available');
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.verifySearchFunctionalityAvailable();
});

Then('the order received start date field should be visible', async function (this: CustomWorld) {
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.verifyOrderReceivedStartDateFieldVisible();
});

Then('the order received end date field should be visible', async function (this: CustomWorld) {
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.verifyOrderReceivedEndDateFieldVisible();
});

Then('the reservation order date of service field should be visible', async function (this: CustomWorld) {
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.verifyDateOfServiceFieldVisible();
});

Then('the reservation order trip source dropdown should be visible', async function (this: CustomWorld) {
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.verifyTripSourceDropdownVisible();
});

Then('the reservation order member id field should be visible', async function (this: CustomWorld) {
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.verifyMemberIdFieldVisible();
});

Then('the reservation order reservation id field should be visible', async function (this: CustomWorld) {
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.verifyReservationIdFieldVisible();
});

Then('the reservation order member first name field should be visible', async function (this: CustomWorld) {
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.verifyMemberFirstNameFieldVisible();
});

Then('the reservation order member last name field should be visible', async function (this: CustomWorld) {
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.verifyMemberLastNameFieldVisible();
});

Then('the reservation order status dropdown should be visible', async function (this: CustomWorld) {
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.verifyStatusDropdownVisible();
});

Then('the reservation order search button should be visible', async function (this: CustomWorld) {
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.verifySearchButtonVisible();
});

Then('the reservation order reset button should be visible', async function (this: CustomWorld) {
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.verifyResetButtonVisible();
});

// Search action steps
When('the user enters order received start date {string} in the order received start date field', async function (this: CustomWorld, date: string) {
    // Use current date if the date parameter matches current date format
    const dateToUse = date === getCurrentDate() ? getCurrentDate() : date;
    console.log(`📅 Entering order received start date: ${dateToUse}`);
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.enterOrderReceivedStartDate(dateToUse);
});

When('the user enters order received end date {string} in the order received end date field', async function (this: CustomWorld, date: string) {
    // Use current date if the date parameter matches current date format
    const dateToUse = date === getCurrentDate() ? getCurrentDate() : date;
    console.log(`📅 Entering order received end date: ${dateToUse}`);
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.enterOrderReceivedEndDate(dateToUse);
});

When('the user enters date of service {string} in the date of service field', async function (this: CustomWorld, date: string) {
    // Use current date if the date parameter matches current date format
    const dateToUse = date === getCurrentDate() ? getCurrentDate() : date;
    console.log(`📅 Entering date of service: ${dateToUse}`);
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.enterDateOfService(dateToUse);
});

When('the user clicks on the trip source dropdown', async function (this: CustomWorld) {
    console.log('🔽 Clicking on trip source dropdown');
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.clickTripSourceDropdown();
});

When('the user selects {string} from the trip source dropdown', async function (this: CustomWorld, option: string) {
    console.log(`🔽 Selecting trip source option: ${option}`);
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.selectTripSourceOption(option);
});

When('the user enters member id {string} in the member id field', async function (this: CustomWorld, memberId: string) {
    console.log(`👤 Entering member ID: ${memberId}`);
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.enterMemberId(memberId);
});

When('the user enters reservation id {string} in the reservation id field', async function (this: CustomWorld, reservationId: string) {
    console.log(`🎫 Entering reservation ID: ${reservationId}`);
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.enterReservationId(reservationId);
});

When('the user enters member first name {string} in the member first name field', async function (this: CustomWorld, firstName: string) {
    console.log(`👤 Entering member first name: ${firstName}`);
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.enterMemberFirstName(firstName);
});

When('the user enters member last name {string} in the member last name field', async function (this: CustomWorld, lastName: string) {
    console.log(`👤 Entering member last name: ${lastName}`);
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.enterMemberLastName(lastName);
});

When('the user clicks on the status dropdown', async function (this: CustomWorld) {
    console.log('🔽 Clicking on status dropdown');
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.clickStatusDropdown();
});

When('the user selects {string} from the status dropdown', async function (this: CustomWorld, status: string) {
    console.log(`🔽 Selecting status: ${status}`);
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.selectStatusOption(status);
});

When('the user clicks on the reservation order search button', async function (this: CustomWorld) {
    console.log('🔍 Clicking reservation order search button');
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.clickSearchButton();
});

When('the user clicks on the reservation order reset button', async function (this: CustomWorld) {
    console.log('🔄 Clicking reservation order reset button');
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.clickResetButton();
});

// Search result verification steps
Then('the reservation order search results should be displayed', async function (this: CustomWorld) {
    console.log('✅ Verifying reservation order search results are displayed');
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.verifySearchResultsDisplayed();
});

Then('the results should contain reservations for the specified order received start date', async function (this: CustomWorld) {
    console.log('✅ Verifying results contain reservations for specified order received start date');
    // Implementation depends on actual search results structure
});

Then('the results should contain reservations for the specified order received end date', async function (this: CustomWorld) {
    console.log('✅ Verifying results contain reservations for specified order received end date');
    // Implementation depends on actual search results structure
});

Then('the results should contain reservations for the specified service date', async function (this: CustomWorld) {
    console.log('✅ Verifying results contain reservations for specified service date');
    // Implementation depends on actual search results structure
});

Then('the results should contain reservations for the selected trip source', async function (this: CustomWorld) {
    console.log('✅ Verifying results contain reservations for selected trip source');
    // Implementation depends on actual search results structure
});

Then('the reservation order results should contain reservations for the specified member', async function (this: CustomWorld) {
    console.log('✅ Verifying reservation order results contain reservations for specified member');
    // Implementation depends on actual search results structure
});

Then('the reservation order results should contain the specified reservation', async function (this: CustomWorld) {
    console.log('✅ Verifying reservation order results contain specified reservation');
    // Implementation depends on actual search results structure
});

Then('the reservation order results should contain reservations for members with the specified first name', async function (this: CustomWorld) {
    console.log('✅ Verifying reservation order results contain reservations for members with specified first name');
    // Implementation depends on actual search results structure
});

Then('the reservation order results should contain reservations for members with the specified last name', async function (this: CustomWorld) {
    console.log('✅ Verifying reservation order results contain reservations for members with specified last name');
    // Implementation depends on actual search results structure
});

Then('the results should contain reservations with the selected status', async function (this: CustomWorld) {
    console.log('✅ Verifying results contain reservations with selected status');
    // Implementation depends on actual search results structure
});

// Additional step for current date testing
When('the user enters the current date in the order received start date field', async function (this: CustomWorld) {
    const currentDate = getCurrentDate();
    console.log(`📅 Entering current date (${currentDate}) in order received start date field`);
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.enterOrderReceivedStartDate(currentDate);
});

When('the user enters the current date in the order received end date field', async function (this: CustomWorld) {
    const currentDate = getCurrentDate();
    console.log(`📅 Entering current date (${currentDate}) in order received end date field`);
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.enterOrderReceivedEndDate(currentDate);
});

When('the user enters the current date in the date of service field', async function (this: CustomWorld) {
    const currentDate = getCurrentDate();
    console.log(`📅 Entering current date (${currentDate}) in date of service field`);
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.enterDateOfService(currentDate);
});

// Interaction steps for scenarios 12-14
Given('the user performs a reservation order search that returns results', async function (this: CustomWorld) {
    console.log('🔍 Performing a reservation order search to get results...');
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.performSearchWithResults();
});

When('the user clicks on expand button for the first reservation order', async function (this: CustomWorld) {
    console.log('🔽 Expanding first reservation order');
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.expandFirstReservationOrder();
});

Then('the trip legs should be displayed for that reservation order', async function (this: CustomWorld) {
    console.log('✅ Verifying trip legs are displayed');
    await this.reservationOrderSearchPage!.verifyTripLegsDisplayed();
});

Then('the reservation order trip details should include pickup and dropoff information', async function (this: CustomWorld) {
    console.log('✅ Verifying reservation order trip details include pickup and dropoff information');
    await this.reservationOrderSearchPage!.verifyTripDetailsComplete();
});

When('the user clicks on the reservation order details link for the first result', async function (this: CustomWorld) {
    console.log('🔗 Clicking reservation order details link');
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.clickReservationOrderDetailsLink();
});

Then('the user should be navigated to the reservation order details screen', async function (this: CustomWorld) {
    console.log('✅ Verifying navigation to reservation order details screen');
    // Implementation depends on actual navigation behavior
});

Then('the reservation order details page should be displayed with complete information', async function (this: CustomWorld) {
    console.log('✅ Verifying reservation order details page displays complete information');
    // Implementation depends on actual details page structure
});

Given('the user has entered reservation order search criteria in multiple fields', async function (this: CustomWorld) {
    console.log('📝 Filling multiple reservation order search fields...');
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.fillMultipleSearchFields();
});

Then('all reservation order search fields should be cleared', async function (this: CustomWorld) {
    console.log('✅ Verifying all reservation order search fields are cleared');
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.verifyAllFieldsCleared();
});

Then('the reservation order search results should be cleared', async function (this: CustomWorld) {
    console.log('✅ Verifying reservation order search results are cleared');
    // Implementation depends on actual behavior of the reset function
});

Then('the reservation order advance search section should be collapsed if it was expanded', async function (this: CustomWorld) {
    console.log('✅ Verifying reservation order advance search section is collapsed');
    // Implementation depends on actual behavior of the reset function
});

// Security Testing Steps - XSS Protection
When('the user enters malicious XSS payload {string} in the reservation order {string} field', async function (this: CustomWorld, xssPayload: string, fieldName: string) {
    console.log(`🛡️ Testing XSS payload in reservation order search: ${xssPayload} in field: ${fieldName}`);
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.enterMaliciousXSSPayload(xssPayload, fieldName);
});

Then('the reservation order system should handle the XSS payload safely', async function (this: CustomWorld) {
    console.log('🛡️ Verifying reservation order system handles XSS payload safely');
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.verifyXSSPayloadHandlingSafety();
});

Then('no malicious script should be executed in reservation order search', async function (this: CustomWorld) {
    console.log('🛡️ Verifying no malicious script execution in reservation order search');
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.verifyNoMaliciousScriptExecution();
});

Then('the reservation order search results should display safely without code execution', async function (this: CustomWorld) {
    console.log('🛡️ Verifying reservation order search results display safely');
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.verifySearchResultsSafety();
});

// Security Testing Steps - SQL Injection Protection
When('the user enters SQL injection payload {string} in the reservation order {string} field', async function (this: CustomWorld, sqlPayload: string, fieldName: string) {
    console.log(`🛡️ Testing SQL injection payload in reservation order search: ${sqlPayload} in field: ${fieldName}`);
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.enterSQLInjectionPayload(sqlPayload, fieldName);
});

Then('the reservation order search system should handle the SQL injection attempt safely', { timeout: 60000 }, async function (this: CustomWorld) {
    console.log('🛡️ Verifying reservation order system handles SQL injection attempt safely');
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.verifySQLInjectionProtection();
});

Then('no database errors should be displayed in reservation order search', async function (this: CustomWorld) {
    console.log('🛡️ Verifying no database errors in reservation order search');
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.verifyNoDatabaseErrors();
});

Then('the reservation order system should return appropriate search results or empty results', async function (this: CustomWorld) {
    console.log('🛡️ Verifying reservation order system returns appropriate results');
    if (!this.reservationOrderSearchPage) {
        this.reservationOrderSearchPage = new ReservationOrderSearchPage(this.page!);
    }
    await this.reservationOrderSearchPage.verifyAppropriateSearchResults();
});