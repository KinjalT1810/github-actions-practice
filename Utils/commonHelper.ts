import type { Frame } from '@playwright/test';

export class CommonHelper {  

  static async acceptCookies(page: any, productName: string, locatorPageName: string, locator: string, retries: number = 3) {
    const locatorsModule = await import(`../Products/${productName}/locators/${locatorPageName}`);
    
    const locatorClassName = Object.keys(locatorsModule)[0]; 
    const Locators = locatorsModule[locatorClassName];

    const acceptButtons = Locators.getLocator(locator);
    const acceptButton = await page.locator(acceptButtons);

    if (await acceptButton.isVisible()) {
        await acceptButton.click();
        console.log('Cookie consent popup found. Clicking "Accept All" button...');
        await page.waitForTimeout(1000);
        if (await acceptButton.isHidden()) {
            console.log('Cookie consent accepted. Moving forward...');
            return;
        }
    } else {
        console.log('No cookie consent popup found. Moving forward...');
        return;
    }
    
    if (retries > 0) {
        console.log(`Retrying cookie acceptance. Attempts remaining: ${retries}`);
        await page.reload();
        await this.acceptCookies(page, productName, locatorPageName, locator, retries - 1);
    } else {
        throw new Error('Test failed: Unable to accept cookies after retries.');
    }
}


  static async navigateToPage(page: any, url: string): Promise<void> {
      await page.goto(url || '/', { waitUntil: 'domcontentloaded' });
      console.log(`Current URL: ${page.url()}`);
  }
  static generateRandomPassword(length: number = 20): string {
    const charset_uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const charset_lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const charset_num = '0123456789';
    const charset_specialSymbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';
    const charset = charset_uppercase + charset_lowercase + charset_num + charset_specialSymbols;
    let result = '';
    // random gets a special symbol
    const randomIndex1 = Math.floor(Math.random() * charset_specialSymbols.length);
    result += charset_specialSymbols[randomIndex1];

    // random gets a uppercase
    const randomIndex2 = Math.floor(Math.random() * charset_uppercase.length);
    result += charset_uppercase[randomIndex2];

    // random gets a lowercase
    const randomIndex3 = Math.floor(Math.random() * charset_lowercase.length);
    result += charset_lowercase[randomIndex3];

    // random gets a number
    const randomIndex4 = Math.floor(Math.random() * charset_num.length);
    result += charset_num[randomIndex4];

    // random gets the remaining number of characters
    for (let i = 0; i < length - 4; i++) {
      const randomIndex = Math.floor(Math.random() * charset.length);
      result += charset[randomIndex];
    }
    return result;
  }
  static async navigateToHomePage(page: any): Promise<void> {
    const baseURL = page.context()._options.baseURL;

    if (!baseURL) {
      throw new Error('Base URL is not set in the configuration.');
    }

    console.log(`Navigating to Home Page: ${baseURL}/`);
    await page.goto(`${baseURL}`, { waitUntil: 'domcontentloaded' });
  }


  static async waitForNavigation(page: any, timeout: number = 30000) {
      await page.waitForNavigation({ timeout });
      console.log('Navigation completed.');
  }
  static async checkSubmenuVisibility(page: any, submenuLocator: string): Promise<boolean> {
      const element = await page.locator(submenuLocator);  // Use the locator passed as an argument
      const isVisible = await element.isVisible();
      console.log(`Submenu visibility for ${submenuLocator}: ${isVisible ? 'Visible' : 'Not visible'}`);
      return isVisible;
    }

