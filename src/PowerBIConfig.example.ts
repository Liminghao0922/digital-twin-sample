/**
 * PowerBI Configuration Example
 * 
 * This file demonstrates how to configure PowerBI Report in your Window component.
 * Copy the relevant code to your Window.tsx file.
 */

import { PowerBIConfig } from './PowerBIReport';
import { models } from 'powerbi-client';

/**
 * Example 1: Static Configuration
 * Use this if you have a fixed PowerBI report to display
 */
export const staticPowerBIConfig: PowerBIConfig = {
    embedUrl: 'https://app.powerbi.com/reportEmbed?reportId=YOUR_REPORT_ID&groupId=YOUR_GROUP_ID',
    accessToken: 'YOUR_ACCESS_TOKEN', // This should come from a secure backend API
    embedId: 'YOUR_REPORT_ID',
    tokenType: models.TokenType.Embed,
};

/**
 * Example 2: Dynamic Configuration from API
 * Recommended approach - fetch configuration from your backend
 */
export async function fetchPowerBIConfig(): Promise<PowerBIConfig> {
    try {
        const response = await fetch('/api/powerbi/embed-config');
        const data = await response.json();
        
        return {
            embedUrl: data.embedUrl,
            accessToken: data.token,
            embedId: data.reportId,
            tokenType: models.TokenType.Embed,
        };
    } catch (error) {
        console.error('Failed to fetch PowerBI config:', error);
        throw error;
    }
}

/**
 * Example 3: Multiple Reports Configuration
 * Use this if you want to switch between different reports
 */
export const multipleReportsConfig = {
    salesReport: {
        embedUrl: 'https://app.powerbi.com/reportEmbed?reportId=SALES_REPORT_ID&groupId=GROUP_ID',
        accessToken: 'ACCESS_TOKEN',
        embedId: 'SALES_REPORT_ID',
        tokenType: models.TokenType.Embed,
    },
    inventoryReport: {
        embedUrl: 'https://app.powerbi.com/reportEmbed?reportId=INVENTORY_REPORT_ID&groupId=GROUP_ID',
        accessToken: 'ACCESS_TOKEN',
        embedId: 'INVENTORY_REPORT_ID',
        tokenType: models.TokenType.Embed,
    },
    analyticsReport: {
        embedUrl: 'https://app.powerbi.com/reportEmbed?reportId=ANALYTICS_REPORT_ID&groupId=GROUP_ID',
        accessToken: 'ACCESS_TOKEN',
        embedId: 'ANALYTICS_REPORT_ID',
        tokenType: models.TokenType.Embed,
    }
};

/**
 * How to use in Window.tsx:
 * 
 * Option A - Set config in componentDidMount:
 * 
 * componentDidMount() {
 *     // Fetch config from API
 *     fetchPowerBIConfig().then(config => {
 *         this._setPowerBIConfig(config);
 *     });
 * }
 * 
 * Option B - Set config when stream is ready:
 * 
 * private _onStreamStarted(): void {
 *     this._pollForKitReady();
 *     
 *     // Load PowerBI after stream is ready
 *     fetchPowerBIConfig().then(config => {
 *         this._setPowerBIConfig(config);
 *     });
 * }
 * 
 * Option C - Set config based on user selection:
 * 
 * private _loadPowerBIReport(reportType: 'sales' | 'inventory' | 'analytics'): void {
 *     const config = multipleReportsConfig[reportType + 'Report'];
 *     this._setPowerBIConfig(config);
 * }
 */

/**
 * Backend API Example (Node.js/Express)
 * 
 * This is an example of how your backend should provide the PowerBI configuration:
 * 
 * app.get('/api/powerbi/embed-config', async (req, res) => {
 *     try {
 *         // Get access token using MSAL or PowerBI REST API
 *         const accessToken = await getPowerBIAccessToken();
 *         
 *         // Get embed token for the report
 *         const embedToken = await generateEmbedToken(reportId, datasetId);
 *         
 *         res.json({
 *             embedUrl: `https://app.powerbi.com/reportEmbed?reportId=${reportId}&groupId=${groupId}`,
 *             token: embedToken,
 *             reportId: reportId,
 *             expiresAt: Date.now() + 3600000 // Token expires in 1 hour
 *         });
 *     } catch (error) {
 *         res.status(500).json({ error: 'Failed to get PowerBI embed config' });
 *     }
 * });
 */
