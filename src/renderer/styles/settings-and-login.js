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

/* ==================== 实时聊天预览画布 ==================== */
.qq-tg-preview {
    position: relative;
    overflow: hidden;
    border-radius: 12px;
    border: 1px solid var(--tg-divider, rgba(128, 128, 128, 0.22));
    padding: 16px 18px 18px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    min-height: 196px;
    box-sizing: border-box;
    isolation: isolate;
}

.qq-tg-preview__bg {
    position: absolute;
    inset: -20px;
    z-index: 0;
    pointer-events: none;
    background-position: center center;
}

.qq-tg-preview__scrim {
    position: absolute;
    inset: 0;
    z-index: 0;
    pointer-events: none;
}

.qq-tg-preview__date,
.qq-tg-preview__row {
    position: relative;
    z-index: 1;
}

.qq-tg-preview__date {
    align-self: center;
    padding: 2px 11px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 500;
    line-height: 18px;
}

.qq-tg-preview__row {
    display: flex;
    align-items: flex-end;
    gap: 8px;
}

.qq-tg-preview__row--self {
    justify-content: flex-end;
}

.qq-tg-preview__avatar {
    width: 30px;
    height: 30px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    font-weight: 600;
    color: #FFFFFF;
}

.qq-tg-preview__bubble {
    max-width: 78%;
    padding: 7px 11px;
    line-height: 1.42;
    box-sizing: border-box;
    box-shadow: 0 1px 2px rgba(16, 35, 47, 0.12);
}

.qq-tg-preview__sender {
    font-size: 12px;
    font-weight: 600;
    margin-bottom: 2px;
}

.qq-tg-preview__reply {
    border-left: 2px solid currentColor;
    padding: 2px 8px;
    margin-bottom: 5px;
    border-radius: 4px;
    font-size: 12px;
    line-height: 1.35;
}

.qq-tg-preview__reply-author {
    font-weight: 600;
}

.qq-tg-preview__body {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 10px;
    flex-wrap: wrap;
}

.qq-tg-preview__meta {
    font-size: 11px;
    line-height: 14px;
    font-variant-numeric: tabular-nums;
    margin-left: auto;
    display: inline-flex;
    align-items: center;
    gap: 3px;
}

/* ==================== 强调色板与滑块控件 ==================== */
.qq-tg-swatches {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    justify-content: flex-end;
}

.qq-tg-swatch {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    border: 2px solid transparent;
    padding: 0;
    cursor: pointer;
    box-sizing: border-box;
    transition: transform 0.12s ease, box-shadow 0.12s ease;
}

.qq-tg-swatch:hover {
    transform: scale(1.08);
}

