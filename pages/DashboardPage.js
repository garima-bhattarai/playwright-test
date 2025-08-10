import { BasePage } from './BasePage.js';

export class DashboardPage extends BasePage {
  constructor(page) {
	super(page);

	//locators
	this.headingText = page.getByText('Swag Labs');
  }

  async navigateToDashboardPage() {
	await this.goto("https://www.saucedemo.com/inventory.html");
  }

  async validateItIsDashboardPage() {
	await this.verifyElementVisible(this.headingText);
  }


}