Feature: OrangeHRM login
  As an OrangeHRM user
  I want to log in
  So that I can access the application

  Scenario: Login with valid credentials
    Given the user is on the OrangeHRM login page
    When the user logs in with valid credentials
    Then the Dashboard heading should be displayed

  Scenario: Login with invalid credentials
    Given the user is on the OrangeHRM login page
    When the user logs in with invalid credentials
    Then the invalid credentials message should be displayed
