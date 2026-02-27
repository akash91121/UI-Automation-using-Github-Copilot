import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { Page, BrowserContext } from '@playwright/test';
import { ComplaintDashboardPage } from '../pages/ComplaintDashboardPage';

// World class to share context between steps
class CustomWorld {
  public page!: Page;
  public context!: BrowserContext;
  public complaintDashboardPage!: ComplaintDashboardPage;

  constructor() {
    // Constructor will be called by Cucumber
  }

  skip(): void {
    // Skip implementation for test skipping
    console.log('⏭️ Step skipped');
  }
}

/**
 * Step Definitions for Complaint Dashboard Feature
 */

// =============================================================================
// Navigation Steps
// =============================================================================

Given('the user navigates to the Complaint Dashboard', async function (this: CustomWorld) {
  try {
    console.log('📋 Navigating to Complaint Dashboard...');
    
    // Initialize ComplaintDashboardPage if not already done
    if (!this.complaintDashboardPage && this.page) {
      this.complaintDashboardPage = new ComplaintDashboardPage(this.page);
    }
    
    // Navigate to complaint dashboard
    await this.complaintDashboardPage.navigateToComplaintDashboard();
    
    console.log('✅ Successfully navigated to Complaint Dashboard');
  } catch (error) {
    console.error('❌ Failed to navigate to Complaint Dashboard:', error);
    throw error;
  }
});

// =============================================================================
// Verification Steps
// =============================================================================

Then('the complaint dashboard should be displayed', async function (this: CustomWorld) {
  try {
    // Initialize ComplaintDashboardPage if not already done
    if (!this.complaintDashboardPage && this.page) {
      this.complaintDashboardPage = new ComplaintDashboardPage(this.page);
    }
    
    console.log('✅ Verifying complaint dashboard is displayed...');
    const isDashboardDisplayed = await this.complaintDashboardPage.isComplaintDashboardDisplayed();
    expect(isDashboardDisplayed).toBeTruthy();
    console.log('✅ Complaint dashboard verification completed');
  } catch (error) {
    console.error('❌ Failed to verify complaint dashboard display:', error);
    throw error;
  }
});

Then('the following columns should be visible in the complaint table:', async function (this: CustomWorld, dataTable: any) {
  try {
    // Initialize ComplaintDashboardPage if not already done
    if (!this.complaintDashboardPage && this.page) {
      this.complaintDashboardPage = new ComplaintDashboardPage(this.page);
    }
    
    // Extract expected columns from data table
    const expectedColumns: string[] = dataTable.raw().flat();
    
    console.log(`📋 Verifying ${expectedColumns.length} columns are visible...`);
    await this.complaintDashboardPage.verifyColumnsPresent(expectedColumns);
    console.log('✅ All columns verified successfully');
  } catch (error) {
    console.error('❌ Failed to verify table columns:', error);
    throw error;
  }
});

Then('the complaint table should contain at least {int} record', async function (this: CustomWorld, minRecords: number) {
  try {
    // Initialize ComplaintDashboardPage if not already done
    if (!this.complaintDashboardPage && this.page) {
      this.complaintDashboardPage = new ComplaintDashboardPage(this.page);
    }
    
    await this.complaintDashboardPage.verifyTableHasRecords(minRecords);
    console.log(`✅ Verified table has at least ${minRecords} record(s)`);
  } catch (error) {
    console.error('❌ Failed to verify table records count:', error);
    throw error;
  }
});

Then('each complaint record should display required information', async function (this: CustomWorld) {
  try {
    // Initialize ComplaintDashboardPage if not already done
    if (!this.complaintDashboardPage && this.page) {
      this.complaintDashboardPage = new ComplaintDashboardPage(this.page);
    }
    
    await this.complaintDashboardPage.verifyRecordsHaveRequiredInfo();
    console.log('✅ Verified records display required information');
  } catch (error) {
    console.error('❌ Failed to verify record information:', error);
    throw error;
  }
});

Then('the complaint table should display filtered results', async function (this: CustomWorld) {
  try {
    // Initialize ComplaintDashboardPage if not already done
    if (!this.complaintDashboardPage && this.page) {
      this.complaintDashboardPage = new ComplaintDashboardPage(this.page);
    }
    
    await this.complaintDashboardPage.verifyFilteredResults();
    console.log('✅ Filtered results verified');
  } catch (error) {
    console.error('❌ Failed to verify filtered results:', error);
    throw error;
  }
});

