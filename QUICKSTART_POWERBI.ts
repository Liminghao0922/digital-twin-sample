/**
 * Quick Start Guide for PowerBI Integration
 * 
 * Follow these steps to enable PowerBI Report in your application:
 */

// Step 1: Add this method to Window.tsx to load PowerBI config
// Add it after the _handleAppStreamBlur method

/*
private async _loadPowerBIReport(): Promise<void> {
    try {
        // Option 1: Load from environment variables
        const config: PowerBIConfig = {
            embedUrl: process.env.POWERBI_EMBED_URL || '',
            accessToken: process.env.POWERBI_ACCESS_TOKEN || '',
            embedId: process.env.POWERBI_REPORT_ID || '',
        };
        
        // Option 2: Load from API (recommended)
        // const response = await fetch('/api/powerbi/config');
        // const config = await response.json();
        
        if (config.embedUrl && config.accessToken && config.embedId) {
            this._setPowerBIConfig(config);
        } else {
            console.warn('PowerBI configuration is incomplete');
        }
    } catch (error) {
        console.error('Failed to load PowerBI configuration:', error);
    }
}
*/

// Step 2: Call the method when stream is ready
// Modify your _onStreamStarted method:

/*
private _onStreamStarted(): void {
    this._pollForKitReady();
    
    // Load PowerBI Report after stream starts
    this._loadPowerBIReport();
}
*/

// Step 3: Add environment variables to your .env file (create one if it doesn't exist)

/*
# .env file
POWERBI_EMBED_URL=https://app.powerbi.com/reportEmbed?reportId=YOUR_REPORT_ID&groupId=YOUR_GROUP_ID
POWERBI_ACCESS_TOKEN=YOUR_ACCESS_TOKEN
POWERBI_REPORT_ID=YOUR_REPORT_ID
*/

// Step 4: Install dotenv if using environment variables

/*
npm install dotenv
*/

// Step 5: Load environment variables in vite.config.ts

/*
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    define: {
      'process.env.POWERBI_EMBED_URL': JSON.stringify(env.POWERBI_EMBED_URL),
      'process.env.POWERBI_ACCESS_TOKEN': JSON.stringify(env.POWERBI_ACCESS_TOKEN),
      'process.env.POWERBI_REPORT_ID': JSON.stringify(env.POWERBI_REPORT_ID),
    },
    // ... rest of your config
  }
})
*/

// ALTERNATIVE: Simpler approach for testing
// Add this to Window.tsx constructor or componentDidMount:

/*
componentDidMount() {
    // Test PowerBI with sample configuration
    // IMPORTANT: Replace these values with your actual PowerBI report details
    const testConfig: PowerBIConfig = {
        embedUrl: 'YOUR_EMBED_URL_HERE',
        accessToken: 'YOUR_TOKEN_HERE',
        embedId: 'YOUR_REPORT_ID_HERE',
    };
    
    // Uncomment to enable PowerBI
    // this._setPowerBIConfig(testConfig);
}
*/

/**
 * Getting Your PowerBI Credentials:
 * 
 * 1. Embed URL:
 *    - Go to PowerBI Service (app.powerbi.com)
 *    - Open your report
 *    - Click File -> Embed report -> Website or portal
 *    - Copy the embed URL
 * 
 * 2. Access Token:
 *    - Use Azure AD authentication
 *    - Or use PowerBI REST API to generate embed token
 *    - See: https://learn.microsoft.com/en-us/rest/api/power-bi/embed-token
 * 
 * 3. Report ID:
 *    - Found in the embed URL or report URL
 *    - Format: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
 */

export {};
