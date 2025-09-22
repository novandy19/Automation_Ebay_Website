// pages/SecurityNoticePage.js
const { I } = inject();

class SecurityNoticePage {
  constructor() {
    this.lockedMsg = locate('*').withText(/locked|restricted|suspended/i);
    this.timeoutMsg = locate('*').withText(/session timed out|expired/i);
  }

  expectLocked() {
    I.seeElement(this.lockedMsg);
  }

  expectTimeout() {
    I.seeElement(this.timeoutMsg);
  }
}

module.exports = new SecurityNoticePage();
