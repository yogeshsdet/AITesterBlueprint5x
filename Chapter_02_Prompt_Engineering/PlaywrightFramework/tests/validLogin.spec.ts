import * as allure from 'allure-js-commons';
import { env, expectedUi } from '../src/config/env';
import { expect, test } from '../src/fixtures/fixtures';

test.describe('Wingify Login - Valid scenarios and UI', () => {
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

  test('TC_VALID_01 - Login page title and URL are correct', { tag: ['@smoke', '@ui'] }, async ({ loginPage }) => {
    await allure.story('Login page UI');
    await allure.severity('critical');
    expect(await loginPage.title()).toBe(expectedUi.title);
    expect(loginPage.url()).toContain(env.loginPath);
  });

  test('TC_VALID_02 - Email and password fields render with labels, placeholders and types', { tag: ['@smoke', '@ui'] }, async ({ loginPage }) => {
    await allure.story('Login page UI');
    await allure.severity('critical');
    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.emailInput).toBeEditable();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeEditable();
    expect(await loginPage.getText(loginPage.emailLabel, 'Email label')).toBe(expectedUi.emailLabel);
    expect(await loginPage.getText(loginPage.passwordLabel, 'Password label')).toBe(expectedUi.passwordLabel);
    expect(await loginPage.getPlaceholder(loginPage.emailInput, 'Email input')).toBe(expectedUi.emailPlaceholder);
    expect(await loginPage.getPlaceholder(loginPage.passwordInput, 'Password input')).toBe(expectedUi.passwordPlaceholder);
    expect(await loginPage.getEmailFieldType()).toBe('email');
    expect(await loginPage.getPasswordFieldType()).toBe('password');
  });

  test('TC_VALID_03 - Sign in, alternate sign-in options and links are displayed', { tag: ['@regression', '@ui'] }, async ({ loginPage }) => {
    await allure.story('Login page UI');
    await allure.severity('normal');
    await expect(loginPage.signInButton).toBeEnabled();
    expect(await loginPage.getText(loginPage.signInButton, 'Sign in button')).toBe(expectedUi.signInButton);
    expect(await loginPage.getText(loginPage.forgotPasswordButton, 'Forgot Password button')).toBe(expectedUi.forgotPassword);
    expect(await loginPage.getText(loginPage.googleSignInButton, 'Google sign-in button')).toBe(expectedUi.googleSignIn);
    expect(await loginPage.getText(loginPage.ssoSignInButton, 'SSO sign-in button')).toBe(expectedUi.ssoSignIn);
    expect(await loginPage.getText(loginPage.passkeySignInButton, 'Passkey sign-in button')).toBe(expectedUi.passkeySignIn);
    expect(await loginPage.getText(loginPage.freeTrialLink, 'Free trial link')).toBe(expectedUi.freeTrial);
    await expect(loginPage.errorMessage).toBeHidden();
  });

  test('TC_VALID_04 - Remember me is unchecked by default and can be toggled', { tag: ['@regression', '@ui'] }, async ({ loginPage }) => {
    await allure.story('Remember me');
    await allure.severity('normal');
    expect(await loginPage.getText(loginPage.rememberMeLabel, 'Remember me label')).toBe(expectedUi.rememberMeLabel);
    expect(await loginPage.isRememberMeChecked()).toBe(false);
    await loginPage.setRememberMe(true);
    expect(await loginPage.isRememberMeChecked()).toBe(true);
    await loginPage.setRememberMe(false);
    expect(await loginPage.isRememberMeChecked()).toBe(false);
  });

  test('TC_VALID_05 - Entered credentials are retained and password visibility can be toggled', { tag: ['@regression', '@ui'] }, async ({ loginPage }) => {
    await allure.story('Credential input');
    await allure.severity('normal');
    const email = 'qa.automation.user@example.com';
    const password = 'Sample@Pass123';
    await loginPage.enterEmail(email);
    await loginPage.enterPassword(password);
    expect(await loginPage.getEmailValue()).toBe(email);
    expect(await loginPage.getPasswordValue()).toBe(password);
    expect(await loginPage.getPasswordFieldType()).toBe('password');
    await loginPage.togglePasswordVisibility();
    expect(await loginPage.getPasswordFieldType()).toBe('text');
    await loginPage.togglePasswordVisibility();
    expect(await loginPage.getPasswordFieldType()).toBe('password');
  });

  test('TC_VALID_06 - Valid credentials navigate away from the login page', { tag: ['@smoke', '@functional'] }, async ({ loginPage }) => {
    await allure.story('Valid login');
    await allure.severity('blocker');
    test.skip(
      env.validEmail === undefined || env.validPassword === undefined,
      'Insufficient information to determine: set WINGIFY_EMAIL and WINGIFY_PASSWORD to run the valid login test',
    );
    const outcome = await loginPage.login(env.validEmail as string, env.validPassword as string, true);
    const detail = outcome === 'ERROR_DISPLAYED' ? await loginPage.getErrorMessage() : 'none';
    expect(outcome, `Valid login failed with error: ${detail}`).toBe('NAVIGATED_AWAY');
    expect(loginPage.url()).not.toContain(env.loginPath);
  });
});
