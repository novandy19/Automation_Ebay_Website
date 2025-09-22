// pages/HomePage.js
const { I } = inject();

class HomePage {
  constructor() {
    this.signInTrigger = locate('a[aria-label="Sign in"]').first()
      .or(locate('a[href*="signin.ebay"]')).first();
  }

  open() {
    I.amOnPage('/');
  }

  goToSignIn() {
    I.click(this.signInTrigger);
    I.waitForNavigation();
  }
}

module.exports = new HomePage();
