# PowerBI Report Integration Guide

This project integrates PowerBI Report support, allowing PowerBI reports to be displayed as an overlay on the Omniverse Streaming interface.

## Installation

First, install the newly added dependencies:

```powershell
npm install
```

## PowerBI Report Configuration

To use the PowerBI Report feature, you need to configure the PowerBI embed information in your code.

### Method 1: Configure on Component Mount

Call `_setPowerBIConfig` in the `componentDidMount` or `_onStreamStarted` method of `Window.tsx`:

```typescript
componentDidMount() {
    // Set PowerBI configuration
    const powerBIConfig: PowerBIConfig = {
        embedUrl: 'https://app.powerbi.com/reportEmbed?reportId=YOUR_REPORT_ID&groupId=YOUR_GROUP_ID',
        accessToken: 'YOUR_ACCESS_TOKEN',
        embedId: 'YOUR_REPORT_ID',
        tokenType: models.TokenType.Embed, // or models.TokenType.Aad
    };
    
    this._setPowerBIConfig(powerBIConfig);
}
```

### Method 2: Configure via stream.config.json

You can also add PowerBI configuration in `stream.config.json`:

```json
{
  "source": "stream",
  "stream": {
    "streamServer": "...",
    "appServer": "..."
  },
  "powerbi": {
    "embedUrl": "https://app.powerbi.com/reportEmbed?reportId=YOUR_REPORT_ID&groupId=YOUR_GROUP_ID",
    "embedId": "YOUR_REPORT_ID",
    "accessToken": "YOUR_ACCESS_TOKEN"
  }
}
```

Then read the configuration in the Window.tsx constructor.

## Getting PowerBI Embed Information

### 1. Get Access Token

You need to obtain an access token through Azure AD or PowerBI REST API. Reference:
- [PowerBI Embedded Analytics](https://learn.microsoft.com/en-us/power-bi/developer/embedded/embed-sample-for-customers)
- [Generate Embed Token](https://learn.microsoft.com/en-us/rest/api/power-bi/embed-token/generate-token)

### 2. Get Embed URL and Report ID

- Login to PowerBI Service
- Open the report you want to embed
- Click "File" > "Embed report" > "Publish to web" or use API to get embed URL
- Report ID can be extracted from the URL

## Features

### 1. Overlay Display
PowerBI Report appears as a floating window overlaid on the Omniverse Streaming view.

### 2. Toggle Show/Hide
Click the "Show PowerBI" / "Hide PowerBI" button on the interface to toggle report visibility.

### 3. Customize Position and Size
You can adjust by modifying the PowerBIReport component properties in `Window.tsx`:

```typescript
<PowerBIReport
    config={this.state.powerBIConfig}
    visible={this.state.showPowerBI}
    opacity={0.95}              // Opacity (0-1)
    width="500px"               // Width
    height="400px"              // Height
    position={{
        top: '80px',            // Distance from top
        right: '340px'          // Distance from right
    }}
/>
```

### 4. Resizable
PowerBI Report window supports manual resizing (via CSS resize property).

## Usage Example

```typescript
// Add example configuration in Window.tsx
private _onStreamStarted(): void {
    this._pollForKitReady();
    
    // Configure PowerBI Report
    const powerBIConfig: PowerBIConfig = {
        embedUrl: 'https://app.powerbi.com/reportEmbed?reportId=abc123&groupId=xyz789',
        accessToken: 'eyJ0eXAiOiJKV1QiLCJhbGc...',
        embedId: 'abc123',
    };
    
    this._setPowerBIConfig(powerBIConfig);
}
```

## Development and Debugging

Run development server:

```powershell
npm run dev
```

Build production version:

```powershell
npm run build
```

## Important Notes

1. **Access Token Expiration**: PowerBI access tokens have a time limit and need to be refreshed regularly
2. **CORS Issues**: Ensure PowerBI service allows embedding from your domain
3. **Security**: Do not hardcode sensitive Access Tokens in client-side code; obtain them through backend API
4. **Performance**: PowerBI Report loading may take time; recommend loading after stream initialization

## Additional Resources

- [PowerBI Client React](https://github.com/microsoft/PowerBI-client-react)
- [PowerBI Embedded Documentation](https://learn.microsoft.com/en-us/power-bi/developer/embedded/)
- [PowerBI JavaScript API](https://github.com/microsoft/PowerBI-JavaScript)
