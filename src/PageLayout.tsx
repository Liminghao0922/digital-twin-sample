/*
 * SPDX-FileCopyrightText: Copyright (c) 2024 NVIDIA CORPORATION & AFFILIATES. All rights reserved.
 * SPDX-License-Identifier: LicenseRef-NvidiaProprietary
 */

import React, { ReactNode } from 'react';
import { NavigationBar } from './NavigationBar';
import './PageLayout.css';

interface PageLayoutProps {
  children: ReactNode;
}

export const PageLayout: React.FC<PageLayoutProps> = ({ children }) => {
  return (
    <div className="page-layout">
      <NavigationBar />
      <div className="page-content">
        {children}
      </div>
    </div>
  );
};