Then('the following search options should be available:', async function (this: CustomWorld, dataTable: any) {
  try {
    // Initialize ComplaintDashboardPage if not already done
    if (!this.complaintDashboardPage && this.page) {
      this.complaintDashboardPage = new ComplaintDashboardPage(this.page);
    }
    
    // Extract expected options from data table
    const expectedOptions: string[] = dataTable.raw().flat();
    
    console.log(`📋 Verifying ${expectedOptions.length} search options are available...`);
    await this.complaintDashboardPage.verifySearchOptionsAvailable(expectedOptions);
    console.log('✅ All search options verified successfully');
  } catch (error) {
    console.error('❌ Failed to verify search options:', error);
    throw error;
  }
});

// =============================================================================
// Action Steps - Search Functionality
// =============================================================================

When('I select {string} from the search dropdown', async function (this: CustomWorld, option: string) {
  try {
    // Initialize ComplaintDashboardPage if not already done
    if (!this.complaintDashboardPage && this.page) {
      this.complaintDashboardPage = new ComplaintDashboardPage(this.page);
    }
    
    console.log(`📋 Selecting "${option}" from search dropdown...`);
    await this.complaintDashboardPage.selectSearchDropdownOption(option);
    console.log(`✅ Successfully selected "${option}" from search dropdown`);
  } catch (error) {
    console.error(`❌ Failed to select "${option}" from search dropdown:`, error);
    throw error;
  }
});

When('I click on the search dropdown', async function (this: CustomWorld) {
  try {
    // Initialize ComplaintDashboardPage if not already done
    if (!this.complaintDashboardPage && this.page) {
      this.complaintDashboardPage = new ComplaintDashboardPage(this.page);
    }
    
    await this.complaintDashboardPage.clickSearchDropdown();
    console.log('✅ Search dropdown clicked successfully');
  } catch (error) {
    console.error('❌ Failed to click search dropdown:', error);
    throw error;
  }
});

When('I enter {string} in the search input field', async function (this: CustomWorld, searchText: string) {
  try {
    // Initialize ComplaintDashboardPage if not already done
    if (!this.complaintDashboardPage && this.page) {
      this.complaintDashboardPage = new ComplaintDashboardPage(this.page);
    }
    
    console.log(`📝 Entering "${searchText}" in search input field...`);
    await this.complaintDashboardPage.enterSearchText(searchText);
    console.log(`✅ Successfully entered "${searchText}" in search input field`);
  } catch (error) {
    console.error(`❌ Failed to enter "${searchText}" in search input field:`, error);
    throw error;
  }
});

// =============================================================================
// Action Steps - Export Functionality
// =============================================================================

When('I click the Export button', async function (this: CustomWorld) {
  try {
    // Initialize ComplaintDashboardPage if not already done
    if (!this.complaintDashboardPage && this.page) {
      this.complaintDashboardPage = new ComplaintDashboardPage(this.page);
    }
    
    await this.complaintDashboardPage.clickExportButton();
    console.log('✅ Export button clicked successfully');
  } catch (error) {
    console.error('❌ Failed to click Export button:', error);
    throw error;
  }
});

Then('a popup should be displayed with the message {string}', async function (this: CustomWorld, expectedMessage: string) {
  try {
    // Initialize ComplaintDashboardPage if not already done
    if (!this.complaintDashboardPage && this.page) {
      this.complaintDashboardPage = new ComplaintDashboardPage(this.page);
    }
    
    await this.complaintDashboardPage.verifyExportPopupMessage(expectedMessage);
    console.log(`✅ Popup message verified: "${expectedMessage}"`);
  } catch (error) {
    console.error('❌ Failed to verify popup message:', error);
    throw error;
  }
});

// =============================================================================
// Verification Steps - Dropdown State
// =============================================================================

Then('the {string} button should be disabled', async function (this: CustomWorld, buttonName: string) {
  try {
    // Initialize ComplaintDashboardPage if not already done
    if (!this.complaintDashboardPage && this.page) {
      this.complaintDashboardPage = new ComplaintDashboardPage(this.page);
    }
    
    console.log(`🔍 Verifying "${buttonName}" button is disabled...`);
    const isDisabled = await this.complaintDashboardPage.isDropdownDisabled(buttonName);
    expect(isDisabled).toBeTruthy();
    console.log(`✅ "${buttonName}" button is disabled as expected`);
  } catch (error) {
    console.error(`❌ Failed to verify "${buttonName}" button is disabled:`, error);
    throw error;
  }
});

Then('the {string} button should be enabled', async function (this: CustomWorld, buttonName: string) {
  try {
    // Initialize ComplaintDashboardPage if not already done
    if (!this.complaintDashboardPage && this.page) {
      this.complaintDashboardPage = new ComplaintDashboardPage(this.page);
    }
    
    console.log(`🔍 Verifying "${buttonName}" button is enabled...`);
    const isEnabled = await this.complaintDashboardPage.isDropdownEnabled(buttonName);
    expect(isEnabled).toBeTruthy();
    console.log(`✅ "${buttonName}" button is enabled as expected`);
  } catch (error) {
    console.error(`❌ Failed to verify "${buttonName}" button is enabled:`, error);
    throw error;
  }
});

