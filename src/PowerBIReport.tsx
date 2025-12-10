/*
 * SPDX-FileCopyrightText: Copyright (c) 2024 NVIDIA CORPORATION & AFFILIATES. All rights reserved.
 * SPDX-License-Identifier: LicenseRef-NvidiaProprietary
 *
 * NVIDIA CORPORATION, its affiliates and licensors retain all intellectual
 * property and proprietary rights in and to this material, related
 * documentation and any modifications thereto. Any use, reproduction,
 * disclosure or distribution of this material and related documentation
 * without an express license agreement from NVIDIA CORPORATION or
 * its affiliates is strictly prohibited.
 */

import React, { useEffect, useState } from "react";
import { useMsal, useIsAuthenticated } from '@azure/msal-react';
import { models, Report } from 'powerbi-client';
import { PowerBIEmbed } from 'powerbi-client-react';
import { setSelection } from './state/slice/selectionSlice';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from "./state/store";
import './PowerBIReport.css';

declare global {
  interface Window {
    report: Report | undefined;
  }
}

const PowerBIReport: React.FC = () => {
  const dispatch: AppDispatch = useDispatch();
  const [isBusy, setBusy] = useState(true);
  const { instance, accounts } = useMsal();
  const isAuthenticated = useIsAuthenticated();
  const [token, setTokenVal] = useState<string | undefined>();
  const assetIds = useSelector((state: RootState) => state.selection.assetIds);

  const activeAccount = accounts.length > 0 ? accounts[0] : null;

  const setPowerBIEmbeddedToken = async () => {
    if (!activeAccount) {
      setBusy(false);
      return;
    }

    const request = {
      scopes: [import.meta.env.VITE_POWERBI_REQUEST_SCOPE || "https://analysis.windows.net/powerbi/api/.default"],
      account: activeAccount
    };

    try {
      const authResult = await instance.acquireTokenSilent(request);
      setTokenVal(authResult.accessToken);
      setBusy(false);
    } catch (error) {
      console.error('Failed to acquire PowerBI token:', error);
      setBusy(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated && activeAccount) {
      setBusy(true);
      setPowerBIEmbeddedToken();
    } else {
      setBusy(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, activeAccount]);

  const handleSetSelection = (assetId: string) => {
    let updatedSelection;

    if (assetIds.includes(assetId)) {
      updatedSelection = assetIds.filter(id => id !== assetId);
    } else {
      updatedSelection = [...assetIds, assetId];
    }
    dispatch(setSelection(updatedSelection));
  };

  const basicFilter: models.IBasicFilter = {
    $schema: import.meta.env.VITE_POWERBI_BASIC_FILTER_SCHEMA || "http://powerbi.com/product/schema#basic",
    target: {
      table: import.meta.env.VITE_POWERBI_TABLE_NAME || "",
      column: import.meta.env.VITE_POWERBI_TABLE_COLUMN_NAME || ""
    },
    operator: "In",
    values: assetIds,
    filterType: models.FilterType.Basic
  };

  const setSlicer = () => {
    if (window.report) {
      let report: Report = window.report;
      report.getPages().then(pages => {
        pages[0].getVisuals().then(visuals => {
          for (let visual of visuals) {
            if (visual.type === 'slicer' && visual.name === import.meta.env.VITE_POWERBI_VISUAL_ID) {
              if (basicFilter.values.length > 0) {
                visual.setSlicerState({ 'filters': [basicFilter] });
              } else {
                visual.setSlicerState({ 'filters': [] });
              }
            }
          }
        });
      });
      return "";
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="powerbi-report-container">
        <div className="powerbi-login-message">
          <p>Please login to view PowerBI reports</p>
        </div>
      </div>
    );
  }

  return (
    <div className="powerbi-report-container">
      {setSlicer()}
      {isBusy ? (
        <div className="powerbi-loading">Loading PowerBI Report...</div>
      ) : (
        <PowerBIEmbed
          embedConfig={{
            type: 'report',
            id: import.meta.env.VITE_POWERBI_REPORT_ID || "",
            embedUrl: import.meta.env.VITE_POWERBI_EMBED_URL || "",
            accessToken: token || '',
            tokenType: models.TokenType.Aad,
            settings: {
              panes: {
                filters: {
                  expanded: false,
                  visible: false
                },
                pageNavigation: {
                  visible: false
                }
              },
              background: models.BackgroundType.Transparent,
            }
          }}
          eventHandlers={
            new Map([
              ['loaded', function () {
                setSlicer();
                let report: Report = window.report!;
                report?.on('visualClicked', async function () {
                  const pages = await report?.getPages();
                  const visuals = await pages?.[0].getVisuals();
                  if (visuals) {
                    for (let visual of visuals) {
                      if (visual.type === 'slicer' && visual.name === import.meta.env.VITE_POWERBI_VISUAL_ID) {
                        const state = await visual.getSlicerState();
                        if (state.filters.length > 0) {
                          let filter = state.filters[0] as models.IBasicFilter;
                          filter.values.forEach(val => {
                            let v = val as string;
                            console.log(visual.name + " " + v);
                            handleSetSelection(v);
                          });
                        }
                      }
                    }
                  }
                });
              }],
              ['rendered', function () {
                console.log('PowerBI Report rendered');
              }],
              ['error', function (event: any) {
                console.error('PowerBI Report error:', event.detail);
              }],
            ])
          }
          cssClassName="powerbi-embed"
          getEmbeddedComponent={(embeddedReport) => {
            window.report = embeddedReport as Report;
          }}
        />
      )}
    </div>
  );
};

export default PowerBIReport;
