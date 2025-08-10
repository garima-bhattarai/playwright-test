import { expect } from '@playwright/test';

export class BasePage {
  constructor(page) {
	this.page = page;  // Store Playwright page object
  }

  async goto(url) {
	await this.page.goto(url);
  }

  async getTitle() {
	return await this.page.title();
  }

  async getCurrentUrl() {
	return this.page.url();
  }

  // ⏳ Waiting methods (very important for stability)
  async waitForPageLoad() {
	await this.page.waitForLoadState('networkidle');
	// ↑ Wait until no network requests for 500ms
  }

  async waitForElement(locator, timeout = 5000) {
	await locator.waitFor({ timeout });
  }

  // 🖱️ Common interaction methods (DRY principle)
  async clickElement(locator) {
	await this.waitForElement(locator);  // Always wait first!
	await locator.click();
  }

  async fillInput(locator, text) {
	await this.waitForElement(locator);
	await locator.clear();  // Clear existing text
	await locator.fill(text);
  }

  async selectDropdown(locator, value) {
	await this.waitForElement(locator);
	await locator.selectOption(value);
  }

  // ✅ Assertion helpers (reusable checks)
  async verifyElementVisible(locator) {
	await expect(locator).toBeVisible();
  }

  async verifyElementText(locator, expectedText) {
	await expect(locator).toHaveText(expectedText);
  }

  async verifyPageTitle(expectedTitle) {
	await expect(this.page).toHaveTitle(expectedTitle);
  }

  // 📸 Debugging helpers
  async takeScreenshot(name) {
	await this.page.screenshot({ path: `screenshots/${name}.png` });
  }

  async scrollToElement(locator) {
	await locator.scrollIntoViewIfNeeded();
  }

  // 🍪 Browser state helpers
  async clearCookies() {
	await this.page.context().clearCookies();
  }

  async setLocalStorage(key, value) {
	await this.page.evaluate(({ key, value }) => {
	  localStorage.setItem(key, value);
	}, { key, value });
  }
}