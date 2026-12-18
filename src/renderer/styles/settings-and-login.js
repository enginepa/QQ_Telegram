/*
 * Copyright (c) 2026 Engine
 * MIT License
 */

/**
 * 设置窗口（含 QQ 设置页、CloverNT 设置面板与 QQ_Telegram 专属设置页组件）样式。
 * 作用范围：kinds: ['setting']。
 * @param {import('../../shared/defaults.js').DEFAULT_CONFIG} config
 * @returns {string}
 */
export function buildSettingsCss(config) {
    const customPageStyles = `
/* ==================== QQ_Telegram 专属设置页组件 ==================== */
.qq-tg-page {
    display: flex;
    flex-direction: column;
    gap: 14px;
    padding-bottom: 16px;
    width: 100%;
    min-width: 0;
    max-width: 100%;
    box-sizing: border-box;
    overflow-x: hidden;
}

.qq-tg-hero {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 16px 18px;
    border-radius: 12px;
    background: linear-gradient(135deg, #2AABEE 0%, #229ED9 100%);
    color: #FFFFFF;
}

.qq-tg-hero__badge {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.20);
    color: #FFFFFF;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.qq-tg-hero__title {
    font-size: 18px;
    font-weight: 600;
    line-height: 1.25;
    color: #FFFFFF;
    margin: 0 0 3px 0;
}

.qq-tg-hero__sub {
    font-size: 12px;
    color: rgba(255, 255, 255, 0.86);
    margin: 0;
}

.qq-tg-banner {
    padding: 10px 14px;
    border-radius: 10px;
    font-size: 13px;
    line-height: 1.5;
    border: 1px solid var(--tg-divider, rgba(128, 128, 128, 0.2));
}

.qq-tg-banner--active {
    background-color: var(--tg-accent-soft, rgba(51, 144, 236, 0.12));
    color: var(--tg-text-primary, inherit);
}

.qq-tg-banner--paused {
    background-color: var(--clovernt-warn-bg, rgba(229, 158, 31, 0.14));
    color: var(--tg-text-primary, inherit);
}

.qq-tg-btn-row {
    display: flex;
    gap: 8px;
    align-items: center;
}

.qq-tg-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    height: 32px;
    padding: 0 14px;
    border-radius: 8px;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    border: 1px solid var(--tg-border, rgba(128, 128, 128, 0.25));
    transition: background-color 0.14s ease;
}

.qq-tg-btn--secondary {
    background-color: var(--tg-secondary-bg, rgba(128, 128, 128, 0.12));
    color: var(--tg-secondary-text, inherit);
}

.qq-tg-btn--secondary:hover {
    background-color: var(--tg-secondary-hover, rgba(128, 128, 128, 0.20));
}

.qq-tg-meta {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 12px 14px;
    border-radius: 10px;
    background: var(--tg-bg-recess, rgba(128, 128, 128, 0.08));
}

.qq-tg-meta__item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    font-size: 13px;
    line-height: 1.5;
    border-bottom: 1px solid var(--tg-divider, rgba(128, 128, 128, 0.18));
    padding-bottom: 6px;
}

.qq-tg-meta__item:last-child {
    border-bottom: none;
    padding-bottom: 0;
}

.qq-tg-meta__label {
    opacity: 0.72;
    flex-shrink: 0;
}

.qq-tg-meta__value {
    font-weight: 500;
    text-align: right;
    word-break: break-all;
}

.qq-tg-meta__link {
    color: var(--tg-accent, #3390ec);
    cursor: pointer;
    text-decoration: underline;
    text-underline-offset: 2px;
}

.qq-tg-meta__link:hover {
    opacity: 0.82;
}
`;

    if (!config.enabled || !config.settingsStyle) {
        return customPageStyles;
    }

    return `${customPageStyles}
/* ==================== QQ 原生设置页与 CloverNT 面板适配 ==================== */
body .setting-layout {
    background-color: var(--tg-bg-recess) !important;
}

body .setting-layout .setting-tab,
body.acrylic .setting-layout .setting-tab,
body .setting-layout .nav-bar-wrapper {
    background: var(--tg-bg-list) !important;
    background-color: var(--tg-bg-list) !important;
    border-right: 1px solid var(--tg-border) !important;
}

html body .setting-layout .default-background[class],
html body[q-theme="dark"] .setting-layout .default-background[class],
html body.acrylic[q-platform="win32"][q-theme="dark"][is-base-theme="true"] .default-background[class] {
    background: var(--tg-bg-recess) !important;
    background-image: none !important;
}

body .setting-layout .setting-main {
    background-color: var(--tg-bg-recess) !important;
}

body .setting-title {
    border-bottom: 1px solid var(--tg-divider) !important;
}

body .nav-bar .nav-item {
    border-radius: var(--tg-list-item-radius) !important;
    transition: background-color 0.12s ease;
}

body .nav-bar .nav-item:hover {
    background-color: var(--tg-bg-hover) !important;
}

body .nav-bar .nav-item-active,
body .nav-bar .nav-item-active:hover {
    background-color: var(--tg-bg-active-row) !important;
    color: var(--tg-active-row-text) !important;
}

body .nav-bar .nav-item-active .icon,
body .nav-bar .nav-item-active .name {
    color: var(--tg-active-row-text) !important;
}

/* CloverNT 面板激活时，消除 QQ 原生导航残留的 .nav-item-active 双高亮 */
body .nav-bar .nav-item.nav-item-active:has(~ .nav-item-active),
body .nav-bar .nav-item.nav-item-active:has(~ * .nav-item-active),
body .nav-bar *:has(> .nav-item-active):has(~ * .nav-item-active) > .nav-item-active,
body .nav-bar *:has(> .nav-item-active):has(~ .nav-item-active) > .nav-item-active {
    background-color: transparent !important;
    color: var(--tg-text-primary) !important;
}

body .nav-bar .nav-item.nav-item-active:has(~ .nav-item-active) .icon,
body .nav-bar .nav-item.nav-item-active:has(~ * .nav-item-active) .icon,
body .nav-bar .nav-item.nav-item-active:has(~ .nav-item-active) .name,
body .nav-bar .nav-item.nav-item-active:has(~ * .nav-item-active) .name {
    color: var(--tg-text-primary) !important;
}

body .setting-item-group,
body .setting-main .chat-page,
body .setting-main .panel-main,
body .setting-main .personalized-page,
body .setting-main .topbar-tools-page,
body .setting-main .screen-shot,
body .setting-main .appearance-theme,
body .setting-main .file,
body .setting-main .screenshot-record,
body .setting-main .panel,
body .setting-main .popup .new-msg,
body .setting-main .popup .popup-remind,
body .setting-main .message-remind .new-msg,
body .setting-main .message-remind .popup-remind,
body .setting-main .cue-tone,
body .setting-main .cue-tone-subs,
body .setting-main .tray-msg-box,
body .setting-main .location-setting,
body .setting-main .storage-item,
body .storage-space .storage-item,
body .setting-main .account-bind__container,
body .setting-main .third-party-auth__list,
body .setting-main .shotcut .common-shotcut,
body .setting-main .shotcut .other-shortcut,
body .group-msg-container,
body .sidebar-notify .notify-list,
body .service-notify-list {
    border-radius: var(--tg-card-radius) !important;
    border: 1px solid var(--tg-divider) !important;
    background-color: var(--tg-bg-card) !important;
    box-shadow: none !important;
}

body .clovernt-panel .clovernt-card {
    border-radius: var(--tg-card-radius) !important;
    border: 1px solid var(--tg-divider) !important;
    background-color: var(--tg-bg-card) !important;
    box-shadow: none !important;
}

body .clovernt-panel .clovernt-card > .clovernt-row:not(:last-child) {
    border-bottom: 1px solid var(--tg-divider) !important;
}
`;
}

/**
 * 登录窗口 Telegram 极简风格样式（仅注入 kinds: ['login']）。
 * @param {import('../../shared/defaults.js').DEFAULT_CONFIG} config
 * @returns {string}
 */
export function buildLoginCss(config) {
    if (!config.enabled || !config.loginWindowStyle) return '';

    return `
/* ==================== 登录窗口 Telegram 风格 ==================== */
body#login,
body#login #loginPreview {
    background: var(--tg-bg-panel) !important;
    color: var(--tg-text-primary) !important;
}

body#login #polar {
    opacity: 0.08;
}

body#login .avatar,
body#login #loginPreview .avatar {
    border-radius: var(--tg-avatar-radius) !important;
    border: 2px solid var(--tg-border-strong) !important;
    box-shadow: none !important;
}

body#login .login-btn,
body#login .q-button--primary {
    border-radius: var(--tg-control-radius) !important;
    background-color: var(--tg-accent) !important;
    border: none !important;
    color: var(--tg-accent-text) !important;
}

body#login .q-input {
    border-radius: var(--tg-control-radius) !important;
    background-color: var(--tg-bg-input) !important;
}
`;
}
