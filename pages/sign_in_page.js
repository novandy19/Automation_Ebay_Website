// pages/SignInPage.js
const { I } = inject();

class SignInPage {
  constructor() {
    // email/username step
    this.userField = '#userid';
    this.continueBtn = '#signin-continue-btn, button#signin-continue-btn';
    // password step
    this.passField = '#pass';
    this.signInBtn = '#sgnBt, button#sgnBt';
    this.showPwdToggle = 'button[aria-label="Show password"]';
    // options / helpers
    this.staySignedIn = 'input#persist_signin + label, label[for="persist_signin"]';
    this.forgotPwdLink = 'a[href*="reset"]';
    this.createAccountLink = 'a#create-account-link, a[href*="reg"]';
    // errors
    this.errorBox = '[role="alert"], .inline-notice__content';
  }

  onSignInPage() {
    I.seeElement(this.userField);
  }

  enterUsernameOrEmail(value) {
    I.fillField(this.userField, value);
  }

  continueFromUsernameStep() {
    I.click(this.continueBtn);
    I.waitForElement(this.passField, 10);
  }

  enterPassword(value) {
    I.fillField(this.passField, value);
  }

  submitPassword() {
    I.click(this.signInBtn);
  }

  togglePasswordVisibility() {
    I.click(this.showPwdToggle);
  }

  enableStaySignedIn() {
    I.click(this.staySignedIn);
  }

  startForgotPassword() {
    I.click(this.forgotPwdLink);
  }

  goToCreateAccount() {
    I.click(this.createAccountLink);
  }

  expectInlineError(text) {
    I.see(text, this.errorBox);
  }

  expectCookiesRequiredMessage() {
    I.see('enable cookies', locate('body'));
  }
}

module.exports = new SignInPage();
