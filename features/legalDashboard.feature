Feature: Legal Dashboard
  As a CCERTS user
  I want to view and search legal cases on the dashboard
  So that I can manage and track legal records effectively

  Background:
    Given the user navigates to the CCERTS login page
    And the user logs in with valid credentials
    And the user navigates to the Legal Dashboard

  @legal-dashboard @dashboard-view
  Scenario: 1) Verify Legal Dashboard is displayed with all columns
    Then the legal dashboard should be displayed
    And the following columns should be visible in the legal table:
      | Legal ID            |
      | Member ID           |
      | Member Name         |
      | Date Received       |
      | Client              |
      | Case Type           |
      | Date of Incident    |
      | Claim Number        |
      | Provider            |
      | Status              |

  @legal-dashboard @search-functionality
  Scenario: 2) Verify legal search with dropdown and input field
    Then the legal dashboard should be displayed
    When I select "Member Id" from the legal search dropdown
    And I enter "905556270" in the legal search input field
    Then the legal table should display filtered results

  @legal-dashboard @search-options
  Scenario: 3) Verify legal search dropdown options are available
    Then the legal dashboard should be displayed
    When I click on the legal search dropdown
    Then the following legal search options should be available:
      | All                 |
      | Member Id           |
      | Member Name         |
      | Claim Number        |
      | Provider            |

  @legal-dashboard @table-data
  Scenario: 4) Verify legal records are displayed in the table
    Then the legal dashboard should be displayed
    And the legal table should contain at least 1 record
    And each legal record should display required information

  @legal-dashboard @pagination
  Scenario: 5) Verify pagination is displayed
    Then the legal dashboard should be displayed
    And the legal table pagination should be visible

  @legal-dashboard @record-count
  Scenario: 6) Verify record count is displayed
    Then the legal dashboard should be displayed
    And the legal table should show total record count
