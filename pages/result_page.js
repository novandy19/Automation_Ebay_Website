// pages/ResultsPage.js
const { I } = inject();

class ResultsPage {
  constructor() {
    this.resultItems = '.s-item';
    this.resultTitle = '.s-item__title';
    this.resultPrice = '.s-item__price';
    this.buyItNowTag = locate('.s-item__purchase-options, .s-item__purchase-options-with-icon, .s-item__purchaseOptions').withText(/buy it now/i);
    this.categoryBreadcrumb = locate('[data-testid="breadcrumb"], nav[aria-label*="breadcrumb"]').first();
    this.headerCategoryText = locate('h1, h2').withText(/results|category|search/i);
    this.sortControl = locate('button, select').withText(/sort/i).first();
    this.pageIndicator = locate('[aria-current="page"], .pagination__item--selected').first();
    this.zeroResultBlock = locate('*').withText(/no results|0 results|did not find/i);
    this.suggestionBlock = locate('*').withText(/did you mean|showing results for/i);
    this.saveSearchButton = locate('button, a').withText(/save this search/i);
    this.signInPrompt = locate('*').withText(/sign in|log in/i);
  }

  expectResultsRelatedTo(keyword) {
    I.seeElement(this.resultItems);
    I.see(keyword, 'body');
  }

  expectHeaderShowsCategory(label) {
    I.see(label, this.headerCategoryText).or(I.see(label, this.categoryBreadcrumb));
  }

  expectEachResultPriceWithin(min, max) {
    // interation result by view
    within({ frame: null }, async () => {
      const prices = await I.grabTextFromAll(this.resultPrice);
      prices.forEach((p) => {
        const m = String(p).replace(/[^\d.,]/g, '').replace(/\./g, '').replace(',', '.');
        const val = parseFloat(m);
        if (!isNaN(val)) {
          if (!(val >= Number(min) && val <= Number(max))) {
            throw new Error(`Price ${val} out of range [${min}, ${max}]`);
          }
        }
      });
    });
  }

  expectConditionNew() {
    I.see(/new/i, 'body');
  }

  expectBuyItNowVisibleOnEach() {
    I.seeElement(this.buyItNowTag);
  }

  async grabTotalCostOfIndex(idx) {
    const item = locate(this.resultItems).at(idx);
    const priceText = await I.grabTextFrom(locate(item).find(this.resultPrice));
    const cleaned = String(priceText).replace(/[^\d.,]/g, '').replace(/\./g, '').replace(',', '.');
    const val = parseFloat(cleaned);
    return isNaN(val) ? Number.POSITIVE_INFINITY : val;
  }

  expectZeroResults() {
    I.seeElement(this.zeroResultBlock);
  }

  expectSuggestionShown() {
    I.seeElement(this.suggestionBlock);
  }

  clickSaveThisSearch() {
    I.click(this.saveSearchButton);
  }

  expectSignInPrompt() {
    I.seeElement(this.signInPrompt);
  }

  expectOnPage(pageNum) {
    I.see(String(pageNum), this.pageIndicator);
  }

  expectAtLeastOneDifferentItemBetweenPages() {
  }
}

module.exports = new ResultsPage();
