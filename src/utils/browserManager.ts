import { Browser, BrowserContext, chromium, firefox, webkit, Page } from '@playwright/test';
import { config } from 'dotenv';
import { videoRecorder } from './videoRecorder';

config();

export interface TestConfig {
  baseURL: string;
  browser: string;
  headless: boolean;
  timeout: number;
  viewport: {
    width: number;
    height: number;
  };
}

export class BrowserManager {
  private static instance: BrowserManager;
  private browser: Browser | null = null;
  private context: BrowserContext | null = null;
  private page: Page | null = null;

  private constructor() {}

  static getInstance(): BrowserManager {
    if (!BrowserManager.instance) {
      BrowserManager.instance = new BrowserManager();
    }
    return BrowserManager.instance;
  }

  async launchBrowser(browserType: string = 'chromium'): Promise<void> {
    try {
      console.log('🚀 BrowserManager: Launching fresh browser...');
      
      // Always close existing browser first to ensure fresh start
      if (this.browser && !this.browser.isConnected()) {
        console.log('🧹 Cleaning up disconnected browser instance');
        this.browser = null;
      }
      
      if (this.browser) {
        console.log('🔄 Closing existing browser for fresh start');
        await this.closeBrowser();
        // Small delay to ensure complete cleanup
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
      
      const headless = process.env.HEADLESS === 'true';
      
      switch (browserType.toLowerCase()) {
        case 'firefox':
          this.browser = await firefox.launch({ 
            headless,
            args: headless ? [] : ['--start-maximized', '--width=1920', '--height=1080']
          });
          break;
        case 'webkit':
          this.browser = await webkit.launch({ headless });
          break;
        default:
          this.browser = await chromium.launch({ 
            headless,
            args: headless ? [] : ['--start-maximized', '--kiosk', '--disable-infobars', '--disable-extensions']
          });
      }
      
      console.log(`🌐 Fresh ${browserType} browser launched successfully`);
    } catch (error) {
      console.error('❌ BrowserManager: Failed to launch browser:', error instanceof Error ? error.message : String(error));
      throw error;
    }
  }

  async createContext(): Promise<BrowserContext> {
    try {
      if (!this.browser || !this.browser.isConnected()) {
        console.log('🔄 Browser not available, launching fresh browser instance');
        await this.launchBrowser();
      }
      
      // Close existing context if any
      if (this.context) {
        try {
          await this.closeContext();
        } catch (error) {
          console.log('⚠️ Error closing existing context:', error instanceof Error ? error.message : String(error));
          this.context = null;
        }
      }
      
      this.context = await this.browser!.newContext({
        viewport: process.env.HEADLESS === 'true' ? { width: 1920, height: 1080 } : null,
        ignoreHTTPSErrors: true,
        recordVideo: videoRecorder.getVideoConfig()
      });
      
      console.log('🔄 Fresh browser context created');
      return this.context;
    } catch (error) {
      console.error('❌ BrowserManager: Failed to create context:', error instanceof Error ? error.message : String(error));
      throw error;
    }
  }

  async createPage(): Promise<Page> {
    try {
      if (!this.context || this.context.browser()?.isConnected() === false) {
        console.log('🔄 Context not available, creating fresh context');
        await this.createContext();
      }
      
      // Close existing page if any
      if (this.page) {
        try {
          await this.closePage();
        } catch (error) {
          console.log('⚠️ Error closing existing page:', error instanceof Error ? error.message : String(error));
          this.page = null;
        }
      }
      
      this.page = await this.context!.newPage();
      console.log('📄 Fresh page created');
      return this.page;
    } catch (error) {
      console.error('❌ BrowserManager: Failed to create page:', error instanceof Error ? error.message : String(error));
      throw error;
    }
  }

  async closePage(): Promise<void> {
    if (this.page) {
      try {
        if (!this.page.isClosed()) {
          await this.page.close();
        }
        console.log('📄 Page closed successfully');
      } catch (error) {
        console.log('⚠️ Error closing page:', error instanceof Error ? error.message : String(error));
      } finally {
        this.page = null;
      }
    }
  }

  async closeContext(): Promise<void> {
    if (this.context) {
      try {
        await this.context.close();
        console.log('🔄 Context closed successfully');
      } catch (error) {
        console.log('⚠️ Error closing context:', error instanceof Error ? error.message : String(error));
      } finally {
        this.context = null;
      }
    }
  }

  async closeBrowser(): Promise<void> {
    try {
      await this.closePage();
      await this.closeContext();
      if (this.browser) {
        if (this.browser.isConnected()) {
          await this.browser.close();
        }
        console.log('🌐 Browser closed successfully');
        this.browser = null;
      }
    } catch (error) {
      console.error('❌ Error closing browser:', error instanceof Error ? error.message : String(error));
      // Force null the references even on error
      this.page = null;
      this.context = null;
      this.browser = null;
    }
  }

  getCurrentPage(): Page | null {
    return this.page;
  }

  getCurrentContext(): BrowserContext | null {
    return this.context;
  }
}