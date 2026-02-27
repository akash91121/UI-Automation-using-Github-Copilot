Feature: Complaint Dashboard
  As a CCERTS user
  I want to view and search complaints on the dashboard
  So that I can manage and track complaint records effectively

  Background:
    Given the user navigates to the CCERTS login page
    And the user logs in with valid credentials
    And the user navigates to the Complaint Dashboard

  @complaint-dashboard @dashboard-view
  Scenario: 1) Verify Complaint Dashboard is displayed with all columns
    Then the complaint dashboard should be displayed
    And the following columns should be visible in the complaint table:
      | Id                  |
      | Trip Id             |
      | Complaint Date      |
      | Client              |
      | Status              |
      | Due Date            |
      | Type                |
      | Assigned To         |
      | Case Number         |
      | Subcontractor       |
      | Claim Number        |
      | Disposition         |
      | Complaint Subtype   |
      | Created On          |
      | Created By          |

  @complaint-dashboard @search-functionality
  Scenario: 2) Verify complaint search with dropdown and input field
    Then the complaint dashboard should be displayed
    When I select "Case Number" from the search dropdown
    And I enter "TEST1447" in the search input field
    Then the complaint table should display filtered results

  @complaint-dashboard @search-options
  Scenario: 3) Verify search dropdown options are available
    Then the complaint dashboard should be displayed
    When I click on the search dropdown
    Then the following search options should be available:
      | All                 |
      | Case Number         |
      | Trip Number         |
      | Member Id           |
      | Member Name         |
      | Created By          |
      | Complaint Id        |
      | Claim Number        |
      | Subcontractor       |

  @complaint-dashboard @table-data
  Scenario: 4) Verify complaint records are displayed in the table
    Then the complaint dashboard should be displayed
    And the complaint table should contain at least 1 record
    And each complaint record should display required information

  @complaint-dashboard @disabled-buttons
  Scenario: 5) Verify Assigned To and Change Status buttons are initially disabled
    Then the complaint dashboard should be displayed
    And the "Assign To" button should be disabled
    And the "Change Status" button should be disabled

  @complaint-dashboard @select-complaint
  Scenario: 6) Verify buttons are enabled after selecting a complaint
    Then the complaint dashboard should be displayed
    When I select the first complaint using checkbox
    Then the "Assign To" button should be enabled
    And the "Change Status" button should be enabled

  @complaint-dashboard @assign-to
  Scenario: 7) Verify Assign To button functionality
    Then the complaint dashboard should be displayed
    When I select the first complaint using checkbox
    And I click on "Assign To" button
    Then the assign to options should be displayed

  @complaint-dashboard @change-status
  Scenario: 8) Verify Change Status button functionality
    Then the complaint dashboard should be displayed
    When I select the first complaint using checkbox
    And I click on "Change Status" button
    Then the status change options should be displayed

  @complaint-dashboard @converted-grievances
  Scenario: 9) Verify Converted Grievances checkbox filters complaints
    Then the complaint dashboard should be displayed
    When I check the "Converted Grievances" checkbox
    Then the complaint table should display only converted grievances

  @complaint-dashboard @multi-select
  Scenario: 10) Verify multiple complaints can be selected
    Then the complaint dashboard should be displayed
    When I select multiple complaints using checkboxes
    Then the "Assign To" button should be enabled
    And the "Change Status" button should be enabled

  @complaint-dashboard @export-functionality
  Scenario: 11) Verify Export button displays success popup
    Then the complaint dashboard should be displayed
    When I click the Export button
    Then a popup should be displayed with the message "Export Grievance Started Successfully"
