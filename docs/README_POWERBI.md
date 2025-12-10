# PowerBI + Omniverse Streaming Integration

This project implements the overlay display of PowerBI Reports with NVIDIA Omniverse Streaming.

## 📋 New Files

- `src/PowerBIReport.tsx` - PowerBI report component
- `src/PowerBIReport.css` - PowerBI report styles
- `src/PowerBIConfig.example.ts` - PowerBI configuration examples
- `POWERBI_INTEGRATION.md` - Detailed integration documentation
- `QUICKSTART_POWERBI.ts` - Quick start guide

## 🚀 Quick Start

### 1. Install Dependencies

```powershell
npm install
```

### 2. Configure PowerBI

Add PowerBI configuration in `Window.tsx`. Find the `_onStreamStarted` method and add:

```typescript
private _onStreamStarted(): void {
    this._pollForKitReady();
    
    // Add PowerBI configuration
    const powerBIConfig: PowerBIConfig = {
        embedUrl: 'YOUR_POWERBI_EMBED_URL',
        accessToken: 'YOUR_ACCESS_TOKEN',
        embedId: 'YOUR_REPORT_ID',
    };
    
    this._setPowerBIConfig(powerBIConfig);
}
```

### 3. Run Project

```powershell
npm run dev
```

## 🎯 Main Features

### ✅ Overlay Display
- PowerBI report appears as a floating window overlaid on the Omniverse 3D view
- Does not affect existing Omniverse Streaming functionality
- Supports opacity adjustment

### ✅ Show/Hide Toggle
- Control PowerBI report visibility via button
- Button location: Top right corner of the interface
- State maintained in component state

### ✅ Customizable Position and Size
- Default position: Top right corner
- Default size: 500px × 400px
- Customizable via code

### ✅ Full PowerBI Features
- Supports interactive reports
- Supports filters and slicers
- Supports report navigation
- Supports fullscreen mode

## 📝 Usage Examples

### Basic Usage

```typescript
// In Window.tsx
import { PowerBIConfig } from './PowerBIReport';

// Set configuration
const config: PowerBIConfig = {
    embedUrl: 'https://app.powerbi.com/reportEmbed?reportId=abc123',
    accessToken: 'eyJ0eXAiOiJKV1Qi...',
    embedId: 'abc123',
};

this._setPowerBIConfig(config);
```

### Custom Styling

```typescript
<PowerBIReport
    config={this.state.powerBIConfig}
    visible={this.state.showPowerBI}
    opacity={0.9}              // Adjust opacity
    width="600px"              // Adjust width
    height="500px"             // Adjust height
    position={{
        top: '100px',          // Adjust position
        right: '350px'
    }}
/>
```

### Dynamic Loading

```typescript
// Dynamically load configuration from API
async loadPowerBIConfig() {
    const response = await fetch('/api/powerbi/config');
    const config = await response.json();
    this._setPowerBIConfig(config);
}
```

## 🔐 Security Recommendations

⚠️ **Important**: Do not hardcode Access Tokens in frontend code

Recommended approach:
1. Generate PowerBI Embed Token in backend API
2. Frontend requests configuration via API
3. Implement automatic token refresh mechanism

Backend example (Node.js):
```javascript
app.get('/api/powerbi/config', async (req, res) => {
    const token = await generatePowerBIToken();
    res.json({
        embedUrl: process.env.POWERBI_EMBED_URL,
        accessToken: token,
        embedId: process.env.POWERBI_REPORT_ID
    });
});
```

## 📚 Getting PowerBI Credentials

### Method 1: Using PowerBI Service

1. Login to [PowerBI Service](https://app.powerbi.com)
2. Open your report
3. Click **File** → **Embed report** → **Website or portal**
4. Copy the embed URL

### Method 2: Using Azure AD

1. Register application in Azure Portal
2. Configure PowerBI API permissions
3. Use MSAL to obtain Access Token
4. Call PowerBI REST API to generate Embed Token

Detailed documentation:
- [PowerBI Embedded Analytics](https://learn.microsoft.com/en-us/power-bi/developer/embedded/)
- [Generate Embed Token](https://learn.microsoft.com/en-us/rest/api/power-bi/embed-token)

## 🎨 Interface Controls

### Toggle Button
- Location: Top right corner of Omniverse view
- Text: Displays "Show PowerBI" or "Hide PowerBI"
- Style: Blue button with shadow effect

### PowerBI Window
- Default opacity: 95%
- Rounded corners: 8px
- Shadow effect: Enhances visual hierarchy
- Resizable: Supports manual drag-to-resize

## 🔧 Configuration Options

```typescript
interface PowerBIConfig {
    embedUrl: string;        // PowerBI report embed URL
    accessToken: string;     // Access token
    embedId: string;         // Report ID
    tokenType?: TokenType;   // Token type (default: Embed)
    reportMode?: string;     // Report mode
}
```

## 📖 Additional Resources

- [PowerBI Integration Guide](./POWERBI_INTEGRATION.md) - Complete integration documentation
- [Quick Start Guide](./QUICKSTART_POWERBI.ts) - Quick start code examples
- [Config Examples](./src/PowerBIConfig.example.ts) - Configuration examples

## 🐛 Troubleshooting

### PowerBI Report Not Displaying
1. Check if Access Token is valid
2. Verify Embed URL is correct
3. Check browser console for error messages
4. Confirm CORS settings allow embedding

### Report Loading Slowly
1. Large PowerBI reports take time to load
2. Consider loading PowerBI after Streaming is fully started
3. Optimize PowerBI report performance

### Token Expiration
1. PowerBI Tokens typically expire after 1 hour
2. Implement token refresh mechanism
3. Monitor token expiration events and reload

## 📄 License

Follows the project's original license (LicenseRef-NvidiaProprietary)
