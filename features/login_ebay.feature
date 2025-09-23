@login_test
Feature: eBay Login

  Scenario: 01 Successful login with valid username and password
    Given the user is on the eBay Sign in page
    When the user opens the Sign in page
    When the user enters a valid username or email
    When the user submits a valid password
    Then the user sees the account home page

  Scenario: 02 Successful login with email instead of username
    Given the user is on the eBay Sign in page
    When the user opens the Sign in page
    When the user enters a valid email address
    When the user submits a valid password
    Then the user is authenticated

  Scenario: 03 Successful login with "Stay signed in" selected
    Given the user is on the eBay Sign in page
    When the user opens the Sign in page
    When the user enables "Stay signed in"
    When the user completes login with valid credentials
    Then the user remains signed in after closing the browser

  Scenario: 04 Successful login after 2-step verification via SMS
    Given the user is on the eBay Sign in page
    When the user enters valid credentials that require verification
    When the user enters a valid SMS code
    Then the user reaches the My eBay dashboard

  Scenario: 05 Successful login after 2-step verification via email code
    Given the user is on the eBay Sign in page
    When the user provides valid credentials that trigger email verification
    When the user enters a valid email code
    Then the user is signed in

  Scenario: 06 Remembered username appears on subsequent visit
    Given the user has previously signed in with "Stay signed in" enabled
    When the user opens the Sign in page again
    Then the username field is prefilled

  Scenario: 07 Password field supports show toggle
    Given the user is on the eBay Sign in page
    When the user types a password
    When the user toggles password visibility
    Then the password becomes visible as plain text

  Scenario: 08 Redirect to create account from Sign in
    Given the user is on the eBay Sign in page
    When the user selects the create account option
    Then the user sees the registration page

  Scenario: 09 Login fails with invalid username
    Given the user is on the eBay Sign in page
    When the user enters an unknown username
    When the user submits any password
    Then an error message indicates the account was not found

  Scenario: 10 Login fails with wrong password
    Given the user is on the eBay Sign in page
    When the user enters a valid username
    When the user submits an incorrect password
    Then an error message indicates the password is incorrect

  Scenario: 11 Login blocked after multiple failed attempts
    Given the user is on the eBay Sign in page
    When the user submits invalid credentials repeatedly
    Then the account is temporarily locked

  Scenario: 12 Login requires captcha after suspicious activity
    Given the user is on the eBay Sign in page
    When the system detects unusual login behavior
    Then a captcha challenge is presented

  Scenario: 13 Empty username validation
    Given the user is on the eBay Sign in page
    When the user leaves the username field empty
    When the user proceeds to the next step
    Then a validation message requests a username or email

  Scenario: 14 Empty password validation
    Given the user is on the eBay Sign in page
    When the user enters a valid username
    When the user submits without a password
    Then a validation message requests a password

  Scenario: 15 Login blocked for disabled account
    Given the user is on the eBay Sign in page
    When the user enters credentials for a suspended account
    Then a message explains the account is restricted

  Scenario: 16 Forgot password flow starts from Sign in
    Given the user is on the eBay Sign in page
    When the user selects the forgot password option
    Then the user sees the password reset flow

  Scenario: 17 Session expires during login
    Given the user is on the eBay Sign in page
    When the user delays before submitting credentials
    Then a session timeout message is displayed

  Scenario: 18 Login with third-party provider succeeds (Google)
    Given the user is on the eBay Sign in page
    When the user chooses Continue with Google
    When the user completes Google authentication
    Then the user is signed in to eBay

  Scenario: 19 Login with third-party provider fails (Google denied)
    Given the user is on the eBay Sign in page
    When the user chooses Continue with Google
    When the user denies permissions in Google
    Then a message indicates the sign in did not complete

  Scenario: 20 Login blocked when cookies are disabled
    Given the user has cookies disabled in the browser
    When the user attempts to sign in on eBay
    Then a message instructs the user to enable cookies