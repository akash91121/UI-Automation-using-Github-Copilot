Feature: Member Search Functionality for CCERTS Application

  As a logged-in user of the CCERTS system
  I want to search for members in the system
  So that I can find and view member information quickly

  Background:
    Given the user navigates to the CCERTS login page
    And the user logs in with valid credentials
    And the user navigates to the member search screen

  @Smoke @MemberSearch @Critical
  Scenario: 1) Verify member search screen is accessible after login
    Then the member search screen should be displayed
    And all member search elements should be visible
    And the search functionality should be available

  @E2E @MemberSearch @Navigation @Critical
  Scenario: 2) Verify complete member search workflow with navigation to details
    Then the member search screen should be loaded successfully
    When the user enters "first name" as "Michael"
    And the user clicks on the search button
    Then search results should be displayed with member information
    And the results should contain at least one member with first name "Michael"
    When the user clicks on the view icon for the first member result
    Then the member details screen should be displayed
    And the member details should show information for the selected member

  @Functional @MemberSearch @Positive
  Scenario Outline: 3) Verify member search with valid criteria
    When the user enters "<fieldType>" as "<searchValue>"
    And clicks on the search button
    Then search results should be displayed
    And the results should contain relevant member information
    
    Examples:
      | fieldType          | searchValue        |
      | first name         | Michael            |
      | last name          | Johnson            |
      | member id          | MEM001             |
      | phone number       | 123-456-7890       |
      | date of birth      | 01/15/1990         |
      | first name         | Sarah              |
      | last name          | Williams           |
      | member id          | 67890              |
      | phone number       | (555) 123-4567     |
      | address            | 123 Main Street    |
      | address            | Downtown           |

  @Functional @MemberSearch @MultipleFields
  Scenario: 4) Verify member search with multiple fields
    When the user enters "first name" as "John"
    And the user enters "last name" as "Smith"
    And clicks on the search button
    Then search results should be displayed
    And the results should contain members matching both criteria

  @Functional @MemberSearch @DateSearch
  Scenario Outline: 5) Verify member search by date of birth
    When the user enters date of birth as "<dateOfBirth>"
    And clicks on the search button
    Then search results should be displayed
    And the results should contain members with matching birth date
    
    Examples:
      | dateOfBirth |
      | 01/15/1990  |
      | 12/31/1985  |
      | 06/01/1995  |

  @Functional @MemberSearch @AddressSearch
  Scenario: 6) Verify member search by address
    When the user enters "address" as "123 Main St"
    And clicks on the search button
    Then search results should be displayed
    And the results should contain members with matching address

  @Functional @MemberSearch @Pagination
  Scenario: 7) Verify search results pagination
    When the user performs a broad search that returns multiple results
    Then pagination controls should be visible
    And the user can navigate between result pages
    And page numbers should be displayed correctly

  @Functional @MemberSearch @Sorting
  Scenario Outline: 8) Verify search results sorting functionality
    When the user performs a member search
    And clicks on the "<columnName>" column header to sort
    Then the results should be sorted by "<columnName>" in ascending order
    And clicking again should sort in descending order
    
    Examples:
      | columnName  |
      | Name        |
      | Member ID   |
      | Email       |
      | Status      |

  @Regression @MemberSearch @Validation
  Scenario Outline: 9) Verify member search input validation
    When the user enters "<invalidInput>" in the search field
    And clicks on the search button
    Then an appropriate validation message should be displayed
    
    Examples:
      | invalidInput | 
      |              |
      | a            |
      | @@@@         |

  @Regression @MemberSearch @DateValidation
  Scenario Outline: 10) Verify date of birth format validation
    When the user attempts to enter invalid date of birth "<invalidDate>"
    Then an appropriate date format validation message should be displayed
    
    Examples:
      | invalidDate |
      | 1/1/1990    |
      | 01-01-1990  |
      | 1990/01/01  |
      | 13/01/1990  |
      | 01/32/1990  |

  @UI @MemberSearch @Elements
  Scenario: 11) Verify all member search UI elements are present
    Then the search input field should be visible
    And the search button should be visible and enabled
    And the filter dropdown should be available
    And the clear search button should be visible
    And the results table headers should be displayed

  @Functional @MemberSearch @Reset
  Scenario: 12) Verify Reset button functionality on member search screen
    When the user enters "first name" as "Michael"
    And the user enters "last name" as "Johnson"
    And the user enters "phone number" as "123-456-7890"
    Then all search fields should contain the entered values
    When the user clicks the Reset button
    Then all search fields should be cleared
    And the search results should be reset
    And the form should return to its initial state

  @E2E @MemberSearch @MemberDetails @Functional
  Scenario: 13) Search for Michael and navigate to member details
    When the user searches for member with first name "Michael"
    And the search results are displayed
    Then the user should see members with first name "Michael" in the results
    When the user clicks on the view icon for the first member result
    Then the member details screen should be displayed
    And the member details should show information for the selected member

  @Integration @MemberSearch @UserJourney
  Scenario: 14) Complete user journey from login to member details
    When enters search criteria for first name "Michael"
    And executes the member search
    Then multiple member results should be returned
    And each result should have action buttons including view details
    When the user clicks on the view icon for the first member result
    Then the member details screen should be displayed
    And the member details should show information for the selected member

  @Performance @MemberSearch
  Scenario: 15) Verify member search performance
    When the user performs a member search
    Then the search results should load within 3 seconds
    And the page should remain responsive during search

  @Security @MemberSearch @XSS
  Scenario Outline: 16) Verify member search handles malicious input safely
    When the user enters malicious input "<maliciousInput>" in the search field
    And clicks on the search button
    Then the system should handle the input safely
    And no malicious code should be executed
    
    Examples:
      | maliciousInput                    |
      | <script>alert('xss')</script>     |
      | <img src=x onerror=alert(1)>      |

  @Security @MemberSearch @SQLInjection
  Scenario Outline: 17) Verify member search prevents SQL injection
    When the user enters SQL injection payload "<sqlPayload>" in the search field
    And clicks on the search button
    Then the system should handle the SQL injection attempt safely
    And appropriate search results or error should be displayed
    
    Examples:
      | sqlPayload                        |
      | '; DROP TABLE members; --         |
      | ' OR '1'='1                       |
      | 1' UNION SELECT * FROM users --   |

  @Accessibility @MemberSearch
  Scenario: 18) Verify member search screen accessibility
    Then the search form should be keyboard navigable
    And all interactive elements should have proper ARIA labels
    And the search results should be announced to screen readers
    And the page should meet WCAG accessibility standards