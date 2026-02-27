@ReservationCreate @Regression
Feature: Reservation Create Functionality
  As a CCERTS user
  I want to create reservations with various configurations
  So that I can manage member transportation requests effectively

  Background:
    Given the user navigates to the CCERTS login page
    And the user logs in with valid credentials
    And the user creates a new member for reservation testing
    And the user navigates to the reservation create screen

  @smoke @critical @ReservationCreate
  Scenario: 1) Verify user can create the reservation with single leg using will call option (For Current Date)
    Then the reservation create screen should be displayed
    When I enter the member id for reservation
    And I select current date for reservation
    And I fill additional reservation details
    And I configure single leg with will call option
    And I save the reservation
    Then the reservation should be created successfully
    And I should see the reservation confirmation

  @functional @regression @ReservationCreate
  Scenario: 2) Verify user can create the reservation with return leg using appointment time (For Future Date)
    Then the reservation create screen should be displayed
    When I enter the member id for reservation
    And I select future date for reservation
    And I fill additional reservation details
    And I configure leg with appointment time
    And I click on tick button
    And I click on return trip
    And I click on Will Call option for return leg
    And I save the reservation
    Then the reservation should be created successfully
    And I should see the reservation confirmation

  @functional @regression @ReservationCreate
  Scenario: 3) Verify user is redirected to create standing order screen using create standing order
    Then the reservation create screen should be displayed
    When I enter the member id for reservation
    And I select current date for reservation
    And I fill additional reservation details
    And I configure single leg with will call option
    And I save the reservation
    Then the reservation should be created successfully
    And I should see the reservation confirmation
    When I click on Create Standing Order button
    Then I should be redirected to Create Standing Order screen

  @functional @regression @ReservationCreate 
  Scenario: 4) Verify user is redirected to create reservation screen using copy reservation
    Then the reservation create screen should be displayed
    When I enter the member id for reservation
    And I select current date for reservation
    And I fill additional reservation details
    And I configure single leg with will call option
    And I save the reservation
    Then the reservation should be created successfully
    And I should see the reservation confirmation
    When I click on Copy Reservation button
    Then I should be redirected to Create Reservation screen

  @functional @regression @ReservationCreate
  Scenario: 5) Verify the client format note for the reservation
    Then the reservation create screen should be displayed
    When I enter the member id for reservation
    And I select current date for reservation
    And I fill additional reservation details
    And I configure single leg with will call option
    And I save the reservation
    Then the reservation should be created successfully
    And I should see the reservation confirmation
    When I click on Client Format Note button
    Then Modal Pop up should be displayed with the details of the reservation

  @performance @ReservationCreate @returnLeg
  Scenario: 6) Performance test - Verify response time for reservation creation with return leg approach
    Then the reservation create screen should be displayed
    When I start measuring performance for reservation creation
    And I enter the member id for reservation
    And I select future date for reservation
    And I fill additional reservation details
    And I configure leg with appointment time
    And I click on tick button
    And I click on return trip
    And I click on Will Call option for return leg
    And I save the reservation
    Then the reservation should be created successfully
    And I should see the reservation confirmation
    And I should measure and validate the performance metrics for reservation creation