.qq-tg-swatch.is-active {
    border-color: var(--tg-text-primary, #FFFFFF);
    box-shadow: 0 0 0 2px var(--tg-accent, #3390EC);
}

.qq-tg-color-input {
    width: 30px;
    height: 26px;
    padding: 1px;
    border-radius: 6px;
    border: 1px solid var(--tg-border, rgba(128, 128, 128, 0.3));
    background: transparent;
    cursor: pointer;
}

.qq-tg-slider-wrap {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-width: 170px;
}

.qq-tg-slider {
    width: 124px;
    accent-color: var(--tg-accent, #3390EC);
    cursor: pointer;
}

.qq-tg-slider-val {
    min-width: 38px;
    text-align: right;
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    opacity: 0.82;
}

.qq-tg-path-tip {
    max-width: 220px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 12px;
    opacity: 0.72;
}

/* ==================== 抽屉排序编辑器 ==================== */
.qq-tg-drawer-editor {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.qq-tg-drawer-editor__row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 7px 10px;
    border-radius: 8px;
    background: var(--tg-bg-recess, rgba(128, 128, 128, 0.08));
}

.qq-tg-drawer-editor__info {
    display: flex;
    flex-direction: column;
    min-width: 0;
}

.qq-tg-drawer-editor__title {
    font-size: 13px;
    font-weight: 500;
}

.qq-tg-drawer-editor__note {
    font-size: 11px;
    opacity: 0.65;
}

.qq-tg-drawer-editor__actions {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
}

.qq-tg-icon-btn {
    height: 26px;
    min-width: 28px;
    padding: 0 7px;
    border-radius: 6px;
    border: 1px solid var(--tg-border, rgba(128, 128, 128, 0.25));
    background: var(--tg-bg-card, transparent);
    color: inherit;
    font-size: 12px;
    cursor: pointer;
}

.qq-tg-icon-btn:disabled {
    opacity: 0.35;
    cursor: not-allowed;
}

/* ==================== 原生设置快捷入口与 JSON 导入框 ==================== */
.qq-tg-native-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
    gap: 8px;
}

.qq-tg-native-card {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 3px;
    padding: 10px 12px;
    border-radius: 8px;
    border: 1px solid var(--tg-divider, rgba(128, 128, 128, 0.2));
    background: var(--tg-bg-recess, rgba(128, 128, 128, 0.08));
    color: inherit;
    text-align: left;
    cursor: pointer;
    transition: background-color 0.14s ease, border-color 0.14s ease;
}

.qq-tg-native-card:hover {
    background: var(--tg-accent-soft, rgba(51, 144, 236, 0.12));
    border-color: var(--tg-accent, #3390EC);
}

.qq-tg-native-card__title {
    font-size: 13px;
    font-weight: 600;
}

.qq-tg-native-card__desc {
    font-size: 11px;
    opacity: 0.72;
    line-height: 1.35;
}

.qq-tg-json-box {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 8px;
}

.qq-tg-json-textarea {
    width: 100%;
    min-height: 92px;
    padding: 8px 10px;
    border-radius: 8px;
    border: 1px solid var(--tg-border, rgba(128, 128, 128, 0.25));
    background: var(--tg-bg-input, rgba(128, 128, 128, 0.08));
    color: inherit;
    font-family: Consolas, 'Cascadia Mono', monospace;
    font-size: 12px;
    box-sizing: border-box;
    resize: vertical;
}

.qq-tg-details {
    border-radius: 10px;
    border: 1px solid var(--tg-divider, rgba(128, 128, 128, 0.2));
    background: var(--tg-bg-card, transparent);
    overflow: hidden;
}

.qq-tg-details__summary {
    padding: 11px 14px;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    user-select: none;
    list-style: none;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.qq-tg-details__summary::-webkit-details-marker {
    display: none;
}

.qq-tg-details__summary::after {
    content: "展开";
    font-size: 11px;
    font-weight: 500;
    opacity: 0.65;
}

.qq-tg-details[open] > .qq-tg-details__summary::after {
    content: "收起";
}

.qq-tg-details__body {
    padding: 4px 12px 12px;
    border-top: 1px solid var(--tg-divider, rgba(128, 128, 128, 0.16));
}

.qq-tg-dwm-zone-title {
    display: inline-flex;
    align-items: center;
    gap: 8px;
}

.qq-tg-dwm-dot {
    width: 11px;
    height: 11px;
    border-radius: 3px;
    display: inline-block;
    flex-shrink: 0;
    border: 1px solid rgba(128, 128, 128, 0.35);
}

.qq-tg-dwm-zones {
    display: flex;
    flex-direction: column;
    transition: opacity 0.16s ease;
}

.qq-tg-dwm-zones--inactive {
    opacity: 0.62;
}

.qq-tg-exp-note {
    font-size: 12px;
    line-height: 1.5;
    color: var(--tg-text-secondary);
    padding: 8px 10px;
    margin: 6px 0;
    border-radius: 8px;
    background: var(--tg-bg-recess);
    border: 1px solid var(--tg-divider, rgba(128, 128, 128, 0.16));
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

html body .q-miracle-background,
html body .texture-background-wrapper,
html body .texture-background {
    display: none !important;
}

html body .setting-layout .default-background[class],
html body.is-colorful-theme .setting-layout .default-background[class],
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
