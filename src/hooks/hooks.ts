import { BeforeAll, AfterAll, Before, After, setDefaultTimeout } from '@cucumber/cucumber';
import { BrowserManager } from '../utils/browserManager';
import { videoRecorder } from '../utils/videoRecorder';
import * as fs from 'fs';
import * as path from 'path';

// Set default timeout
setDefaultTimeout(120 * 1000);

// Global browser manager instance
let browserManager: BrowserManager;

BeforeAll(async function () {
  console.log('🚀 Starting test execution...');
  
  // Ensure reports directory exists
  const reportsDir = path.join(process.cwd(), 'reports');
  const screenshotsDir = path.join(reportsDir, 'screenshots');
  const videosDir = path.join(reportsDir, 'videos');
  
  if (!fs.existsSync(reportsDir)) {
    fs.mkdirSync(reportsDir, { recursive: true });
    console.log('📁 Created reports directory');
  }
  if (!fs.existsSync(screenshotsDir)) {
    fs.mkdirSync(screenshotsDir, { recursive: true });
    console.log('📁 Created screenshots directory');
  }
  if (!fs.existsSync(videosDir)) {
    fs.mkdirSync(videosDir, { recursive: true });
    console.log('📁 Created videos directory');
  }
  
  // Clean up previous test execution files (screenshots and videos)
  console.log('🧹 Cleaning up previous test execution files...');
  
  try {
    // Delete all screenshots from previous runs
    if (fs.existsSync(screenshotsDir)) {
      const screenshotFiles = fs.readdirSync(screenshotsDir);
      let deletedScreenshots = 0;
      
      for (const file of screenshotFiles) {
        const filePath = path.join(screenshotsDir, file);
        if (fs.statSync(filePath).isFile()) {
          fs.unlinkSync(filePath);
          deletedScreenshots++;
        }
      }
      
      if (deletedScreenshots > 0) {
        console.log(`🗑️  Deleted ${deletedScreenshots} screenshot(s) from previous runs`);
      }
    }
    
    // Delete all videos from previous runs
    if (fs.existsSync(videosDir)) {
      const videoFiles = fs.readdirSync(videosDir);
      let deletedVideos = 0;
      
      for (const file of videoFiles) {
        const filePath = path.join(videosDir, file);
        if (fs.statSync(filePath).isFile()) {
          fs.unlinkSync(filePath);
          deletedVideos++;
        }
      }
      
      if (deletedVideos > 0) {
        console.log(`🗑️  Deleted ${deletedVideos} video(s) from previous runs`);
      }
    }
    
    console.log('✅ Cleanup completed - ready for fresh test execution');
  } catch (error) {
    console.warn('⚠️  Failed to clean up some files:', error instanceof Error ? error.message : String(error));
  }
  
  browserManager = BrowserManager.getInstance();
});

Before(async function (scenario) {
  console.log(`📝 Starting scenario: ${scenario.pickle.name}`);
  
  try {
    // Always start with a fresh browser for each test case
    console.log('🆕 Starting fresh browser session for new test case');
    
    // Small delay to ensure complete separation from previous test
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    await browserManager.launchBrowser(process.env.BROWSER || 'chromium');
    await browserManager.createContext();
    await browserManager.createPage();
    
    // Attach browser page to world for step definitions
    this.page = browserManager.getCurrentPage();
    this.context = browserManager.getCurrentContext();
    
    if (!this.page || !this.context) {
      throw new Error('Failed to create page or context');
    }
    
    // Set up console logging
    this.page.on('console', (msg: any) => {
      console.log(`🌐 Console ${msg.type()}: ${msg.text()}`);
    });
    
    // Set up error handling
    this.page.on('pageerror', (error: any) => {
      console.error(`❌ Page error: ${error.message}`);
    });
    
    console.log('✅ Fresh browser session initialized for test case');
  } catch (error) {
    console.error('❌ Failed to initialize browser session:', error);
    throw error;
  }
});

After(async function (scenario) {
  const scenarioName = scenario.pickle.name;
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const sanitizedScenarioName = scenarioName.replace(/[^a-zA-Z0-9]/g, '_');
  
  if (this.page && this.context) {
    try {
      // Take screenshot (always, not just on failure)
      const screenshot = await this.page.screenshot({ 
        fullPage: true,
        type: 'png',
        path: `reports/screenshots/${sanitizedScenarioName}_${timestamp}.png`
      });
      
      // Save video using the utility
      const savedVideoPath = await videoRecorder.saveVideo(this.page, scenarioName);
      
      console.log('🔄 Closing entire browser session after test case');
      // Close entire browser session to ensure complete isolation
      await browserManager.closeBrowser();
      console.log('🧹 Complete browser session closed after test case');
      
      // Attach screenshot to Cucumber report
      if (typeof this.attach === 'function') {
        this.attach(screenshot, 'image/png');
        
        // Attach video to report if scenario failed and video was saved
        if (scenario.result?.status === 'FAILED' && savedVideoPath) {
          const videoBuffer = videoRecorder.getVideoBuffer(savedVideoPath);
          if (videoBuffer) {
            this.attach(videoBuffer, 'video/webm');
          }
        }
      }
      
    } catch (error) {
      console.log('Video/Screenshot capture failed:', error instanceof Error ? error.message : String(error));
      // Ensure cleanup even if video/screenshot fails
      console.log('🔄 Closing entire browser session after test case (error scenario)');
      await browserManager.closeBrowser();
    }
  } else {
    // Fallback cleanup
    console.log('🔄 Closing entire browser session after test case (fallback)');
    await browserManager.closeBrowser();
  }
  
  if (scenario.result?.status === 'FAILED') {
    console.log(`❌ Scenario failed: ${scenario.pickle.name}`);
  } else {
    console.log(`✅ Scenario passed: ${scenario.pickle.name}`);
  }
});

AfterAll(async function () {
  console.log('🏁 Test execution completed');
  
  // Close browser
  await browserManager.closeBrowser();
  
  console.log('✅ All test artifacts saved in reports directory');
});