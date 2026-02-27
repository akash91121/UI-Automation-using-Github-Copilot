Feature: Legal Management
  As a CCERTS user
  I want to create and manage legal details for members
  So that I can track legal cases and incidents

  Background:
    Given the user navigates to the CCERTS login page
    And the user logs in with valid credentials
    And the user creates a new member for legal testing
    And the user navigates to the legal screen via member details

  @legal @create-legal
  Scenario: 1) Create a new legal case for a member
    Then the legal screen should be displayed
    When I select vendor "00 - Pre-Assigned Sub" from the dropdown
    And I enter current date for Date Received field
    And I enter current date for Date Of Incident field
    And I click Save Changes button for legal
    Then I should see legal creation success message

  @legal @form-validation
  Scenario: 2) Verify legal form validation
    Then the legal screen should be displayed
    When I click Save Changes button for legal without filling details
    Then I should see validation messages for required legal fields