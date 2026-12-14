/*
 * Copyright (c) 2026 Engine
 * MIT License
 */

import { log } from 'clover:renderer';
import {
    CONFIG_CHANNEL,
    DEFAULT_CONFIG,
    PLUGIN_ID,
    normalizeConfig,
} from './shared/defaults.js';
import { registerTelegramSettingsPage } from './renderer/settings-page.js';
import { createTgEnhancementsController } from './renderer/tg-enhancements.js';
import { buildChatCss } from './renderer/styles/chat.js';
import { buildControlsCss } from './renderer/styles/controls.js';
import { buildDenoiseCss } from './renderer/styles/denoise.js';
import { buildGuildCss } from './renderer/styles/guild.js';
import { buildMainShellCss } from './renderer/styles/main-shell.js';
import { buildMediaAndDialogsCss } from './renderer/styles/media-and-dialogs.js';
import { buildProfileAndContactsCss } from './renderer/styles/profile-and-contacts.js';
import { buildLoginCss, buildSettingsCss } from './renderer/styles/settings-and-login.js';
import { buildTgEnhancementsCss } from './renderer/styles/tg-enhancements-css.js';
import { buildTokensCss } from './renderer/styles/tokens.js';

const logger = log(PLUGIN_ID);

function mountWithThemeCore(core) {
    if (core.isExcludedRendererUrl(globalThis.location?.href)) {
        return () => {};
    }

    const configStore = core.createConfigStore({
        pluginId: PLUGIN_ID,
        channelName: CONFIG_CHANNEL,
        defaults: DEFAULT_CONFIG,
        normalizeConfig,
    });
    const tgEnhancements = createTgEnhancementsController(configStore);
    const unregisterSettings = registerTelegramSettingsPage(configStore);
    const { WINDOW_KIND_PRESETS } = core.selectors;

    const unregisterTheme = core.registerTheme(PLUGIN_ID, {
        configStore,
        styles: [
            { id: 'qq-telegram-tokens', kinds: WINDOW_KIND_PRESETS.ALL, build: buildTokensCss },
            { id: 'qq-telegram-controls', kinds: WINDOW_KIND_PRESETS.ALL, build: buildControlsCss },
            { id: 'qq-telegram-main-shell', kinds: WINDOW_KIND_PRESETS.MAIN_SHELL, build: buildMainShellCss },
            { id: 'qq-telegram-chat', kinds: WINDOW_KIND_PRESETS.CHAT, build: buildChatCss },
            { id: 'qq-telegram-profile-contacts', kinds: WINDOW_KIND_PRESETS.PROFILE_CONTACTS, build: buildProfileAndContactsCss },
            { id: 'qq-telegram-media-dialogs', kinds: WINDOW_KIND_PRESETS.MEDIA_DIALOGS, build: buildMediaAndDialogsCss },
            { id: 'qq-telegram-settings', kinds: WINDOW_KIND_PRESETS.SETTINGS, build: buildSettingsCss },
            { id: 'qq-telegram-login', kinds: WINDOW_KIND_PRESETS.LOGIN, build: buildLoginCss },
            { id: 'qq-telegram-denoise', kinds: WINDOW_KIND_PRESETS.PROFILE_CONTACTS.concat(['record']), build: buildDenoiseCss },
            { id: 'qq-telegram-enhancements', kinds: WINDOW_KIND_PRESETS.CHAT, build: buildTgEnhancementsCss },
        ],
        guildCss: (cfg) => buildGuildCss(cfg),
        onApply: (cfg, runtimeCtx) => {
            tgEnhancements.update(cfg, runtimeCtx.windowKind);
        },
        onRouteChange: (_nextInfo, { windowKind, config }) => {
            tgEnhancements.update(config, windowKind);
            tgEnhancements.onRouteChange();
        },
        onDispose: () => {
            tgEnhancements.dispose();
        },
    });

    return () => {
        unregisterSettings();
        unregisterTheme();
        configStore.dispose();
        logger.info('QQ_Telegram renderer unloaded cleanly');
    };
}

export default function onLoad() {
    let unloaded = false;
    let mountedCleanup = null;
    let pollTimer = null;

    const stopWaiting = () => {
        if (pollTimer !== null) {
            clearInterval(pollTimer);
            pollTimer = null;
        }
        window.removeEventListener('clover:themecore:ready', tryMount);
    };

    const tryMount = () => {
        if (unloaded || mountedCleanup) return;
        const core = globalThis.__cloverThemeCore;
        if (!core) return;
        stopWaiting();
        mountedCleanup = mountWithThemeCore(core);
    };

    tryMount();
    if (!mountedCleanup) {
        window.addEventListener('clover:themecore:ready', tryMount);
        let ticks = 0;
        pollTimer = setInterval(() => {
            ticks += 1;
            tryMount();
            if (!mountedCleanup && ticks >= 300) {
                stopWaiting();
                logger.error('ThemeCore is required but not loaded');
            }
        }, 50);
    }

    return () => {
        unloaded = true;
        stopWaiting();
        mountedCleanup?.();
        mountedCleanup = null;
    };
}
