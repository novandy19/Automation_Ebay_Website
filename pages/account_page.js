// pages/AccountPage.js
const { I } = inject();

class AccountPage {
  constructor() {
    this.myEbayMenu = locate('a[aria-label*="My eBay"]').first()
      .or(locate('a').withText(/My eBay/i).first());
    this.userMenu = 'button[aria-label*="Account"], a[aria-label*="Account"]';
  }

  expectSignedIn() {
    I.seeElement(this.myEbayMenu);
  }

  expectDashboard() {
    I.see('Summary', 'body'); // loosen if locale differs
  }

  expectUsernamePrefilled(username) {
    I.seeInField('#userid', username);
  }
}

module.exports = new AccountPage();
