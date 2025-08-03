// pages/LoginPage.js
import {BasePage} from './BasePage.js';
import {expect} from '@playwright/test';

export class DashboardPage extends BasePage {
  constructor(page) {
	super(page);  // Call parent constructor

//locators
	this.headingText = page.getByText('Swag Labs');

  }

  async navigateToDashboardPage() {
	await this.goto("https://www.saucedemo.com/inventory.html");
  }

  async validateItIsDashboardPage() {
	return this.verifyElementVisible(this.headingText);
  }


}