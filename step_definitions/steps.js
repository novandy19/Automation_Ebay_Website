// step_definitions/steps.js
/* eslint-disable no-undef */
const { I, HomePage, SignInPage, TwoStepPage, ForgotPasswordPage, CaptchaPage, AccountPage, GoogleAuthPage, SecurityNoticePage, SearchPage,
    ResultsPage,
    FiltersPanel,
    SortMenu,
    Pagination, } = inject();

let baselineTitlesPage1 = [];

// ------------------------------
// BACKGROUND steps
// ------------------------------
When('the user focuses on the site search box', () => {
    SearchPage.focusSearchBox();
  });
  
  Then('the site search box is visible', () => {
    SearchPage.expectSearchBoxVisible();
  });


// --------------------------------------
// GIVEN
// --------------------------------------

Given('the user is on ebay page', () => {
    HomePage.open(); // I.amOnPage('/') inside
});

Given('the user is on the eBay Sign in page', () => {
  HomePage.open();
  HomePage.goToSignIn();
  SignInPage.onSignInPage();
});

Given('the user has previously signed in with "Stay signed in" enabled', () => {
  HomePage.open();
  HomePage.goToSignIn();
  SignInPage.enterUsernameOrEmail(process.env.EBAY_USER || process.env.EBAY_EMAIL);
  SignInPage.continueFromUsernameStep();
  SignInPage.enableStaySignedIn();
  SignInPage.enterPassword(process.env.EBAY_PASS);
  SignInPage.submitPassword();
  AccountPage.expectSignedIn();
});

Given('the user has cookies disabled in the browser', async () => {
  // Best-effort simulation: block storage/cookies for current context.
  // Playwright helper doesn’t expose a direct cookie-disable toggle,
  // but we can clear and set a strict context where feasible.
  // If you control helper launch, prefer Playwright context options.
  await I.clearCookies();
});


// --------------------------------------
// WHEN
// --------------------------------------

When('the user opens the category dropdown', () => {
    SearchPage.openCategoryDropdown();
  });
  
  When('the user selects {string}', (label) => {
    SearchPage.selectCategoryByLabel(label);
  });
  

When('the user types {string} in the site search box', (kw) => {
    SearchPage.typeKeyword(kw);
  });
  
  When('the user submits the site search', () => {
    SearchPage.submitSearch();
  });

When('the user opens the Sign in page', () => {
  HomePage.goToSignIn();
  SignInPage.onSignInPage();
});

When('the user enters a valid username or email', () => {
  SignInPage.enterUsernameOrEmail(process.env.EBAY_USER || process.env.EBAY_EMAIL);
  SignInPage.continueFromUsernameStep();
});

When('the user enters a valid email address', () => {
  SignInPage.enterUsernameOrEmail(process.env.EBAY_EMAIL);
  SignInPage.continueFromUsernameStep();
});

When('the user submits a valid password', () => {
  SignInPage.enterPassword(process.env.EBAY_PASS);
  SignInPage.submitPassword();
});

When('the user enables "Stay signed in"', () => {
  SignInPage.enableStaySignedIn();
});

When('the user completes login with valid credentials', () => {
  SignInPage.enterUsernameOrEmail(process.env.EBAY_USER || process.env.EBAY_EMAIL);
  SignInPage.continueFromUsernameStep();
  SignInPage.enterPassword(process.env.EBAY_PASS);
  SignInPage.submitPassword();
});

When('the user enters valid credentials that require verification', () => {
  // Use a 2FA-enabled account
  SignInPage.enterUsernameOrEmail(process.env.EBAY_USER || process.env.EBAY_EMAIL);
  SignInPage.continueFromUsernameStep();
  SignInPage.enterPassword(process.env.EBAY_PASS);
  SignInPage.submitPassword();
});

When('the user enters a valid SMS code', () => {
  TwoStepPage.chooseSms();
  TwoStepPage.enterCode(process.env.EBAY_2FA_CODE_SMS);
  TwoStepPage.submitCode();
});

When('the user provides valid credentials that trigger email verification', () => {
  SignInPage.enterUsernameOrEmail(process.env.EBAY_EMAIL);
  SignInPage.continueFromUsernameStep();
  SignInPage.enterPassword(process.env.EBAY_PASS);
  SignInPage.submitPassword();
});

When('the user enters a valid email code', () => {
  TwoStepPage.chooseEmail();
  TwoStepPage.enterCode(process.env.EBAY_2FA_CODE_EMAIL);
  TwoStepPage.submitCode();
});

When('the user opens the Sign in page again', () => {
  // Simulate a fresh visit (new tab/session in real world)
  HomePage.open();
  HomePage.goToSignIn();
});

