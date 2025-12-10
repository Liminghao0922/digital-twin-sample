/*
 * SPDX-FileCopyrightText: Copyright (c) 2024 NVIDIA CORPORATION & AFFILIATES. All rights reserved.
 * SPDX-License-Identifier: LicenseRef-NvidiaProprietary
 */

import { configureStore } from '@reduxjs/toolkit';
import selectionReducer from './slice/selectionSlice';
import streamingReducer from './slice/streamingSlice';
import powerbiReducer from './slice/powerbiSlice';

export const store = configureStore({
  reducer: {
    selection: selectionReducer,
    streaming: streamingReducer,
    powerbi: powerbiReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
