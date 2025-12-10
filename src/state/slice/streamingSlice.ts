/*
 * SPDX-FileCopyrightText: Copyright (c) 2024 NVIDIA CORPORATION & AFFILIATES. All rights reserved.
 * SPDX-License-Identifier: LicenseRef-NvidiaProprietary
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface StreamingState {
  enabled: boolean;
  status: string;
  sessionId: string | null;
  isConnected: boolean;
}

const initialState: StreamingState = {
  enabled: false,
  status: 'idle',
  sessionId: null,
  isConnected: false,
};

const streamingSlice = createSlice({
  name: 'streaming',
  initialState,
  reducers: {
    setStreamingEnabled: (state, action: PayloadAction<boolean>) => {
      state.enabled = action.payload;
    },
    setStreamingStatus: (state, action: PayloadAction<string>) => {
      state.status = action.payload;
    },
    setSessionId: (state, action: PayloadAction<string | null>) => {
      state.sessionId = action.payload;
    },
    setIsConnected: (state, action: PayloadAction<boolean>) => {
      state.isConnected = action.payload;
    },
    resetStreaming: (state) => {
      state.status = 'idle';
      state.sessionId = null;
      state.isConnected = false;
    },
  },
});

export const {
  setStreamingEnabled,
  setStreamingStatus,
  setSessionId,
  setIsConnected,
  resetStreaming,
} = streamingSlice.actions;

export default streamingSlice.reducer;
