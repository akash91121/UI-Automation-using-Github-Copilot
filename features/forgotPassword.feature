Feature: Forgot Password Functionality for CCERTS Application

  As a user who has forgotten their password
  I want to be able to reset my password
  So that I can regain access to my account

  Background:
    Given the user navigates to the CCERTS login page

  @Functional @ForgotPassword @Smoke
  Scenario: 1) Verify user can navigate to forgot password page
    When the user clicks on the Forgot Password link
    Then the forgot password form should be displayed

  @Functional @ForgotPassword @Positive
  Scenario Outline: 2) Verify password reset request with valid email
    When the user clicks on the Forgot Password link
    And enters email "<email>" for password reset
    Then an error message for forgot password "<message>" should be displayed

    Examples:
      | email                    | message                                                                                      |
      | amistry@callthecar.com   | An e-mail has been sent to your inbox. Please click the link inside to reset your password.  |
      | arun.r@callthecar.com    | An e-mail has been sent to your inbox. Please click the link inside to reset your password.  |

  
  @Functional @ForgotPassword @Negative
  Scenario Outline: 3) Verify password reset with invalid email
    When the user clicks on the Forgot Password link  
    And enters email "<email>" for password reset
    Then the system should handle the security attempt gracefully

    Examples:
      | email           |
      |                 |
      | invalid-email   |
      | test@           |

  @Security @ForgotPassword
  Scenario Outline: 4) Verify forgot password handles security attempts
    When the user clicks on the Forgot Password link
    And enters email "<email>" for password reset  
    Then the system should handle the security attempt gracefully

    Examples:
      | email                             |
      | <script>alert(1)</script>         |
      | ' OR '1'='1                       |