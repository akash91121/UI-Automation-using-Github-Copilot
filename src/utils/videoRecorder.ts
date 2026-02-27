import { BrowserContext, Page } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

export class VideoRecorder {
  private static instance: VideoRecorder;
  
  public static getInstance(): VideoRecorder {
    if (!VideoRecorder.instance) {
      VideoRecorder.instance = new VideoRecorder();
    }
    return VideoRecorder.instance;
  }
  
  /**
   * Get video recording configuration for browser context
   */
  public getVideoConfig() {
    return {
      dir: 'reports/videos/',
      size: { width: 1920, height: 1080 },
      mode: 'retain-on-failure' as const
    };
  }
  
  /**
   * Save video with proper naming after test completion
   */
  public async saveVideo(page: Page, scenarioName: string): Promise<string | null> {
    try {
      if (!page.video()) {
        console.log('No video recording found for this page');
        return null;
      }
      
      const videoPath = await page.video()?.path();
      if (!videoPath) {
        console.log('Video path is not available');
        return null;
      }
      
      // Wait a bit for video to be finalized
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (!fs.existsSync(videoPath)) {
        console.log('Video file does not exist at path:', videoPath);
        return null;
      }
      
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const sanitizedScenarioName = scenarioName.replace(/[^a-zA-Z0-9]/g, '_');
      const newVideoPath = path.join('reports', 'videos', `${sanitizedScenarioName}_${timestamp}.webm`);
      
      // Ensure videos directory exists
      const videosDir = path.dirname(newVideoPath);
      if (!fs.existsSync(videosDir)) {
        fs.mkdirSync(videosDir, { recursive: true });
      }
      
      // Move video to new location
      fs.renameSync(videoPath, newVideoPath);
      console.log(`🎥 Video saved: ${newVideoPath}`);
      
      return newVideoPath;
    } catch (error) {
      console.log('Video save failed:', error instanceof Error ? error.message : String(error));
      return null;
    }
  }
  
  /**
   * Clean up old video files to maintain storage
   */
  public cleanupOldVideos(maxVideos: number = 10): void {
    try {
      const videosDir = path.join(process.cwd(), 'reports', 'videos');
      
      if (!fs.existsSync(videosDir)) {
        return;
      }
      
      const files = fs.readdirSync(videosDir)
        .filter(file => file.endsWith('.webm'))
        .map(file => ({
          name: file,
          path: path.join(videosDir, file),
          time: fs.statSync(path.join(videosDir, file)).mtime.getTime()
        }))
        .sort((a, b) => b.time - a.time);
      
      if (files.length > maxVideos) {
        files.slice(maxVideos).forEach(file => {
          fs.unlinkSync(file.path);
          console.log(`🗑️ Cleaned up old video: ${file.name}`);
        });
      }
    } catch (error) {
      console.log('Video cleanup failed:', error instanceof Error ? error.message : String(error));
    }
  }
  
  /**
   * Get video buffer for attaching to reports
   */
  public getVideoBuffer(videoPath: string): Buffer | null {
    try {
      if (fs.existsSync(videoPath)) {
        return fs.readFileSync(videoPath);
      }
      return null;
    } catch (error) {
      console.log('Failed to read video buffer:', error instanceof Error ? error.message : String(error));
      return null;
    }
  }
}

export const videoRecorder = VideoRecorder.getInstance();