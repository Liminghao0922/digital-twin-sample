/*
 * SPDX-FileCopyrightText: Copyright (c) 2024 NVIDIA CORPORATION & AFFILIATES. All rights reserved.
 * SPDX-License-Identifier: LicenseRef-NvidiaProprietary
 */

import 'bootstrap/dist/css/bootstrap.min.css';
import { MsalProvider } from '@azure/msal-react';
import { Provider } from 'react-redux';
import { store } from './state/store';
import { msalInstance } from './authConfig';
import { PageLayout } from './PageLayout';
import MainContent from './MainContent';
import './App.css';

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <MsalProvider instance={msalInstance}>
        <PageLayout>
          <MainContent />
        </PageLayout>
      </MsalProvider>
    </Provider>
  );
};

export default App;