  static async verifyUrl(page: any, expectedUrl: string): Promise<void> {
      await page.waitForNavigation({ timeout: 60000, waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(3000);
      const redirectedUrl = page.url();
      if (redirectedUrl !== expectedUrl) {
        throw new Error(`Expected URL ${expectedUrl}, but got ${redirectedUrl}`);
      }
      console.log(`Test Passed: Redirected URL matches the expected URL: ${expectedUrl}`);
  }
  static async scrollAndClickElement(page: any, selector: string, timeout: number = 5000): Promise<void> {
    try {
      await page.waitForSelector(selector, { state: 'visible', timeout });
      await page.evaluate((selector: string): void => {
        const element = document.querySelector(selector);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, selector);
      await page.click(selector);
      console.log(`Scrolled to and clicked on element: ${selector}`);
    } catch (error) {
      console.error(`Error scrolling to and clicking on element: ${selector}`, error);
      throw error;
    }
  }

  static async getButtonText(page: any, locator: string) {
    const text = await page.locator(locator);
    return await text.innerText();
  }

  //window and browser related methods are available in browserHelper.ts use from there  
  static async getCurrentWindowHandle(page: any): Promise<string> {
    return page.url();
  }
  //window and browser related methods are available in browserHelper.ts use from there  
  static async createNewWindow(page: any): Promise<void> {
    await page.context().newPage();
  }
  //window and browser related methods are available in browserHelper.ts use from there
  static async switchToWindow(page: any, windowHandle: string): Promise<void> {
    const context = page.context();
    const allPages = context.pages();
    const newPage = allPages.find((candidate: any) => candidate.url() === windowHandle);
    if (!newPage) {
      throw new Error(`Window ${windowHandle} not found.`);
    }
    await newPage.bringToFront();
  }
  // Window and browser-related methods are available in browserHelper.ts. 
  // Please use those methods from there instead of using them from commonHelper. 
  // Note: The methods in commonHelper will be removed after January 1st.
  static async closeWindow(page: any): Promise<void> {
    await page.close();
  }
  // Window and browser-related methods are available in browserHelper.ts. 
  // Please use those methods from there instead of using them from commonHelper. 
  // Note: The methods in commonHelper will be removed after January 1st.
  static async closeTab(page: any): Promise<void> {
    await page.close();
    console.log('Tab closed');
  }

  static async clickOutside(page: any): Promise<void> {
    await page.click('body');
    console.log('Clicked outside the element');
  }

  static async switchToFrame(page: any, frameName: string): Promise<Frame> {
    const frame = page.frame({ name: frameName });
    if (!frame) {
      throw new Error(`Frame ${frameName} not found.`);
    }
    return frame;
  }

  static async switchToDefault(page: any): Promise<Frame> {
    return page.mainFrame();
  }
  // Window and browser-related methods are available in browserHelper.ts. 
  // Please use those methods from there instead of using them from commonHelper. 
  // Note: The methods in commonHelper will be removed after January 1st.
  static async getWindowWidth(page: any): Promise<number> {
    const viewportSize = page.viewportSize();
    return viewportSize ? viewportSize.width : 0;
  }
  // Window and browser-related methods are available in browserHelper.ts. 
  // Please use those methods from there instead of using them from commonHelper. 
  // Note: The methods in commonHelper will be removed after January 1st.
  static async getWindowHeight(page: any): Promise<number> {
    const viewportSize = page.viewportSize();
    return viewportSize ? viewportSize.height : 0;
  }
  // Window and browser-related methods are available in browserHelper.ts. 
  // Please use those methods from there instead of using them from commonHelper. 
  // Note: The methods in commonHelper will be removed after January 1st.
  static async setWindowSize(page: any, width: number, height: number): Promise<void> {
    await page.setViewportSize({ width, height });
  }
  // Window and browser-related methods are available in browserHelper.ts. 
  // Please use those methods from there instead of using them from commonHelper. 
  // Note: The methods in commonHelper will be removed after January 1st.
  static async maximizeWindow(page: any): Promise<void> {
    await page.setViewportSize({ width: 1920, height: 1080 });
  }
  // Window and browser-related methods are available in browserHelper.ts. 
  // Please use those methods from there instead of using them from commonHelper. 
  // Note: The methods in commonHelper will be removed after January 1st.
  static async minimizeWindow(page: any): Promise<void> {
    await page.setViewportSize({ width: 800, height: 600 });
  }
  // Window and browser-related methods are available in browserHelper.ts. 
  // Please use those methods from there instead of using them from commonHelper. 
  // Note: The methods in commonHelper will be removed after January 1st.
  static async fullScreenWindow(page: any): Promise<void> {
    await page.setViewportSize({ width: 1920, height: 1080 });
  }
  static generateRandomString(length: number = 8): string {
    const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    let result = '';
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * charset.length);
      result += charset[randomIndex];
    }
    return result;
  }

  // Generates a random number within a given range
  static generateRandomNumber(min: number = 1000, max: number = 9999): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  // Generates a unique timestamp
  static generateTimestamp(): string {
    return new Date().toISOString(); // Example: '2024-11-28T08:00:00.000Z'
  }

  // Combines random string, number, and timestamp to create a unique identifier
  static generateUniqueIdentifier(): string {
    const randomString = this.generateRandomString();
    const randomNumber = this.generateRandomNumber();
    const timestamp = this.generateTimestamp();
    return `${randomString}_${randomNumber}_${timestamp}`;
  }
  // Perform a keyboard action (e.g., press a specific key)
  static async performKeyboardAction(page: any, key: string): Promise<void> {
      await page.keyboard.press(key);
      console.log(`Successfully pressed the "${key}" key.`);
  }
  static async dragAndDropElement(page: any, sourceSelector: string, targetSelector: string): Promise<void> {
    const source = await page.locator(sourceSelector);
    const target = await page.locator(targetSelector);
    await source.dragTo(target);
  }
  static async pressEnterKey(page: any, selector: string): Promise<void> {
    const element = await page.locator(selector);
    await element.focus();
    await page.keyboard.press('Enter');
  }

  // Generate a random alphanumeric string
  // Only lowercase letters and numbers
  static generateRandomAlphaNumericString(length: number): string {
    const chars =
      'abcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }
}