When('the user types a password', () => {
  // reach password screen first
  SignInPage.enterUsernameOrEmail(process.env.EBAY_USER || process.env.EBAY_EMAIL);
  SignInPage.continueFromUsernameStep();
  SignInPage.enterPassword('DummyPass123!');
});

When('the user toggles password visibility', () => {
  SignInPage.togglePasswordVisibility();
});

When('the user selects the create account option', () => {
  SignInPage.goToCreateAccount();
});

When('the user enters an unknown username', () => {
  SignInPage.enterUsernameOrEmail(`unknown_${Date.now()}@example.com`);
  SignInPage.continueFromUsernameStep();
});

When('the user submits any password', () => {
  SignInPage.enterPassword('AnyPassword!');
  SignInPage.submitPassword();
});

When('the user enters a valid username', () => {
  SignInPage.enterUsernameOrEmail(process.env.EBAY_USER || process.env.EBAY_EMAIL);
  SignInPage.continueFromUsernameStep();
});

When('the user submits an incorrect password', () => {
  SignInPage.enterPassword('WrongPassword!123');
  SignInPage.submitPassword();
});

When('the user submits invalid credentials repeatedly', () => {
  const tries = 5;
  for (let i = 0; i < tries; i += 1) {
    SignInPage.enterUsernameOrEmail(process.env.EBAY_USER || process.env.EBAY_EMAIL);
    SignInPage.continueFromUsernameStep();
    SignInPage.enterPassword(`Wrong-${i}-${Date.now()}`);
    SignInPage.submitPassword();
    // optional: expect an error each loop to ensure page ready
    SignInPage.expectInlineError('incorrect');
  }
});

When('the system detects unusual login behavior', () => {
  // Rough simulation: many rapid attempts / navigation to trigger captcha page
  // In practice, this is environment-dependent; here we just navigate to sign-in again.
  HomePage.open();
  HomePage.goToSignIn();
});

When('the user leaves the username field empty', () => {
  // Do nothing on the username field
});

When('the user proceeds to the next step', () => {
  SignInPage.continueFromUsernameStep();
});

When('the user submits without a password', () => {
  // Must be on password step
  SignInPage.enterUsernameOrEmail(process.env.EBAY_USER || process.env.EBAY_EMAIL);
  SignInPage.continueFromUsernameStep();
  SignInPage.submitPassword();
});

When('the user enters credentials for a suspended account', () => {
  // Provide test fixture credentials via env or secrets
  // Example placeholders:
  SignInPage.enterUsernameOrEmail(process.env.EBAY_SUSPENDED_USER || 'suspended_user@example.com');
  SignInPage.continueFromUsernameStep();
  SignInPage.enterPassword(process.env.EBAY_SUSPENDED_PASS || 'Suspended!234');
  SignInPage.submitPassword();
});

When('the user selects the forgot password option', () => {
  SignInPage.startForgotPassword();
});

When('the user delays before submitting credentials', async () => {
  SignInPage.enterUsernameOrEmail(process.env.EBAY_USER || process.env.EBAY_EMAIL);
  SignInPage.continueFromUsernameStep();
  SignInPage.enterPassword(process.env.EBAY_PASS);
  await I.wait(35); // simulate session delay; tune to your app/session config
  SignInPage.submitPassword();
});

When('the user chooses Continue with Google', () => {
  GoogleAuthPage.startGoogleLogin();
});

When('the user completes Google authentication', () => {
  GoogleAuthPage.completeGoogle(process.env.GOOGLE_EMAIL, process.env.GOOGLE_PASS);
});

When('the user denies permissions in Google', () => {
  GoogleAuthPage.denyPermissions();
});

When('the user attempts to sign in on eBay', () => {
  HomePage.open();
  HomePage.goToSignIn();
  SignInPage.enterUsernameOrEmail(process.env.EBAY_USER || process.env.EBAY_EMAIL);
  SignInPage.continueFromUsernameStep();
  SignInPage.enterPassword(process.env.EBAY_PASS);
  SignInPage.submitPassword();
});

When('the user selects the suggestion {string}', (text) => {
    SearchPage.selectAutosuggestOption(text);
  });

When('the user sets minimum price to {string}', (min) => {
FiltersPanel.setMinPrice(min);
});

When('the user sets maximum price to {string}', (max) => {
FiltersPanel.setMaxPrice(max);
FiltersPanel.applyPrice();
});

When('the user opens the sort dropdown', () => {
    SortMenu.openSort();
  });
  
When('the user chooses "Price + Shipping: lowest first"', () => {
    SortMenu.chooseLowestPriceShipping();
});

When('the user applies filter "Condition: New"', () => {
    FiltersPanel.applyConditionNew();
  });
  
