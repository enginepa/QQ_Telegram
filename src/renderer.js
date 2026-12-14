/*
 * Copyright (c) 2026 Engine
 * MIT License
 */

import { dom, log, page } from 'clover:renderer';
import { PLUGIN_ID } from './shared/defaults.js';
import { createGuildWebviewStylist } from './renderer/guild-bridge.js';
import { registerTelegramSettingsPage } from './renderer/settings-page.js';
import { createConfigStore } from './renderer/state.js';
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

export default function onLoad() {
    // 绝不向 QQ 截屏独立渲染窗口注入任何样式或脚本
    if (typeof location !== 'undefined' && /screenshot|hiddenwindow|screencapture/i.test(location.href || location.pathname || '')) {
        return () => {};
    }

    let unloaded = false;
    let stopSubscribe = null;
    let stopRouteWatch = null;
    let supportsGuild = false;
    let currentWindowKind = 'other';

    const configStore = createConfigStore();
    const guildStylist = createGuildWebviewStylist();
    const tgEnhancements = createTgEnhancementsController(configStore);

    // 设置页注册在顶层安全执行，非设置窗口仅记录到注册表
    const unregisterSettings = registerTelegramSettingsPage(configStore);

    const styleTokens = dom.injectStyle('', { id: 'qq-telegram-tokens' });
    const styleControls = dom.injectStyle('', { id: 'qq-telegram-controls' });
    const styleMainShell = dom.injectStyle('', {
        id: 'qq-telegram-main-shell',
        kinds: ['main', 'chat'],
    });
    const styleChat = dom.injectStyle('', {
        id: 'qq-telegram-chat',
        kinds: ['main', 'chat', 'record', 'other'],
    });
    const styleProfileAndContacts = dom.injectStyle('', {
        id: 'qq-telegram-profile-contacts',
        kinds: ['main', 'chat', 'profile', 'other'],
    });
    const styleMediaAndDialogs = dom.injectStyle('', {
        id: 'qq-telegram-media-dialogs',
        kinds: ['main', 'chat', 'record', 'profile', 'setting', 'other'],
    });
    const styleSettings = dom.injectStyle('', {
        id: 'qq-telegram-settings',
        kinds: ['setting'],
    });
    const styleLogin = dom.injectStyle('', {
        id: 'qq-telegram-login',
        kinds: ['login'],
    });
    const styleDenoise = dom.injectStyle('', {
        id: 'qq-telegram-denoise',
        kinds: ['main', 'chat', 'record', 'profile', 'other'],
    });
    const styleTgEnhancements = dom.injectStyle('', {
        id: 'qq-telegram-enhancements',
        kinds: ['main', 'chat', 'record', 'other'],
    });

    const applyAll = (cfg) => {
        if (unloaded) return;

        styleTokens.update(buildTokensCss(cfg));
        styleControls.update(buildControlsCss(cfg));
        styleMainShell.update(buildMainShellCss(cfg));
        styleChat.update(buildChatCss(cfg));
        styleProfileAndContacts.update(buildProfileAndContactsCss(cfg));
        styleMediaAndDialogs.update(buildMediaAndDialogsCss(cfg));
        styleSettings.update(buildSettingsCss(cfg));
        styleLogin.update(buildLoginCss(cfg));
        styleDenoise.update(buildDenoiseCss(cfg));
        styleTgEnhancements.update(buildTgEnhancementsCss(cfg));
        if (supportsGuild) {
            guildStylist.update(buildGuildCss(cfg));
        }
        tgEnhancements.update(cfg, currentWindowKind);
    };

    const cleanupAll = () => {
        if (unloaded) return;
        unloaded = true;
        stopRouteWatch?.();
        stopRouteWatch = null;
        stopSubscribe?.();
        stopSubscribe = null;
        unregisterSettings();
        tgEnhancements.dispose();
        guildStylist.dispose();
        styleTgEnhancements();
        styleDenoise();
        styleLogin();
        styleSettings();
        styleMediaAndDialogs();
        styleProfileAndContacts();
        styleChat();
        styleMainShell();
        styleControls();
        styleTokens();
        configStore.dispose();
        logger.info('QQ_Telegram renderer unloaded cleanly');
    };

    // 非阻塞等待页面脱离 /blank 预热池，确保任意阶段卸载都能立即回收全部资源
    void (async () => {
        try {
            const info = await page.whenReady();
            if (unloaded) return;
            currentWindowKind = info.kind || 'other';
            supportsGuild = currentWindowKind === 'main' || currentWindowKind === 'guild';

            const initialCfg = await configStore.load();
            if (unloaded) return;

            applyAll(initialCfg);
            stopSubscribe = configStore.subscribe(applyAll);
            stopRouteWatch = page.onRouteChange(
                (nextInfo) => {
                    const nextKind = nextInfo?.kind || currentWindowKind;
                    if (nextKind !== currentWindowKind) {
                        currentWindowKind = nextKind;
                        supportsGuild = currentWindowKind === 'main' || currentWindowKind === 'guild';
                        tgEnhancements.update(configStore.get(), currentWindowKind);
                    } else {
                        tgEnhancements.onRouteChange();
                    }
                },
                { immediate: false },
            );

            logger.info(`QQ_Telegram renderer ready on kind=${info.kind}, route=${info.route}`);
        } catch (err) {
            logger.error(`QQ_Telegram renderer init failed: ${err?.message ?? String(err)}`);
        }
    })();

    return cleanupAll;
}
