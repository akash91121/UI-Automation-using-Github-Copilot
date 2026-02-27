@reservationSearch
Feature: Reservation Search Functionality
  As a CCERTS application user
  I want to search for reservations using various criteria
  So that I can find and manage reservation information efficiently

  Background:
    Given the user navigates to the CCERTS login page
    And the user logs in with valid credentials
    And the user navigates to the reservation search screen

  @smoke @regression
  Scenario: 1) Verify user can search the reservation with Date Of Service
    When the user enters current date as date of service
    And the user clicks on the reservation search button
    Then the search results should be displayed
    And the results should contain reservations for the current date

  @smoke @regression
  Scenario: 2) Verify user can search the reservation with Reservation Id
    When the user enters reservation id "RES123456"
    And the user clicks on the reservation search button
    Then the search results should be displayed
    And the results should contain the specified reservation

  @smoke @regression
  Scenario: 3) Verify user can search the reservation with Member Id
    When the user enters member id "MEM789"
    And the user clicks on the reservation search button
    Then the search results should be displayed
    And the results should contain reservations for the specified member

  @regression
  Scenario: 4) Verify user can search the reservation with Member Date Of Birth
    When the user enters member date of birth "01/01/1990"
    And the user clicks on the reservation search button
    Then the search results should be displayed
    And the results should contain reservations for members with the specified birth date

  @regression
  Scenario: 5) Verify user can search the reservation with Member First Name
    When the user enters member first name "John"
    And the user clicks on the reservation search button
    Then the search results should be displayed
    And the results should contain reservations for members with the specified first name

  @regression
  Scenario: 6) Verify user can search the reservation with Member Last Name
    When the user enters member last name "Smith"
    And the user clicks on the reservation search button
    Then the search results should be displayed
    And the results should contain reservations for members with the specified last name

  @regression
  Scenario: 7) Verify user can search the reservation with Member Phone Number
    When the user enters member phone number "555-123-4567"
    And the user clicks on the reservation search button
    Then the search results should be displayed
    And the results should contain reservations for members with the specified phone number

  @regression @advance
  Scenario: 8) Verify user can search the reservation with Broker
    Given the user clicks on Show Advance Search link
    When the user enters broker "Call The Car"
    And the user clicks on the reservation search button
    Then the search results should be displayed
    And the results should contain reservations for the specified broker

  @regression @advance
  Scenario: 9) Verify user can search the reservation with Subcontractor
    Given the user clicks on Show Advance Search link
    When the user enters subcontractor "Lyft"
    And the user clicks on the reservation search button
    Then the search results should be displayed
    And the results should contain reservations for the specified subcontractor

  @ui @regression
  Scenario: 10) Verify Broker and Subcontractor fields are displayed when user clicks on Show Advance Search link
    When the user clicks on Show Advance Search link
    Then the broker field should be visible
    And the subcontractor field should be visible
    And the advance search section should be expanded

  @functional @regression
  Scenario: 11) Verify user can expand the listed reservation to view the trip legs
    When the user enters current date as date of service
    And the user clicks on the reservation search button
    Then the search results should be displayed
    When the user clicks on expand button for the first reservation
    Then the trip legs should be displayed for that reservation
    And the trip details should include pickup and dropoff information

  @navigation @regression
  Scenario: 12) Verify user can navigate to Reservation Details screen
    When the user enters current date as date of service
    And the user clicks on the reservation search button
    Then the search results should be displayed
    When the user clicks on the reservation details link for the first result
    Then the user should be navigated to the reservation details screen
    And the reservation details page should be displayed with complete information

  @validation @regression
  Scenario: 13) Verify reservation search input validation
    When the user enters invalid date format "invalid-date" in date of service field
    And the user clicks on the reservation search button
    Then no search results should be displayed
    And the search results container should remain empty

  @ui @regression
  Scenario: 14) Verify reservation search page elements are present
    Then the date of service field should be visible
    And the reservation id field should be visible
    And the member id field should be visible
    And the member date of birth field should be visible
    And the member first name field should be visible
    And the member last name field should be visible
    And the member phone number field should be visible
    And the search button should be visible
    And the reset button should be visible
    And the Show Advance Search link should be visible

  @functional @regression
  Scenario: 15) Verify Reset button functionality on reservation search screen
    Given the user has entered search criteria in multiple fields
    When the user clicks on the reservation reset button
    Then all reservation search fields should be cleared
    And the search results should be cleared
    And the advance search section should be collapsed if it was expanded

  @Security @ReservationSearch @XSS @Critical
  Scenario Outline: 16) Verify reservation search handles XSS attacks safely
    When the user enters malicious XSS payload "<xssPayload>" in the "<fieldName>" field
    And the user clicks on the reservation search button
    Then the system should handle the XSS payload safely
    And no malicious script should be executed
    And the search results should display safely without code execution

    Examples:
      | fieldName              | xssPayload                           |
      | reservation id         | <script>alert('xss')</script>       |
      | member id              | <img src=x onerror=alert(1)>        |
      | member first name      | <svg onload=alert('xss')>           |
      | member last name       | javascript:alert('xss')             |
      | member phone number    | <iframe src=javascript:alert(1)>    |
      | subcontractor          | <marquee onstart=alert('xss')>      |

  @Security @ReservationSearch @SQLInjection @Critical
  Scenario Outline: 17) Verify reservation search prevents SQL injection attacks
    When the user enters SQL injection payload "<sqlPayload>" in the "<fieldName>" field
    And the user clicks on the reservation search button
    Then the reservation search system should handle the SQL injection attempt safely
    And no database errors should be displayed
    And the system should return appropriate search results or empty results

    Examples:
      | fieldName              | sqlPayload                              |
      | reservation id         | '; DROP TABLE reservations; --         |
      | member id              | ' OR '1'='1                            |
      | member first name      | 1' UNION SELECT * FROM users --       |
      | member last name       | admin'--                               |
      | member phone number    | ' OR 1=1 /*                           |
      | subcontractor          | ' UNION SELECT password FROM users --  |