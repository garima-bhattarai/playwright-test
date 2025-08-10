// utils/PageFactory.js
import { LoginPage } from '../pages/LoginPage.js';
import { DashboardPage } from "../pages/DashboardPage.js";

export class PageFactory {
  constructor(page) {
	this.page = page;
	//  Cache page objects to avoid recreating
	this.cachedPages = {};
  }

  getLoginPage() {
	if (!this.cachedPages.loginPage) {
	  this.cachedPages.loginPage = new LoginPage(this.page);
	}
	return this.cachedPages.loginPage;
  }

  getDashboardPage() {
	if (!this.cachedPages.dashboardPage) {
	  this.cachedPages.dashboardPage = new DashboardPage(this.page);
	}
	return this.cachedPages.dashboardPage;
  }

  clearCache() {
	this.cachedPages = {};
  }
}