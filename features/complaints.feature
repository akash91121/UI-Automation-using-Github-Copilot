@Complaints @Regression
Feature: Complaints Management
  As a CCERTS user
  I want to manage complaints for members
  So that I can track and resolve member issues effectively

  Background:
    Given the user navigates to the CCERTS login page
    And the user logs in with valid credentials
    And the user creates a new member for complaint testing
    And the user navigates to the complaints screen via member details

  @functional @regression @Complaints
  Scenario: 1) Create a new complaint for a member
    Then the complaints screen should be displayed
    When I select "Accident/Injury/Incident" from Complaint Type dropdown
    And I select multiple values from Complaint Reason dropdown:
      | Accident           |
      | Injury             |
      | Critical Incidents |
    And I enter complaint details "This complaint is created using the Automation Suite"
    And I click Save Changes button for complaint
    Then I should see complaint created success message

  @functional @regression @Complaints
  Scenario: 2) Verify complaint form validation
    Then the complaints screen should be displayed
    When I click Save Changes button for complaint without filling details
    Then I should see validation messages for required fields

  @functional @regression @Complaints
  Scenario: 3) Verify Complaint Type dropdown options
    Then the complaints screen should be displayed
    When I click on Complaint Type dropdown
    Then I should see available complaint type options
    And "Accident/Injury/Incident" option should be available

  @functional @regression @Complaints
  Scenario: 4) Verify Complaint Reason multi-select functionality
    Then the complaints screen should be displayed
    When I click on Complaint Reason dropdown
    Then I should see available complaint reason options
    When I select "Accident" from Complaint Reason dropdown
    And I select "Injury" from Complaint Reason dropdown
    And I select "Incident" from Complaint Reason dropdown
    Then I should see all three values selected in Complaint Reason field