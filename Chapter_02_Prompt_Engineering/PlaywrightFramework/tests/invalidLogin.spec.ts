import * as allure from 'allure-js-commons';
import { env, expectedUi } from '../src/config/env';
import { expect, test } from '../src/fixtures/fixtures';
import { invalidLoginCases } from '../test-data/loginData';

test.describe('Wingify Login - Invalid scenarios', () => {
  test.beforeAll(async () => {
    test.info().annotations.push({ type: 'environment', description: `${env.baseUrl}${env.loginPath}` });
  });

  test.beforeEach(async () => {
    await allure.epic('Wingify Authentication');
    await allure.feature('Login Page');
    await allure.owner('QA Automation');
  });

  test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus) {
      try {
        await testInfo.attach('Failure screenshot', { body: await page.screenshot({ fullPage: true }), contentType: 'image/png' });
        await testInfo.attach('Failure URL', { body: page.url(), contentType: 'text/plain' });
      } catch (error) {
        await testInfo.attach('Attachment capture failed', { body: String(error), contentType: 'text/plain' });
      }
    }
  });

  for (const [index, data] of invalidLoginCases.entries()) {
    const id = String(index + 1).padStart(2, '0');

    test(`TC_INVALID_${id} - Login rejected for ${data.title}`, { tag: ['@regression', '@negative'] }, async ({ loginPage }) => {
      await allure.story('Invalid login');
      await allure.severity('critical');
      await allure.parameter('email', data.email === '' ? '<blank>' : data.email);
      await allure.parameter('password', data.password === '' ? '<blank>' : '******', { mode: 'masked' });

      const outcome = await loginPage.login(data.email, data.password);

      expect(outcome, 'Login unexpectedly navigated away from the login page').toBe('ERROR_DISPLAYED');
      expect(await loginPage.getErrorMessage()).toBe(expectedUi.invalidLoginMessage);
      expect(loginPage.url()).toContain(env.loginPath);
      await expect(loginPage.emailInput).toBeVisible();
      await expect(loginPage.passwordInput).toBeVisible();
    });
  }

  test(`TC_INVALID_${String(invalidLoginCases.length + 1).padStart(2, '0')} - Error persists and fields remain usable after a failed attempt`, { tag: ['@regression', '@negative'] }, async ({ loginPage }) => {
    await allure.story('Invalid login');
    await allure.severity('normal');
    const email = 'qa.invalid.user.zz91@example.com';

    const outcome = await loginPage.login(email, 'WrongPass@123');

    expect(outcome).toBe('ERROR_DISPLAYED');
    expect(await loginPage.getEmailValue()).toBe(email);
    await expect(loginPage.signInButton).toBeEnabled();
    await loginPage.enterPassword('AnotherWrong@456');
    expect(await loginPage.getPasswordValue()).toBe('AnotherWrong@456');
  });
});
