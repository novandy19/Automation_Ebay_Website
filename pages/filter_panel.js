// pages/FiltersPanel.js
const { I } = inject();

class FiltersPanel {
  constructor() {
    // Price
    this.minPrice = 'input[aria-label*="Minimum Price"], input[placeholder*="Min"], input[name*="min"]';
    this.maxPrice = 'input[aria-label*="Maximum Price"], input[placeholder*="Max"], input[name*="max"]';
    this.applyPriceBtn = locate('button, input[type="submit"]').withText(/apply|go|submit|ok/i).first();

    // Condition
    this.conditionNew = locate('input[type="checkbox"][value*="New"], input[type="radio"][value*="New"], label').withText(/new/i);

    // Buying format
    this.buyItNow = locate('input[type="checkbox"], label').withText(/buy it now/i);
  }

  setMinPrice(val) {
    I.fillField(this.minPrice, val);
  }

  setMaxPrice(val) {
    I.fillField(this.maxPrice, val);
  }

  applyPrice() {
    I.click(this.applyPriceBtn).catch(() => I.pressKey('Enter'));
    I.waitForNavigation();
  }

  applyConditionNew() {
    I.click(this.conditionNew);
    I.waitForNavigation();
  }

  applyBuyItNow() {
    I.click(this.buyItNow);
    I.waitForNavigation();
  }
}

module.exports = new FiltersPanel();
