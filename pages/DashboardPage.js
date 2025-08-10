import { BasePage } from './BasePage.js';

export class DashboardPage extends BasePage {
  constructor(page) {
	super(page);

	//locators
	this.headingText = page.getByText('Swag Labs');
	this.inventoryContainer = page.locator('.inventory_container');
  }

  async navigateToDashboardPage() {
	await this.goto("https://www.saucedemo.com/inventory.html");
  }

  async validateItIsDashboardPage() {
	await this.verifyElementVisible(this.headingText);
  }

  async isOnDashboard() {
	return await this.inventoryContainer.isVisible();
  }
}