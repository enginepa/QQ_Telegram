/*
 * Copyright (c) 2026 Engine
 * MIT License
 */

import { definePlugin } from '@clovernt/sdk';
import {
    DEFAULT_CONFIG,
    PLUGIN_META,
    normalizeConfig,
    sanitizeConfigPatch,
} from './shared/defaults.js';

export default definePlugin({
    onLoad(ctx) {
        const cfg = ctx.config({ ...DEFAULT_CONFIG });

        const readConfigSnapshot = () => normalizeConfig(cfg.all());

        ctx.bridge.handle(
            'getConfig',
            () => readConfigSnapshot(),
            { exposure: 'renderer' },
        );

        ctx.bridge.handle(
            'patchConfig',
            (rawPatch) => {
                const patch = sanitizeConfigPatch(rawPatch);
                if (Object.keys(patch).length > 0) {
                    cfg.patch(patch);
                }
                return readConfigSnapshot();
            },
            { exposure: 'renderer' },
        );

        ctx.bridge.handle(
            'resetConfig',
            () => {
                cfg.patch({ ...DEFAULT_CONFIG });
                return readConfigSnapshot();
            },
            { exposure: 'renderer' },
        );

        ctx.bridge.handle(
            'getMeta',
            () => ({
                ...PLUGIN_META,
                cloverVersion: ctx.version,
                qqVersion: ctx.qqVersion,
                platform: ctx.env.platform,
                mode: ctx.env.mode,
                hasUI: ctx.env.hasUI,
                configPath: cfg.path,
            }),
            { exposure: 'renderer' },
        );

        ctx.onUnload(() => {
            ctx.logger.info('QQ_Telegram main process unloaded cleanly');
        });

        if (!ctx.env.hasUI) {
            ctx.logger.info('QQ_Telegram loaded in headless mode; renderer UI styling skipped');
            return;
        }

        ctx.logger.info(`QQ_Telegram v${PLUGIN_META.version} loaded`);
    },
});
