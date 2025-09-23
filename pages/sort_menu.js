// pages/SortMenu.js
const { I } = inject();

class SortMenu {
  constructor() {
    this.sortControl = locate('button, select').withText(/sort/i).first()
      .or('#s0-53-16-6-3-4[role="button"]'); // fallback
  }

  openSort() {
    I.click(this.sortControl);
  }

  chooseLowestPriceShipping() {
    const option = locate('li, option, button, a').withText(/price\s*\+\s*shipping:\s*lowest first/i).first();
    I.click(option);
    I.waitForNavigation();
  }
}

module.exports = new SortMenu();
