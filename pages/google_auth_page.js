// pages/GoogleAuthPage.js
const { I } = inject();

class GoogleAuthPage {
  constructor() {
    this.googleBtn = locate('button, a').withText(/Continue with Google|Google/i);
    this.emailField = 'input[type="email"]';
    this.nextBtn = locate('button, div[role="button"]').withText(/Next/i);
    this.passwordField = 'input[type="password"]';
    this.denyBtn = locate('button, div[role="button"]').withText(/deny|cancel/i);
  }

  startGoogleLogin() {
    I.click(this.googleBtn);
  }

  completeGoogle(email, password) {
    I.switchToNextTab();
    I.fillField(this.emailField, email);
    I.click(this.nextBtn);
    I.waitForElement(this.passwordField, 10);
    I.fillField(this.passwordField, password);
    I.click(this.nextBtn);
  }

  denyPermissions() {
    I.switchToNextTab();
    I.click(this.denyBtn);
  }
}

module.exports = new GoogleAuthPage();
