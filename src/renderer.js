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

const WALLPAPER_STYLE_ID = 'qq-telegram-wallpaper-image';
const NATIVE_CONFLICTING_SETTINGS = Object.freeze([
    'super-palette',
    'appearance',
    'topbar-tools',
    'personalized',
    'transparency',
]);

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

    const wallpaperState = {
        loadedPath: '',
        dataUrl: '',
        requestSeq: 0,
        listeners: new Set(),
    };

    const removeWallpaperStyle = () => {
        document.getElementById(WALLPAPER_STYLE_ID)?.remove();
    };

    const applyWallpaperDataStyle = (cfg) => {
        if (!cfg.enabled || cfg.wallpaperMode !== 'image' || !wallpaperState.dataUrl) {
            removeWallpaperStyle();
            return;
        }
        const safeUrl = wallpaperState.dataUrl.replace(/"/g, '%22');
        const isTile = cfg.wallpaperTile === true;
        const blurPx = Number.isFinite(Number(cfg.wallpaperBlur))
            ? Math.max(0, Math.min(20, Number(cfg.wallpaperBlur)))
            : 0;
        const darkenPct = Number.isFinite(Number(cfg.wallpaperNightDarken))
            ? Math.max(0, Math.min(80, Number(cfg.wallpaperNightDarken)))
            : 35;
        const darkenAlpha = (darkenPct / 100).toFixed(2);
        const isAlwaysDark = cfg.themePreset === 'night' || cfg.themePreset === 'tinted';
        const isAlwaysLight = cfg.themePreset === 'day';

        const css = `
html body,
html body[q-theme],
html body.q-theme-tokens-light,
html body.q-theme-tokens-dark {
    --tg-wallpaper-image: url("${safeUrl}");
    --tg-wallpaper-size: ${isTile ? 'auto' : 'cover'};
    --tg-wallpaper-repeat: ${isTile ? 'repeat' : 'no-repeat'};
    --tg-wallpaper-position: center center;
    --tg-wallpaper-blur: ${blurPx}px;
    --tg-wallpaper-darken: ${isAlwaysDark ? darkenAlpha : '0'};
}
${!isAlwaysDark && !isAlwaysLight ? `
html body[q-theme="dark"],
html body.q-theme-tokens-dark {
    --tg-wallpaper-darken: ${darkenAlpha};
}
` : ''}`;

        let styleEl = document.getElementById(WALLPAPER_STYLE_ID);
        if (!styleEl) {
            styleEl = document.createElement('style');
            styleEl.id = WALLPAPER_STYLE_ID;
            document.head.append(styleEl);
        }
        if (styleEl.textContent !== css) {
            styleEl.textContent = css;
        }
    };

    const syncWallpaperImage = async (cfg) => {
        const nextPath = cfg.wallpaperMode === 'image' ? String(cfg.wallpaperImagePath || '').trim() : '';
        if (!nextPath) {
            wallpaperState.loadedPath = '';
            wallpaperState.dataUrl = '';
            applyWallpaperDataStyle(cfg);
            wallpaperState.listeners.forEach((fn) => fn(''));
            return;
        }
        if (nextPath === wallpaperState.loadedPath && wallpaperState.dataUrl) {
            applyWallpaperDataStyle(cfg);
            return;
        }
        if (typeof core.readLocalImage !== 'function') {
            return;
        }
        const seq = ++wallpaperState.requestSeq;
        try {
            const res = await core.readLocalImage(nextPath);
            if (seq !== wallpaperState.requestSeq) return;
            if (res?.ok && res.dataUrl) {
                wallpaperState.loadedPath = nextPath;
                wallpaperState.dataUrl = res.dataUrl;
                applyWallpaperDataStyle(configStore.get());
                wallpaperState.listeners.forEach((fn) => fn(res.dataUrl));
            } else {
                wallpaperState.loadedPath = '';
                wallpaperState.dataUrl = '';
                removeWallpaperStyle();
                wallpaperState.listeners.forEach((fn) => fn(''));
            }
        } catch (err) {
            logger.warn('Failed to load local wallpaper image', err);
        }
    };

    const tgEnhancements = createTgEnhancementsController(configStore);
    const unregisterSettings = registerTelegramSettingsPage(configStore, core, wallpaperState);
    const { WINDOW_KIND_PRESETS } = core.selectors;

    const unregisterTheme = core.registerTheme(PLUGIN_ID, {
        configStore,
        hideNativeSettings: (cfg) =>
            cfg.enabled && cfg.hideNativeConflictingSettings !== false
                ? [...NATIVE_CONFLICTING_SETTINGS]
                : [],
        styles: [
            { id: 'qq-telegram-tokens', kinds: WINDOW_KIND_PRESETS.ALL, build: (cfg) => buildTokensCss(cfg, wallpaperState) },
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
            void syncWallpaperImage(cfg);
            applyWallpaperDataStyle(cfg);
            tgEnhancements.update(cfg, runtimeCtx.windowKind);
        },
        onRouteChange: (_nextInfo, { windowKind, config }) => {
            tgEnhancements.update(config, windowKind);
            tgEnhancements.onRouteChange();
        },
        onDispose: () => {
            wallpaperState.requestSeq += 1;
            wallpaperState.listeners.clear();
            removeWallpaperStyle();
            tgEnhancements.dispose();
        },
    });

    return () => {
        unregisterSettings();
        unregisterTheme();
        removeWallpaperStyle();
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
