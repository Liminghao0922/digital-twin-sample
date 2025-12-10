/*
 * SPDX-FileCopyrightText: Copyright (c) 2024 NVIDIA CORPORATION & AFFILIATES. All rights reserved.
 * SPDX-License-Identifier: LicenseRef-NvidiaProprietary
 */

import React from 'react';
import { AuthenticatedTemplate, UnauthenticatedTemplate } from '@azure/msal-react';
import PowerBIReport from './PowerBIReport';
import Window from './Window';
import './MainContent.css';

const MainContent: React.FC = () => {
  return (
    <div className="main-content-wrapper">
      <AuthenticatedTemplate>
        <div className="content-layout">
          {/* Left side: PowerBI Report */}
          <div className="powerbi-container">
            <PowerBIReport />
          </div>
          
          {/* Right side: Omniverse Streaming */}
          <div className="streaming-container">
            <Window 
              sessionId=""
              backendUrl=""
              signalingserver=""
              signalingport={0}
              mediaserver=""
              mediaport={0}
              accessToken=""
              onStreamFailed={() => console.log('Stream failed')}
            />
          </div>
        </div>
      </AuthenticatedTemplate>
      
      <UnauthenticatedTemplate>
        <div className="login-message">
          <h2>Welcome to Omniverse + PowerBI Viewer</h2>
          <p>Please login with your Azure AD account to access the application.</p>
        </div>
      </UnauthenticatedTemplate>
    </div>
  );
};

export default MainContent;
