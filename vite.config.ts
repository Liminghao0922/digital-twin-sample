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
import { defineConfig, loadEnv } from "vite";
import { viteExternalsPlugin } from 'vite-plugin-externals';
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default ({ mode }: { mode: string }) => {
    const env = loadEnv(mode, process.cwd(), '')

    return defineConfig({
        plugins: [
            react(),
            viteExternalsPlugin({
                GFN: 'GFN'
            }),
        ],
        define: {
            'process.env': {},
            'process.env.MSAL_CLIENT_ID': JSON.stringify(env.VITE_MSAL_CLIENT_ID),
            'process.env.MSAL_AUTHORITY': JSON.stringify(env.VITE_MSAL_AUTHORITY),
            'process.env.MSAL_REDIRECT_URI': JSON.stringify(env.VITE_MSAL_REDIRECT_URI || 'http://localhost:5173'),
            'process.env.POWERBI_WORKSPACE_ID': JSON.stringify(env.VITE_POWERBI_WORKSPACE_ID),
            'process.env.POWERBI_REPORT_ID': JSON.stringify(env.VITE_POWERBI_REPORT_ID),
            'process.env.POWERBI_EMBED_URL': JSON.stringify(env.VITE_POWERBI_EMBED_URL),
            'process.env.POWERBI_API_URL': JSON.stringify(env.VITE_POWERBI_API_URL || 'https://api.powerbi.com'),
            'process.env.POWERBI_REQUEST_SCOPE': JSON.stringify(env.VITE_POWERBI_REQUEST_SCOPE),
            'process.env.POWERBI_VISUAL_ID': JSON.stringify(env.VITE_POWERBI_VISUAL_ID),
            'process.env.POWERBI_TABLE_NAME': JSON.stringify(env.VITE_POWERBI_TABLE_NAME),
            'process.env.POWERBI_TABLE_COLUMN_NAME': JSON.stringify(env.VITE_POWERBI_TABLE_COLUMN_NAME),
            'process.env.POWERBI_BASIC_FILTER_SCHEMA': JSON.stringify(env.VITE_POWERBI_BASIC_FILTER_SCHEMA),
            'process.env.ENABLE_STREAMING': JSON.stringify(env.VITE_ENABLE_STREAMING === 'true'),
        }
    })
};
