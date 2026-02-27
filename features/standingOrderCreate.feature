@StandingOrderCreate @Regression
Feature: Standing Order Create Functionality
  As a CCERTS user
  I want to create standing orders with various configurations
  So that I can manage recurring member transportation requests effectively

  Background:
    Given the user navigates to the CCERTS login page
    And the user logs in with valid credentials
    And the user creates a new member for standing order testing
    And the user navigates to the standing order create screen

  @smoke @critical @StandingOrderCreate
  Scenario: 1) Verify user can create the standing order with single leg using will call option (From Current Date To Current Date + 10 days)
    Then the standing order create screen should be displayed
    When I enter the member id for standing order
    And I select current date as start date for standing order
    And I select current date plus 10 days as end date for standing order
    And I fill additional standing order details
    And I configure single leg with will call option for standing order
    And I save the standing order
    Then the standing order should be created successfully
    And I should see the standing order confirmation

  @functional @regression @StandingOrderCreate 
  Scenario: 2) Verify user can create the standing order with return leg using appointment time option (From Current Date To Current Date + 10 days)
    Then the standing order create screen should be displayed
    When I enter the member id for standing order
    And I select current date as start date for standing order
    And I select current date plus 10 days as end date for standing order
    And I fill additional standing order details
    And I configure leg with appointment time for standing order
    And I click on tick button for standing order
    And I click on return trip for standing order
    And I click on Will Call option for return leg for standing order
    And I save the standing order
    Then the standing order should be created successfully
    And I should see the standing order confirmation

  @functional @regression @StandingOrderCreate @TestSecondSO
  Scenario: 3) Verify the list of active standing order after standing order creation
    Then the standing order create screen should be displayed
    When I enter the member id for standing order
    And I select current date as start date for standing order
    And I select current date plus 10 days as end date for standing order
    And I fill additional standing order details
    And I configure single leg with will call option for standing order
    And I save the standing order
    Then the standing order should be created successfully
    And I should see the standing order confirmation
    When I navigate to active standing orders list
    Then I should see the newly created standing order in the list

  @performance @StandingOrderCreate @returnLeg
  Scenario: 4) Performance test - Verify response time for standing order creation with return leg approach
    Then the standing order create screen should be displayed
    When I start measuring performance for standing order creation
    And I enter the member id for standing order
    And I select current date as start date for standing order
    And I select current date plus 10 days as end date for standing order
    And I fill additional standing order details
    And I configure leg with appointment time for standing order
    And I click on tick button for standing order
    And I click on return trip for standing order
    And I click on Will Call option for return leg for standing order
    And I save the standing order
    Then the standing order should be created successfully
    And I should see the standing order confirmation
    And I should measure and validate the performance metrics for standing order creation