// =============================================================================
// Action Steps - Complaint Selection
// =============================================================================

When('I select the first complaint using checkbox', async function (this: CustomWorld) {
  try {
    // Initialize ComplaintDashboardPage if not already done
    if (!this.complaintDashboardPage && this.page) {
      this.complaintDashboardPage = new ComplaintDashboardPage(this.page);
    }
    
    await this.complaintDashboardPage.selectFirstComplaint();
    console.log('✅ First complaint selected successfully');
  } catch (error) {
    console.error('❌ Failed to select first complaint:', error);
    throw error;
  }
});

When('I select multiple complaints using checkboxes', async function (this: CustomWorld) {
  try {
    // Initialize ComplaintDashboardPage if not already done
    if (!this.complaintDashboardPage && this.page) {
      this.complaintDashboardPage = new ComplaintDashboardPage(this.page);
    }
    
    await this.complaintDashboardPage.selectMultipleComplaints(2);
    console.log('✅ Multiple complaints selected successfully');
  } catch (error) {
    console.error('❌ Failed to select multiple complaints:', error);
    throw error;
  }
});

// =============================================================================
// Action Steps - Assign To and Change Status
// =============================================================================

When('I click on {string} button', async function (this: CustomWorld, buttonName: string) {
  try {
    // Initialize ComplaintDashboardPage if not already done
    if (!this.complaintDashboardPage && this.page) {
      this.complaintDashboardPage = new ComplaintDashboardPage(this.page);
    }
    
    if (buttonName.toLowerCase().includes('assign')) {
      await this.complaintDashboardPage.clickAssignToDropdown();
    } else if (buttonName.toLowerCase().includes('status')) {
      await this.complaintDashboardPage.clickChangeStatusDropdown();
    } else {
      throw new Error(`Unknown button: ${buttonName}`);
    }
    
    console.log(`✅ ${buttonName} button clicked successfully`);
  } catch (error) {
    console.error(`❌ Failed to click ${buttonName} button:`, error);
    throw error;
  }
});

Then('the assign to options should be displayed', async function (this: CustomWorld) {
  try {
    // Initialize ComplaintDashboardPage if not already done
    if (!this.complaintDashboardPage && this.page) {
      this.complaintDashboardPage = new ComplaintDashboardPage(this.page);
    }
    
    await this.complaintDashboardPage.verifyAssignToOptionsDisplayed();
    console.log('✅ Assign To options verified');
  } catch (error) {
    console.error('❌ Failed to verify Assign To options:', error);
    throw error;
  }
});

Then('the status change options should be displayed', async function (this: CustomWorld) {
  try {
    // Initialize ComplaintDashboardPage if not already done
    if (!this.complaintDashboardPage && this.page) {
      this.complaintDashboardPage = new ComplaintDashboardPage(this.page);
    }
    
    await this.complaintDashboardPage.verifyStatusChangeOptionsDisplayed();
    console.log('✅ Change Status options verified');
  } catch (error) {
    console.error('❌ Failed to verify Change Status options:', error);
    throw error;
  }
});

// =============================================================================
// Action Steps - Converted Grievances
// =============================================================================

When('I check the {string} checkbox', async function (this: CustomWorld, checkboxName: string) {
  try {
    // Initialize ComplaintDashboardPage if not already done
    if (!this.complaintDashboardPage && this.page) {
      this.complaintDashboardPage = new ComplaintDashboardPage(this.page);
    }
    
    if (checkboxName.toLowerCase().includes('converted')) {
      await this.complaintDashboardPage.checkConvertedGrievancesCheckbox();
      console.log(`✅ ${checkboxName} checkbox checked successfully`);
    } else {
      throw new Error(`Unknown checkbox: ${checkboxName}`);
    }
  } catch (error) {
    console.error(`❌ Failed to check ${checkboxName} checkbox:`, error);
    throw error;
  }
});

Then('the complaint table should display only converted grievances', async function (this: CustomWorld) {
  try {
    // Initialize ComplaintDashboardPage if not already done
    if (!this.complaintDashboardPage && this.page) {
      this.complaintDashboardPage = new ComplaintDashboardPage(this.page);
    }
    
    await this.complaintDashboardPage.verifyOnlyConvertedGrievancesDisplayed();
    console.log('✅ Verified only converted grievances are displayed');
  } catch (error) {
    console.error('❌ Failed to verify converted grievances display:', error);
    throw error;
  }
});
