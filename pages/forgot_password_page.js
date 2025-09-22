// pages/ForgotPasswordPage.js
const { I } = inject();

class ForgotPasswordPage {
  constructor() {
    this.identifierField = 'input[name="userid"]';
    this.continueBtn = locate('button, input[type="submit"]').withText(/continue|next/i);
    this.header = locate('h1, h2').withText(/reset|password/i);
  }

  onResetFlow() {
    I.seeElement(this.header);
  }

  enterIdentifier(value) {
    I.fillField(this.identifierField, value);
  }

  continue() {
    I.click(this.continueBtn);
  }
}

module.exports = new ForgotPasswordPage();
