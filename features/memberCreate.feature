Feature: Member Creation - Systematic Mandatory Field Population with Address Validation
  As a CCERTS system administrator
  I want to create new members using systematic step-by-step field population with proper address validation
  So that I can ensure all mandatory fields are filled, addresses are validated, and Physical Address is auto-populated

  Background:
    Given the user navigates to the CCERTS login page
    And the user logs in with valid credentials
    And the user navigates to the member create screen

  @Functional @MemberCreate @AgeValidation @Positive @Systematic
  Scenario: 1) Verify systematic member creation for adult above 18 years with all mandatory fields
    Given the user is on the member create form
    When the user systematically populates all mandatory fields for an adult above 18 years
      | Step | Field Category              | Description                                               |
      | 1    | Member ID                   | Auto-generated alphanumeric Member ID (e.g. PDF8213)     |
      | 2    | Basic Information           | First Name, Middle Name, Last Name, Preferred First Name |
      | 3    | Status Checkbox             | Active Status checkbox verification and selection         |
      | 4    | Client Dropdown             | Expand dropdown & select zTest Health Plan from list     |
      | 5    | Gender                      | Expand dropdown & select Male for Gender field           |
      | 6    | Date of Birth               | Valid date in MM/DD/YYYY format for exactly 18 years    |
      | 7    | Mailing Address             | Complete address with geocoding support                  |
      | 8    | Address Validation          | Expand State dropdown, select California (CA), add Zip Code, then Validate |
      | 9    | Same as Mailing Address     | Checkbox ONLY works AFTER successful validation          |
      | 10   | Primary Contact             | Phone number in required format                           |
      | 11   | Parent/Guardian Email       | Not required for adults above 18 years                   |
    And the user submits the member creation form
    Then the member should be created successfully

  @Functional @MemberCreate @AgeValidation @Positive @Systematic
  Scenario: 2) Verify systematic member creation for minor below 18 years with all mandatory fields
    Given the user is on the member create form
    When the user systematically populates all mandatory fields for a minor below 18 years
      | Step | Field Category              | Description                                               |
      | 1    | Member ID                   | Auto-generated alphanumeric Member ID (e.g. PDF8213)     |
      | 2    | Basic Information           | First Name, Middle Name, Last Name, Preferred First Name |
      | 3    | Status Checkbox             | Active Status checkbox verification and selection         |
      | 4    | Client Dropdown             | Expand dropdown & select zTest Health Plan from list     |
      | 5    | Gender                      | Expand dropdown & select Male for Gender field           |
      | 6    | Date of Birth               | Valid date showing age below 18 years                    |
      | 7    | Mailing Address             | Complete address with geocoding support                   |
      | 8    | Address Validation          | Expand State dropdown, select California (CA), add Zip Code, then Validate |
      | 9    | Same as Mailing Address     | Checkbox ONLY works AFTER successful validation          |
      | 10   | Primary Contact             | Phone number in required format                           |
      | 11   | Parent/Guardian Email       | REQUIRED email field for minors below 18                 |
    And the user submits the member creation form
    Then the member should be created successfully

  @Functional @MemberCreate @AgeValidation @EdgeCase @Systematic
  Scenario: 3) Verify systematic member creation for member exactly 18 years old with all mandatory fields
    Given the user is on the member create form
    When the user systematically populates all mandatory fields for a member exactly 18 years old
      | Step | Field Category              | Description                                               |
      | 1    | Member ID                   | Auto-generated alphanumeric Member ID (e.g. PDF8213)     |
      | 2    | Basic Information           | First Name, Middle Name, Last Name, Preferred First Name |
      | 3    | Status Checkbox             | Active Status checkbox verification and selection         |
      | 4    | Client Dropdown             | Expand dropdown & select zTest Health Plan from list     |
      | 5    | Gender                      | Expand dropdown & select Male for Gender field           |
      | 6    | Date of Birth               | Today's date minus exactly 18 years (edge case)          |
      | 7    | Mailing Address             | Complete address with geocoding support                   |
      | 8    | Address Validation          | Expand State dropdown, select California (CA), add Zip Code, then Validate |
      | 9    | Same as Mailing Address     | Checkbox ONLY works AFTER successful validation          |
      | 10   | Primary Contact             | Phone number in required format                           |
      | 11   | Parent/Guardian Email       | Not required for exactly 18 years old                    |
    And the user submits the member creation form
    Then the member should be created successfully

  @Functional @MemberCreate @Validation @Negative
  Scenario: 4) Verify spaces are not allowed for member Id field
    Given the user is on the member create form
    When the user enters member ID with spaces
      | Field        | Value                    |
      | Member ID    | ABC 123                  |
      | First Name   | John                     |
      | Last Name    | Smith                    |
      | Date of Birth| 01/01/1990              |
    And the user submits the member creation form
    Then the system should display member ID validation error

  @Functional @MemberCreate @Validation @Negative
  Scenario: 5) Verify numerical and special character are not allowed for member First Name, Middle Name and Last Name
    Given the user is on the member create form
    When the user enters names with numerical and special characters
      | Field        | Value                    |
      | First Name   | John123!                 |
      | Middle Name  | Middle@#                 |
      | Last Name    | Smith456                 |
    Then the system should display name validation errors

  @Functional @MemberCreate @UniqueID @Validation @Negative
  Scenario: 6) Verify system prevents duplicate member creation and displays unique member ID validation
    Given the user is on the member create form
    When the user creates a member and then attempts to create a duplicate with identical details
    Then the system should prevent duplicate creation and display unique member ID validation error