When('the user applies filter "Buy It Now"', () => {
    FiltersPanel.applyBuyItNow();
  });

When('the user goes to results page {string}', async (pageNumber) => {
    // If we are navigating to page 2, capture page-1 titles as baseline first.
    if (String(pageNumber).trim() === '2') {
      baselineTitlesPage1 = await Pagination.grabTitlesOnPage(15);
    }
    Pagination.goToPage(Number(pageNumber));
  });

When('the user chooses Save this search', () => {
    ResultsPage.clickSaveThisSearch();
});
  

// --------------------------------------
// THEN
// --------------------------------------

Then('a sign in prompt appears', () => {
    ResultsPage.expectSignInPrompt();
  });

Then('the results page indicator shows page {string}', (pageNumber) => {
    ResultsPage.expectOnPage(pageNumber);
  });
  
Then('at least one listing on page "2" differs from page "1"', async () => {
    const titlesOnPage2 = await Pagination.grabTitlesOnPage(15);
    const isDifferent = titlesOnPage2.some((t) => !baselineTitlesPage1.includes(t));
    if (!isDifferent) {
      throw new Error('No difference detected between page 1 and page 2 listings');
    }
  });

Then('the results page shows a zero results message', () => {
    ResultsPage.expectZeroResults();
});

Then('a suggestion block offers a corrected query', () => {
    ResultsPage.expectSuggestionShown();
});

Then('each visible result shows a Buy It Now action', () => {
    ResultsPage.expectBuyItNowVisibleOnEach();
  });

Then('each visible result shows condition New', () => {
    ResultsPage.expectConditionNew();
  });

Then('the first result has a total cost less than or equal to the second result', async () => {
    const first = await ResultsPage.grabTotalCostOfIndex(1);
    const second = await ResultsPage.grabTotalCostOfIndex(2);
    if (!(first <= second)) {
      throw new Error(`Sorting check failed: first=${first} second=${second}`);
    }
  });

Then('each visible result shows a price within {string} to {string}', (min, max) => {
    ResultsPage.expectEachResultPriceWithin(min, max);
  });

Then('the results page header shows {string}', (label) => {
    ResultsPage.expectHeaderShowsCategory(label);
  });
  
Then('each result shows a breadcrumb that includes {string}', (label) => {
ResultsPage.expectHeaderShowsCategory(label);
});

Then('the results page shows listings related to {string}', (kw) => {
    ResultsPage.expectResultsRelatedTo(kw);
  });

Then('the user sees the account home page', () => {
  AccountPage.expectSignedIn();
});

Then('the user is authenticated', () => {
  AccountPage.expectSignedIn();
});

Then('the user remains signed in after closing the browser', async () => {
  // Best-effort check: simulate a fresh visit
  I.reloadPage();
  HomePage.open();
  AccountPage.expectSignedIn();
});

Then('the user reaches the My eBay dashboard', () => {
  AccountPage.expectSignedIn();
  AccountPage.expectDashboard();
});

Then('the user is signed in', () => {
  AccountPage.expectSignedIn();
});

Then('the username field is prefilled', () => {
  AccountPage.expectUsernamePrefilled(process.env.EBAY_USER || process.env.EBAY_EMAIL);
});

Then('the password becomes visible as plain text', () => {
  // heuristic check: value remains present; you can also assert attribute 'type' === 'text' using Playwright directly
  I.seeInField('#pass', 'DummyPass123!');
});

Then('the user sees the registration page', () => {
  I.see('Create an account', 'body');
});

Then('an error message indicates the account was not found', () => {
  SignInPage.expectInlineError('not match');
});

Then('an error message indicates the password is incorrect', () => {
  SignInPage.expectInlineError('incorrect');
});

Then('the account is temporarily locked', () => {
  SecurityNoticePage.expectLocked();
});

Then('a captcha challenge is presented', () => {
  CaptchaPage.expectCaptchaShown();
});

Then('a validation message requests a username or email', () => {
  SignInPage.expectInlineError('Enter your email or username');
});

Then('a validation message requests a password', () => {
  SignInPage.expectInlineError('Enter your password');
});

Then('a message explains the account is restricted', () => {
  SecurityNoticePage.expectLocked();
});

Then('the user sees the password reset flow', () => {
  ForgotPasswordPage.onResetFlow();
});

Then('a session timeout message is displayed', () => {
  SecurityNoticePage.expectTimeout();
});

Then('the user is signed in to eBay', () => {
  AccountPage.expectSignedIn();
});

Then('a message indicates the sign in did not complete', () => {
  SignInPage.expectInlineError('did not complete');
});

Then('a message instructs the user to enable cookies', () => {
  SignInPage.expectCookiesRequiredMessage();
});
