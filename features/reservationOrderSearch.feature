@ReservationOrderSearch @Regression
Feature: Reservation Order Search Functionality

  As a user of the CCERTS application
  I want to search for reservation orders using various criteria
  So that I can efficiently find and manage reservation orders

  Background:
    Given the user navigates to the CCERTS login page
    And the user logs in with valid credentials
    And the user navigates to the reservation order search screen

  @UI @ReservationOrderSearch @Critical
  Scenario: 1) Verify reservation order search screen is displayed
    Then the reservation order search screen should be displayed
    And all reservation order search elements should be visible
    And the reservation order search functionality should be available

  @UI @ReservationOrderSearch @Critical
  Scenario: 2) Verify all UI elements are available on reservation order search screen
    Then the order received start date field should be visible
    And the order received end date field should be visible
    And the reservation order date of service field should be visible
    And the reservation order trip source dropdown should be visible
    And the reservation order member id field should be visible
    And the reservation order reservation id field should be visible
    And the reservation order member first name field should be visible
    And the reservation order member last name field should be visible
    And the reservation order status dropdown should be visible
    And the reservation order search button should be visible
    And the reservation order reset button should be visible

  @Smoke @ReservationOrderSearch @Critical
  Scenario: 3) Verify user can search the reservation with Order Received Start Date
    When the user enters the current date in the order received start date field
    And the user clicks on the reservation order search button
    Then the reservation order search results should be displayed
    And the results should contain reservations for the specified order received start date

  @Smoke @ReservationOrderSearch @Critical
  Scenario: 4) Verify user can search the reservation with Order Received End Date
    When the user enters the current date in the order received end date field
    And the user clicks on the reservation order search button
    Then the reservation order search results should be displayed
    And the results should contain reservations for the specified order received end date

  @Smoke @ReservationOrderSearch @Critical
  Scenario: 5) Verify user can search the reservation with Date Of Service
    When the user enters the current date in the date of service field
    And the user clicks on the reservation order search button
    Then the reservation order search results should be displayed
    And the results should contain reservations for the specified service date

  @Smoke @ReservationOrderSearch @Critical
  Scenario: 6) Verify user can search the reservation with Select Trip Source
    When the user clicks on the trip source dropdown
    And the user selects "CTC-GO" from the trip source dropdown
    And the user clicks on the reservation order search button
    Then the reservation order search results should be displayed
    And the results should contain reservations for the selected trip source

  @Smoke @ReservationOrderSearch @Critical
  Scenario: 7) Verify user can search the reservation with Member Id
    When the user enters member id "12345" in the member id field
    And the user clicks on the reservation order search button
    Then the reservation order search results should be displayed
    And the reservation order results should contain reservations for the specified member

  @Smoke @ReservationOrderSearch @Critical
  Scenario: 8) Verify user can search the reservation with Reservation Id
    When the user enters reservation id "RES001" in the reservation id field
    And the user clicks on the reservation order search button
    Then the reservation order search results should be displayed
    And the reservation order results should contain the specified reservation

  @Smoke @ReservationOrderSearch @Critical
  Scenario: 9) Verify user can search the reservation with Member First Name
    When the user enters member first name "John" in the member first name field
    And the user clicks on the reservation order search button
    Then the reservation order search results should be displayed
    And the reservation order results should contain reservations for members with the specified first name

  @Smoke @ReservationOrderSearch @Critical
  Scenario: 10) Verify user can search the reservation with Member Last Name
    When the user enters member last name "Doe" in the member last name field
    And the user clicks on the reservation order search button
    Then the reservation order search results should be displayed
    And the reservation order results should contain reservations for members with the specified last name

  @Smoke @ReservationOrderSearch @Critical
  Scenario: 11) Verify user can search the reservation with Status
    When the user clicks on the status dropdown
    And the user selects "Cancelled" from the status dropdown
    And the user clicks on the reservation order search button
    Then the reservation order search results should be displayed
    And the results should contain reservations with the selected status

  @ReservationOrderSearch @Critical
  Scenario: 12) Verify user can expand the reservation to view the trip legs
    Given the user performs a reservation order search that returns results
    When the user clicks on expand button for the first reservation order
    Then the trip legs should be displayed for that reservation order
    And the reservation order trip details should include pickup and dropoff information

  @ReservationOrderSearch @Critical
  Scenario: 13) Verify user can navigate to Reservation Details screen
    Given the user performs a reservation order search that returns results
    When the user clicks on the reservation order details link for the first result
    Then the user should be navigated to the reservation order details screen
    And the reservation order details page should be displayed with complete information

  @ReservationOrderSearch @Critical
  Scenario: 14) Verify the Reset button functionality on reservation Order Search screen
    Given the user has entered reservation order search criteria in multiple fields
    When the user clicks on the reservation order reset button
    Then all reservation order search fields should be cleared
    And the reservation order search results should be cleared
    And the reservation order advance search section should be collapsed if it was expanded

  @Security @ReservationOrderSearch @XSS @Critical
  Scenario Outline: 15) Verify reservation order search handles XSS attacks safely
    When the user enters malicious XSS payload "<xssPayload>" in the reservation order "<fieldName>" field
    And the user clicks on the reservation order search button
    Then the reservation order system should handle the XSS payload safely
    And no malicious script should be executed in reservation order search
    And the reservation order search results should display safely without code execution

    Examples:
      | fieldName              | xssPayload                           |
      | member id              | <script>alert('xss')</script>       |
      | reservation id         | <img src=x onerror=alert(1)>        |
      | member first name      | <svg onload=alert('xss')>           |
      | member last name       | javascript:alert('xss')             |
      | date of service        | <iframe src=javascript:alert(1)>    |
      | order received start   | <marquee onstart=alert('xss')>      |

  @Security @ReservationOrderSearch @SQLInjection @Critical
  Scenario Outline: 16) Verify reservation order search prevents SQL injection attacks
    When the user enters SQL injection payload "<sqlPayload>" in the reservation order "<fieldName>" field
    And the user clicks on the reservation order search button
    Then the reservation order search system should handle the SQL injection attempt safely
    And no database errors should be displayed in reservation order search
    And the reservation order system should return appropriate search results or empty results

    Examples:
      | fieldName              | sqlPayload                              |
      | member id              | '; DROP TABLE reservation_orders; --   |
      | reservation id         | ' OR '1'='1                            |
      | member first name      | 1' UNION SELECT * FROM users --       |
      | member last name       | admin'--                               |
      | date of service        | ' OR 1=1 /*                           |
      | order received start   | ' UNION SELECT password FROM users --  |