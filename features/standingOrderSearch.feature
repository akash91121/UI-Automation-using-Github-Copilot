@StandingOrderSearch @Regression
Feature: Standing Order Search Functionality
  As a CCERTS user
  I want to search for standing orders using various criteria
  So that I can effectively locate and manage standing order records

  Background:
    Given the user navigates to the CCERTS login page
    And the user logs in with valid credentials
    And the user navigates to the standing order search screen

  @smoke @critical @StandingOrderSearch
  Scenario: 1) Verify all search fields are available on the Standing Order search screen
    Then the standing order search screen should be displayed
    And I should see the Member ID search field
    And I should see the Member First Name search field  
    And I should see the Member Last Name search field
    And I should see the Date Of Birth search field
    And I should see the Facility Name search field
    And I should see the Date Of Service Start Date search field
    And I should see the Date Of Service End Date search field
    And I should see the Subcontractor search field
    And I should see the Broker dropdown field
    And I should see the Client Name dropdown field
    And I should see the Active checkbox field
    And I should see the Drop-Off Address Line 1 search field

  @functional @regression @StandingOrderSearch
  Scenario: 2) Verify standing order search by Member ID
    Then the standing order search screen should be displayed
    When I enter Member ID for standing order search
    And I click search button for standing order
    Then I should see the standing order search results

  @functional @regression @StandingOrderSearch  
  Scenario: 3) Verify standing order search by Member First Name
    Then the standing order search screen should be displayed
    When I enter Member First Name "TestStanding" for standing order search
    And I click search button for standing order
    Then I should see the standing order search results

  @functional @regression @StandingOrderSearch
  Scenario: 4) Verify standing order search by Member Last Name
    Then the standing order search screen should be displayed
    When I enter Member Last Name "Order" for standing order search
    And I click search button for standing order
    Then I should see the standing order search results

  @functional @regression @StandingOrderSearch
  Scenario: 5) Verify standing order search by Date Of Birth
    Then the standing order search screen should be displayed
    When I enter Date Of Birth "01/01/1990" for standing order search
    And I click search button for standing order
    Then I should see the standing order search results

  @functional @regression @StandingOrderSearch
  Scenario: 6) Verify standing order search by Facility Name
    Then the standing order search screen should be displayed
    When I enter and select Facility Name "Advanced Dialysis Center" for standing order search
    And I click search button for standing order
    Then I should see the standing order search results

  @functional @regression @StandingOrderSearch
  Scenario: 7) Verify standing order search by Date Of Service range
    Then the standing order search screen should be displayed
    When I enter Date Of Service Start Date for standing order search
    And I enter Date Of Service End Date for standing order search
    And I click search button for standing order
    Then I should see the standing order search results

  @functional @regression @StandingOrderSearch
  Scenario: 8) Verify standing order search by Subcontractor
    Then the standing order search screen should be displayed
    When I enter and select Subcontractor "00 - Pre-Assigned Sub" for standing order search
    And I click search button for standing order
    Then I should see the standing order search results

  @functional @regression @StandingOrderSearch
  Scenario: 9) Verify standing order search by Broker
    Then the standing order search screen should be displayed
    When I select Broker "Call The Car" for standing order search
    And I click search button for standing order
    Then I should see the standing order search results

  @functional @regression @StandingOrderSearch
  Scenario: 10) Verify standing order search by Client Name
    Then the standing order search screen should be displayed
    When I select Client Name "zTest Health Plan" for standing order search
    And I click search button for standing order
    Then I should see the standing order search results

  @functional @regression @StandingOrderSearch
  Scenario: 11) Verify standing order search with Active checkbox unchecked
    Then the standing order search screen should be displayed
    When I uncheck the Active checkbox for standing order search
    And I click search button for standing order
    Then I should see the standing order search results

  @functional @regression @StandingOrderSearch
  Scenario: 12) Verify standing order search by Drop-Off Address
    Then the standing order search screen should be displayed
    When I enter Drop-Off Address "2510 E Washington Blvd" for standing order search
    And I click search button for standing order
    Then I should see the standing order search results

  @functional @regression @StandingOrderSearch
  Scenario: 13) Verify standing order search with multiple criteria
    Then the standing order search screen should be displayed
    When I enter Member First Name "TestStanding" for standing order search
    And I enter Member Last Name "Order" for standing order search
    And I select Client Name "zTest Health Plan" for standing order search
    And I click search button for standing order
    Then I should see the standing order search results