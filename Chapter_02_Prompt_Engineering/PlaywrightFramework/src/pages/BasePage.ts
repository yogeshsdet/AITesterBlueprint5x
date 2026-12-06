import { Locator, Page } from '@playwright/test';
import { env } from '../config/env';
import { FrameworkError } from '../errors/FrameworkError';

export abstract class BasePage {
  protected readonly page: Page;

  protected constructor(page: Page) {
    if (!page) {
      throw new FrameworkError('Page instance must be provided to the page object');
    }
    this.page = page;
  }

  protected xpath(expression: string): Locator {
    return this.page.locator(`xpath=${expression}`);
  }

  protected async navigate(path: string): Promise<void> {
    try {
      await this.page.goto(`${env.baseUrl}${path}`, { waitUntil: 'domcontentloaded' });
    } catch (error) {
      throw new FrameworkError(`Unable to navigate to ${env.baseUrl}${path}`, error);
    }
  }

  protected async waitForVisible(locator: Locator, name: string): Promise<Locator> {
    try {
      await locator.waitFor({ state: 'visible', timeout: env.actionTimeoutMs });
      return locator;
    } catch (error) {
      throw new FrameworkError(`Element not visible within timeout: ${name}`, error);
    }
  }

  protected async click(locator: Locator, name: string): Promise<void> {
    try {
      await (await this.waitForVisible(locator, name)).click();
    } catch (error) {
      throw error instanceof FrameworkError ? error : new FrameworkError(`Unable to click: ${name}`, error);
    }
  }

  protected async type(locator: Locator, value: string, name: string): Promise<void> {
    try {
      await (await this.waitForVisible(locator, name)).fill(value);
    } catch (error) {
      throw error instanceof FrameworkError ? error : new FrameworkError(`Unable to type into: ${name}`, error);
    }
  }

  protected async readText(locator: Locator, name: string): Promise<string> {
    try {
      return (await (await this.waitForVisible(locator, name)).innerText()).trim();
    } catch (error) {
      throw error instanceof FrameworkError ? error : new FrameworkError(`Unable to read text of: ${name}`, error);
    }
  }

  protected async readAttribute(locator: Locator, attribute: string, name: string): Promise<string | null> {
    try {
      return await locator.getAttribute(attribute, { timeout: env.actionTimeoutMs });
    } catch (error) {
      throw new FrameworkError(`Unable to read attribute '${attribute}' of: ${name}`, error);
    }
  }

  async title(): Promise<string> {
    return this.page.title();
  }

  url(): string {
    return this.page.url();
  }
}
