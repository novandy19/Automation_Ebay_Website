// pages/Pagination.js
const { I } = inject();

class Pagination {
  constructor() {
    this.paginationContainer = locate('nav[aria-label*="pagination"], .pagination').first();
  }

  async grabTitlesOnPage(limit = 10) {
    const titles = await I.grabTextFromAll(locate('.s-item .s-item__title').first().inside('.srp-results, #srp-river-results, body'));
    return titles.slice(0, limit).map(t => (t || '').trim()).filter(Boolean);
  }

  goToPage(pageNumber) {
    const link = locate(this.paginationContainer).find('a, button').withText(new RegExp(`^${pageNumber}$`));
    I.click(link);
    I.waitForNavigation();
  }
}

module.exports = new Pagination();
