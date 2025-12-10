/*
 * SPDX-FileCopyrightText: Copyright (c) 2024 NVIDIA CORPORATION & AFFILIATES. All rights reserved.
 * SPDX-License-Identifier: LicenseRef-NvidiaProprietary
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SelectionState {
  assetIds: string[];
}

const initialState: SelectionState = {
  assetIds: [],
};

const selectionSlice = createSlice({
  name: 'selection',
  initialState,
  reducers: {
    setSelection: (state, action: PayloadAction<string[]>) => {
      state.assetIds = action.payload;
    },
    addSelection: (state, action: PayloadAction<string>) => {
      if (!state.assetIds.includes(action.payload)) {
        state.assetIds.push(action.payload);
      }
    },
    removeSelection: (state, action: PayloadAction<string>) => {
      state.assetIds = state.assetIds.filter(id => id !== action.payload);
    },
    clearSelection: (state) => {
      state.assetIds = [];
    },
  },
});

export const { setSelection, addSelection, removeSelection, clearSelection } = selectionSlice.actions;
export default selectionSlice.reducer;
