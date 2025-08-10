import { test, expect } from '@playwright/test';
import {PageFactory } from "../utils/PageFactory";

test('login test', async ({ page }) => {
  const pageFactory = new PageFactory(page);

  const loginPage = pageFactory.getLoginPage();
  await loginPage.navigateToLogin();

  await loginPage.fillUsernameAndPassword("standard_user", "secret_sauce");
  await loginPage.login();

  const dashboardPage = pageFactory.getDashboardPage();
  await dashboardPage.validateItIsDashboardPage();



});