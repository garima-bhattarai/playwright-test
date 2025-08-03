import {PageFactory} from "../utils/PageFactory";

test('complete user flow @e2e @critical', async ({page}) => {
  const pageFactory = new PageFactory(page);

  // 🔐 Step 1: Login
  const loginPage = pageFactory.getLoginPage();
  await loginPage.navigateToLogin();
  await loginPage.fillUsernameAndPassword("standard_user","secret_sauce");
  await loginPage.login();

});