Feature: OrangeHRM login
  As an OrangeHRM user
  I want to log in
  So that I can access the application

  Scenario Outline: Login with valid credentials
    Given the user is on the OrangeHRM login page
    When the user logs in with username "<username>" and password "<password>"
    Then the Dashboard heading should be displayed
    Then See the text

    Examples:
      | username | password |
      | Admin    | admin123 |


  Scenario Outline: Login with invalid credentials
    Given the user is on the OrangeHRM login page
    When the user logs in with username "<username>" and password "<password>"
    Then the invalid credentials message should be displayed

    Examples:
      | username | password |
      | Admin    | admin12  |
