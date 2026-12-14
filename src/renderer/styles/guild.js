/*
 * Copyright (c) 2026 Engine
 * MIT License
 */

import { buildTokensCss } from './tokens.js';

/**
 * 腾讯频道独立 <webview id="guild_web"> 的 Telegram 极简样式。
 * 通过 webview.insertCSS() 注入，热卸载时由 removeInsertedCSS() 回收。
 * @param {import('../../shared/defaults.js').DEFAULT_CONFIG} config
 * @returns {string}
 */
export function buildGuildCss(config) {
    if (!config.enabled || (!config.sidebarStyle && !config.recentListStyle && !config.chatBubbleStyle)) {
        return '';
    }

    const tokensCss = buildTokensCss(config);

    return `${tokensCss}

html,
body,
body .app,
body .layout,
body .default-layout-content,
body .app-guild,
body .app-main,
body .explore-page {
    background-color: var(--tg-bg-chat) !important;
    color: var(--tg-text-primary);
}

body .app-aside {
    background-color: var(--tg-bg-list) !important;
    border-right: 1px solid var(--tg-border) !important;
}

body .app-aside .search-wrapper {
    border-radius: var(--tg-pill-radius) !important;
    background-color: var(--tg-bg-input) !important;
    border: 1px solid transparent !important;
}

body .app-aside .search-wrapper:focus-within {
    border-color: var(--tg-accent) !important;
}

body .app-aside .search-wrapper input {
    color: var(--tg-text-primary) !important;
}

body .app-aside .menu-item,
body .app-aside .guild-item,
body .app-aside .router-link {
    border-radius: var(--tg-list-item-radius) !important;
    transition: background-color 0.12s ease;
}

body .app-aside .menu-item:hover,
body .app-aside .guild-item:hover {
    background-color: var(--tg-bg-hover) !important;
}

body .app-aside .menu-item-active,
body .app-aside .guild-item-active,
body .app-aside .guild-item.active,
body .app-aside .router-link-active {
    background-color: var(--tg-bg-active-row) !important;
    color: var(--tg-active-row-text) !important;
}

body .app-aside .avatar,
body .app-main .guild-header__avatar,
body .app-main .guild-header__avatar img,
body .app-main .avatar,
body .app-main .avatar img {
    border-radius: var(--tg-avatar-radius) !important;
}

body .divider,
body .section-divider {
    background-color: var(--tg-divider) !important;
}

body .q-context-menu,
body .q-popover,
body .g-float-card {
    border-radius: var(--tg-card-radius) !important;
    background-color: var(--tg-bg-elevated) !important;
    border: 1px solid var(--tg-border-strong) !important;
    box-shadow: var(--tg-shadow-menu) !important;
}

::-webkit-scrollbar {
    width: 6px !important;
    height: 6px !important;
    background: transparent !important;
}

::-webkit-scrollbar-track {
    background: transparent !important;
}

::-webkit-scrollbar-thumb {
    border-radius: 999px !important;
    background-color: var(--tg-scroll-thumb) !important;
}

::-webkit-scrollbar-thumb:hover {
    background-color: var(--tg-scroll-thumb-hover) !important;
}
`;
}
