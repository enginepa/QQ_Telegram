/*
 * Copyright (c) 2026 Engine
 * MIT License
 */

import { bridge, log } from 'clover:renderer';
import {
    CONFIG_CHANNEL,
    DEFAULT_CONFIG,
    PLUGIN_ID,
    normalizeConfig,
} from '../shared/defaults.js';

const logger = log(PLUGIN_ID);

/**
 * 创建跨窗口实时同步的插件配置控制器。
 */
export function createConfigStore() {
    const api = bridge.plugin(PLUGIN_ID);
    const listeners = new Set();
    let current = { ...DEFAULT_CONFIG };
    let disposed = false;

    let channel = null;
    try {
        if (typeof BroadcastChannel === 'function') {
            channel = new BroadcastChannel(CONFIG_CHANNEL);
        }
    } catch {
        channel = null;
    }

    const notify = (next) => {
        current = normalizeConfig(next);
        for (const fn of listeners) {
            try {
                fn(current);
            } catch (err) {
                logger.warn(`config listener error: ${err?.message ?? String(err)}`);
            }
        }
    };

    const onBroadcast = (event) => {
        if (disposed || !event?.data || event.data.type !== 'config-update') return;
        notify(event.data.config);
    };

    if (channel) {
        channel.addEventListener('message', onBroadcast);
    }

    const syncFromMain = async () => {
        if (disposed) return current;
        try {
            const remote = await api.call('getConfig');
            notify(remote);
        } catch (err) {
            logger.warn(`getConfig failed: ${err?.message ?? String(err)}`);
        }
        return current;
    };

    const onWindowFocus = () => {
        void syncFromMain();
    };
    window.addEventListener('focus', onWindowFocus);

    const broadcastUpdate = (next) => {
        if (!channel || disposed) return;
        try {
            channel.postMessage({ type: 'config-update', config: next });
        } catch {
            // 忽略频道已关闭时的偶发异常
        }
    };

    return {
        get() {
            return current;
        },
        async load() {
            return syncFromMain();
        },
        async patch(partial) {
            const next = normalizeConfig(await api.call('patchConfig', partial));
            notify(next);
            broadcastUpdate(next);
            return next;
        },
        async reset() {
            const next = normalizeConfig(await api.call('resetConfig'));
            notify(next);
            broadcastUpdate(next);
            return next;
        },
        async getMeta() {
            return api.call('getMeta');
        },
        subscribe(listener, immediate = false) {
            listeners.add(listener);
            if (immediate) {
                listener(current);
            }
            return () => listeners.delete(listener);
        },
        dispose() {
            disposed = true;
            listeners.clear();
            window.removeEventListener('focus', onWindowFocus);
            if (channel) {
                channel.removeEventListener('message', onBroadcast);
                channel.close();
                channel = null;
            }
        },
    };
}
