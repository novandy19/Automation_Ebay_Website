// pages/CaptchaPage.js
const { I } = inject();

class CaptchaPage {
  constructor() {
    this.captchaFrame = 'iframe[title*="captcha"], iframe[src*="captcha"]';
    this.challenge = locate('*').withText(/captcha|verify you are human/i);
  }

  expectCaptchaShown() {
    I.seeElement(this.challenge).or(I.seeElement(this.captchaFrame));
  }
}

module.exports = new CaptchaPage();
