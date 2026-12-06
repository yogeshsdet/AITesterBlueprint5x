import { Locator, Page, test } from '@playwright/test';
import { env } from '../config/env';
import { FrameworkError } from '../errors/FrameworkError';
import { BasePage } from './BasePage';

export type LoginOutcome = 'NAVIGATED_AWAY' | 'ERROR_DISPLAYED';

const NOTIFICATION_XPATH = "//div[@id='js-notification-box-msg']";

export class LoginPage extends BasePage {
  readonly emailLabel: Locator;
  readonly emailInput: Locator;
  readonly passwordLabel: Locator;
  readonly passwordInput: Locator;
  readonly passwordToggleButton: Locator;
  readonly rememberMeCheckbox: Locator;
  readonly rememberMeLabel: Locator;
  readonly signInButton: Locator;
  readonly forgotPasswordButton: Locator;
  readonly googleSignInButton: Locator;
  readonly ssoSignInButton: Locator;
  readonly passkeySignInButton: Locator;
  readonly freeTrialLink: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.emailLabel = this.xpath("//label[@for='login-username']");
    this.emailInput = this.xpath("//input[@id='login-username']");
    this.passwordLabel = this.xpath("//label[@for='login-password']");
    this.passwordInput = this.xpath("//input[@id='login-password']");
    this.passwordToggleButton = this.xpath("//input[@id='login-password']/following-sibling::button[@aria-label='Toggle password visibility']");
    this.rememberMeCheckbox = this.xpath("//input[@id='checkbox-remember']");
    this.rememberMeLabel = this.xpath("//label[@for='checkbox-remember']");
    this.signInButton = this.xpath("//button[@id='js-login-btn']");
    this.forgotPasswordButton = this.xpath("//button[normalize-space()='Forgot Password?']");
    this.googleSignInButton = this.xpath("//button[@id='js-google-signin-btn']");
    this.ssoSignInButton = this.xpath("//button[normalize-space()='Sign in using SSO']");
    this.passkeySignInButton = this.xpath("//button[normalize-space()='Sign in with Passkey']");
    this.freeTrialLink = this.xpath("//a[normalize-space()='Start a free trial']");
    this.errorMessage = this.xpath(NOTIFICATION_XPATH);
  }

  async open(): Promise<this> {
    await test.step('Open Wingify login page', async () => {
      await this.navigate(env.loginPath);
      await this.waitForVisible(this.emailInput, 'Email input');
      await this.waitForVisible(this.signInButton, 'Sign in button');
    });
    return this;
  }

  async enterEmail(email: string): Promise<this> {
    await test.step(`Enter email: ${email}`, async () => {
      await this.type(this.emailInput, email, 'Email input');
    });
    return this;
  }

  async enterPassword(password: string): Promise<this> {
    await test.step('Enter password', async () => {
      await this.type(this.passwordInput, password, 'Password input');
    });
    return this;
  }

  async clickSignIn(): Promise<this> {
    await test.step('Click Sign in', async () => {
      await this.click(this.signInButton, 'Sign in button');
    });
    return this;
  }

  async setRememberMe(checked: boolean): Promise<this> {
    await test.step(`Set Remember me to ${checked}`, async () => {
      if ((await this.isRememberMeChecked()) !== checked) {
        await this.click(this.rememberMeLabel, 'Remember me label');
      }
      if ((await this.isRememberMeChecked()) !== checked) {
        throw new FrameworkError(`Remember me checkbox did not change to ${checked}`);
      }
    });
    return this;
  }

  async togglePasswordVisibility(): Promise<this> {
    await test.step('Toggle password visibility', async () => {
      await this.click(this.passwordToggleButton, 'Password visibility toggle');
    });
    return this;
  }

  async login(email: string, password: string, rememberMe = false): Promise<LoginOutcome> {
    return test.step(`Login as ${email}`, async () => {
      await this.enterEmail(email);
      await this.enterPassword(password);
      await this.setRememberMe(rememberMe);
      await this.clickSignIn();
      return this.waitForLoginOutcome();
    });
  }

  async waitForLoginOutcome(): Promise<LoginOutcome> {
    return test.step('Wait for login outcome', async () => {
      try {
        const handle = await this.page.waitForFunction(
          (xpath: string) => {
            const node = document.evaluate(xpath, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue as HTMLElement | null;
            if (node !== null && node.offsetParent !== null && (node.innerText ?? '').trim().length > 0) {
              return 'ERROR_DISPLAYED';
            }
            return window.location.hash.startsWith('#/login') ? null : 'NAVIGATED_AWAY';
          },
          NOTIFICATION_XPATH,
          { timeout: env.loginResultTimeoutMs },
        );
        return (await handle.jsonValue()) as LoginOutcome;
      } catch (error) {
        throw new FrameworkError('Login neither navigated away nor displayed an error within timeout', error);
      }
    });
  }

  async getErrorMessage(): Promise<string> {
    return test.step('Read login error message', async () => this.readText(this.errorMessage, 'Login error message'));
  }

  async isErrorDisplayed(): Promise<boolean> {
    return this.errorMessage.isVisible();
  }

  async isRememberMeChecked(): Promise<boolean> {
    try {
      return await this.rememberMeCheckbox.isChecked({ timeout: env.actionTimeoutMs });
    } catch (error) {
      throw new FrameworkError('Unable to read Remember me checkbox state', error);
    }
  }

  async getEmailValue(): Promise<string> {
    try {
      return await this.emailInput.inputValue({ timeout: env.actionTimeoutMs });
    } catch (error) {
      throw new FrameworkError('Unable to read email input value', error);
    }
  }

  async getPasswordValue(): Promise<string> {
    try {
      return await this.passwordInput.inputValue({ timeout: env.actionTimeoutMs });
    } catch (error) {
      throw new FrameworkError('Unable to read password input value', error);
    }
  }

  async getPasswordFieldType(): Promise<string | null> {
    return this.readAttribute(this.passwordInput, 'type', 'Password input');
  }

  async getEmailFieldType(): Promise<string | null> {
    return this.readAttribute(this.emailInput, 'type', 'Email input');
  }

  async getPlaceholder(locator: Locator, name: string): Promise<string | null> {
    return this.readAttribute(locator, 'placeholder', name);
  }

  async getText(locator: Locator, name: string): Promise<string> {
    return this.readText(locator, name);
  }
}
