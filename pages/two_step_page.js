// pages/TwoStepPage.js
const { I } = inject();

class TwoStepPage {
  constructor() {
    this.smsOption = locate('button, a').withText(/text|SMS/i);
    this.emailOption = locate('button, a').withText(/email/i);
    this.codeField = 'input[name="code"], input[autocomplete="one-time-code"]';
    this.submitBtn = locate('button, input[type="submit"]').withText(/verify|continue|submit/i);
  }

  chooseSms() {
    I.click(this.smsOption);
  }

  chooseEmail() {
    I.click(this.emailOption);
  }

  enterCode(code) {
    I.fillField(this.codeField, code);
  }

  submitCode() {
    I.click(this.submitBtn);
  }
}

module.exports = new TwoStepPage();
