Feature: Login Functionality for CCERTS Application

  As a user of the CCERTS system
  I want to be able to login with my credentials
  So that I can access the application dashboard

  Background:
    Given the user navigates to the CCERTS login page

  @Smoke @Login @Critical @TestAK
  Scenario Outline: 1) Verify user can login with valid credentials
    When the user enters username "<username>" and password "<password>"
    And clicks on the Login button
    Then the user should be redirected to the dashboard page

    Examples:
      | username        | password           |
      | amistry         | Password@123456    |
      | arun.r          | Ctc@1234567890     |

  @Regression @Login @Negative
  Scenario Outline: 2) Verify login fails with invalid credentials
    When the user enters username "<username>" and password "<password>"
    And clicks on the Login button
    Then an error message "<errorMessage>" should be displayed
    And the user should remain on the login page

    Examples:
      | username        | password           | errorMessage                                               |
      | invalidUser     | WrongPassword123!  | That was an incorrect username or password. Please try again. |

  @Regression @Login @Negative
  Scenario Outline: 3) Verify login fails when fields are empty
    When the user enters username "<username>" and password "<password>"
    And clicks on the Login button
    Then the user should remain on the login page

    Examples:
      | username | password           |
      |          |                    |
      | amistry  |                    |
      |          | Password@123456    |

  @Security @Login @Critical
  Scenario Outline: 4) Verify login fails with SQL Injection attempt
    When the user attempts SQL injection with username "<username>" and password "<password>"
    Then the user should remain on the login page
    And the system should handle the security attempt gracefully

    Examples:
      | username        | password        |
      | ' OR '1'='1     | ' OR '1'='1     |
      | admin'; DROP TABLE users; -- | password |

  @Security @Login @XSS
  Scenario Outline: 5) Verify login fails with XSS attempt
    When the user attempts XSS attack with username "<username>" and password "<password>"
    Then the user should remain on the login page
    And no malicious code should be executed

    Examples:
      | username                        | password           |
      | <script>alert(1)</script>       | Password@123456    |
      | <img src=x onerror=alert(1)>    | Password@123456    |

  @UI @Login @Smoke
  Scenario: 6) Verify login page elements are displayed correctly
    Then all login form elements should be visible
    And the CCERTS logo should be displayed
    And the login form should be displayed

  @Functional @Login @RememberMe
  Scenario: 7) Verify Remember Me functionality
    When the user enters username "amistry" and password "Password@123456"
    And the user selects the Remember Me checkbox
    And clicks on the Login button
    Then the user should be redirected to the dashboard page

  @Performance @Login
  Scenario: 8) Verify login page loads within acceptable time
    Then the login page should load within 5 seconds