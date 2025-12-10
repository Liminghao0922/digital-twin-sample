# Omniverse + PowerBI Integration Application

A refactored application based on rti-web architecture, integrating NVIDIA Omniverse Streaming and Microsoft PowerBI with Azure AD authentication support.

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and fill in your configuration:

```bash
cp .env.example .env
```

Edit the `.env` file:

```env
# Azure AD Configuration
VITE_MSAL_CLIENT_ID=your-azure-ad-client-id
VITE_MSAL_AUTHORITY=https://login.microsoftonline.com/your-tenant-id
VITE_MSAL_REDIRECT_URI=http://localhost:5173

# PowerBI Configuration
VITE_POWERBI_WORKSPACE_ID=your-workspace-id
VITE_POWERBI_REPORT_ID=your-report-id
VITE_POWERBI_EMBED_URL=https://app.powerbi.com/reportEmbed
VITE_POWERBI_API_URL=https://api.powerbi.com
VITE_POWERBI_REQUEST_SCOPE=https://analysis.windows.net/powerbi/api/.default

# PowerBI Visualization Interaction Configuration (Optional)
VITE_POWERBI_VISUAL_ID=your-slicer-visual-id
VITE_POWERBI_TABLE_NAME=your-table-name
VITE_POWERBI_TABLE_COLUMN_NAME=your-column-name
VITE_POWERBI_BASIC_FILTER_SCHEMA=http://powerbi.com/product/schema#basic
```

### 3. Run Application

```bash
npm run dev
```

The application will start at http://localhost:5173

## Main Features

### ✅ Azure AD Authentication
- Uses Microsoft Authentication Library (MSAL) for Azure AD authentication
- Login/Logout functionality
- Automatically acquires PowerBI access tokens

### ✅ PowerBI Report Embedding
- Supports interactive PowerBI reports
- Secure access based on Azure AD tokens
- Supports Slicer and filter interactions
- Report state management (Redux)

### ✅ Omniverse Streaming
- Retains original Omniverse WebRTC Streaming functionality
- Side-by-side display with PowerBI

### ✅ Responsive Layout
- PowerBI and Omniverse views displayed side by side
- Automatically switches to top-bottom layout on mobile devices

## Architecture Overview

### Removed Dependencies
- ❌ Azure Event Hubs
- ❌ Azure Blob Storage
- ❌ Azure EventHubs Checkpoint Store

### New Features
- ✅ MSAL Authentication
- ✅ Redux State Management
- ✅ Environment Variable Configuration
- ✅ Simplified Architecture (no backend service required)

## File Structure

```
src/
├── authConfig.ts              # Azure AD/MSAL configuration
├── state/                     # Redux state management
│   ├── store.ts              # Redux store
│   └── slice/                # Redux slices
│       ├── selectionSlice.ts
│       ├── streamingSlice.ts
│       └── powerbiSlice.ts
├── NavigationBar.tsx          # Navigation bar (login/logout)
├── PageLayout.tsx             # Page layout
├── MainContent.tsx            # Main content area
├── PowerBIReport.tsx          # PowerBI report component
├── AppNew.tsx                 # New application entry point
└── Window.tsx                 # Omniverse Streaming window
```

## Configure Azure AD

1. Register an application in Azure Portal
2. Configure redirect URI: `http://localhost:5173`
3. Add PowerBI API permissions:
   - `https://analysis.windows.net/powerbi/api/.default`
4. Copy Client ID and Tenant ID to `.env`

## Configure PowerBI

1. Login to PowerBI Service
2. Find the report you want to embed
3. Get Workspace ID and Report ID
4. Configure in `.env` file

## Troubleshooting

### Authentication Failure
- Check if Azure AD configuration is correct
- Confirm redirect URI configuration matches
- Check browser console for error messages

### PowerBI Report Not Displaying
- Confirm you are logged into Azure AD
- Check if PowerBI configuration is correct
- Confirm Azure AD application has PowerBI API permissions

### Environment Variables Not Taking Effect
- Ensure `.env` file is in the project root directory
- Restart the development server

## Development

### Build Production Version
```bash
npm run build
```

### Preview Production Version
```bash
npm run preview
```

## License

Follows NVIDIA Proprietary License
