// pages/SearchPage.js
const { I } = inject();

class SearchPage {
  constructor() {
    this.searchInput = '#gh-ac';
    this.searchButton = '#gh-btn';
    this.categorySelect = '#gh-cat';
    this.autosuggestList = locate('[role="listbox"], ul[aria-label*="suggest"]').first();
  }

  focusSearchBox() {
    I.click(this.searchInput);
  }

  expectSearchBoxVisible() {
    I.seeElement(this.searchInput);
  }

  typeKeyword(text) {
    I.fillField(this.searchInput, text);
  }

  submitSearch() {
    I.click(this.searchButton);
    I.waitForNavigation();
  }

  openCategoryDropdown() {
    I.seeElement(this.categorySelect);
    I.click(this.categorySelect);
  }

  selectCategoryByLabel(label) {
    I.selectOption(this.categorySelect, label);
  }

  selectAutosuggestOption(optionText) {
    I.waitForElement(this.autosuggestList, 10);
    I.click(locate(this.autosuggestList).find('li, div[role="option"]').withText(new RegExp(`^${optionText}$`, 'i')));
    I.waitForNavigation();
  }
}

module.exports = new SearchPage();
