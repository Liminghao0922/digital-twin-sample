/*
 * SPDX-FileCopyrightText: Copyright (c) 2024 NVIDIA CORPORATION & AFFILIATES. All rights reserved.
 * SPDX-License-Identifier: LicenseRef-NvidiaProprietary
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface PowerBIState {
  isLoaded: boolean;
  showReport: boolean;
  reportId: string | null;
}

const initialState: PowerBIState = {
  isLoaded: false,
  showReport: true,
  reportId: null,
};

const powerbiSlice = createSlice({
  name: 'powerbi',
  initialState,
  reducers: {
    setReportLoaded: (state, action: PayloadAction<boolean>) => {
      state.isLoaded = action.payload;
    },
    setShowReport: (state, action: PayloadAction<boolean>) => {
      state.showReport = action.payload;
    },
    setReportId: (state, action: PayloadAction<string | null>) => {
      state.reportId = action.payload;
    },
  },
});

export const { setReportLoaded, setShowReport, setReportId } = powerbiSlice.actions;
export default powerbiSlice.reducer;
