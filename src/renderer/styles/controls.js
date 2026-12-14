/*
 * Copyright (c) 2026 Engine
 * MIT License
 */

/**
 * Telegram Desktop 极简扁平通用控件（按钮、开关、复选框、输入框、菜单、弹窗、Toast、6px 极细圆角半透明滚动条）。
 * 严格避坑：不强制开启虚拟列表原生滚动条，保留 .scroll-view--hide-scrollbar 隐藏并样式化 .v-scrollbar-thumb。
 * @param {import('../../shared/defaults.js').DEFAULT_CONFIG} config
 * @returns {string}
 */
export function buildControlsCss(config) {
    if (!config.enabled || !config.controlsStyle) return '';

    return `
/* ==================== 按钮 (.q-button) ==================== */
body .q-button {
    border-radius: var(--tg-control-radius) !important;
    font-family: var(--tg-font-ui);
    font-weight: 500;
    box-shadow: none !important;
    transition: background-color var(--tg-transition-normal), border-color var(--tg-transition-normal), color var(--tg-transition-normal), box-shadow var(--tg-transition-fast);
}

body .q-button:focus-visible,
body .q-pulldown-menu-button:focus-visible {
    outline: none !important;
    box-shadow: var(--tg-focus-ring) !important;
}

body .q-button--primary {
    background-color: var(--tg-accent) !important;
    border: 1px solid transparent !important;
    color: var(--tg-accent-text) !important;
}

body .q-button--primary:hover:not([aria-disabled="true"]):not(:disabled) {
    background-color: var(--tg-accent-hover) !important;
}

body .q-button--primary:active:not([aria-disabled="true"]):not(:disabled) {
    background-color: var(--tg-accent-pressed) !important;
}

body .q-button--secondary {
    background-color: var(--tg-secondary-bg) !important;
    border: 1px solid var(--tg-border) !important;
    color: var(--tg-secondary-text) !important;
}

body .q-button--secondary:not([aria-disabled="true"]):not(:disabled):not(.op-icon) .q-icon,
body .q-button--secondary:not([aria-disabled="true"]):not(:disabled):not(.op-icon) .q-svg-icon,
body .q-button--secondary:not([aria-disabled="true"]):not(:disabled):not(.op-icon) svg {
    color: var(--tg-secondary-text) !important;
}

body .q-button--secondary:not([aria-disabled="true"]):not(:disabled):not(.op-icon) svg [fill]:not([fill="none"]) {
    fill: var(--tg-secondary-text) !important;
}

body .q-button--secondary:not([aria-disabled="true"]):not(:disabled):not(.op-icon) svg [stroke]:not([stroke="none"]) {
    stroke: var(--tg-secondary-text) !important;
}

body .q-button--secondary:hover:not([aria-disabled="true"]):not(:disabled) {
    background-color: var(--tg-secondary-hover) !important;
}

body .q-button--secondary:active:not([aria-disabled="true"]):not(:disabled) {
    background-color: var(--tg-secondary-pressed) !important;
}

body .q-button--error {
    background-color: var(--tg-danger) !important;
    border: 1px solid transparent !important;
    color: #FFFFFF !important;
}

body .q-button--error:hover:not([aria-disabled="true"]):not(:disabled) {
    background-color: var(--tg-danger-hover) !important;
}

body .q-button--error:active:not([aria-disabled="true"]):not(:disabled) {
    background-color: var(--tg-danger-pressed) !important;
}

body .q-button[aria-disabled="true"],
body .q-button:disabled {
    background-color: var(--tg-disabled-bg) !important;
    border-color: transparent !important;
    color: var(--tg-disabled-text) !important;
    opacity: 0.85 !important;
}

body .q-button[aria-disabled="true"] .q-icon,
body .q-button[aria-disabled="true"] .q-svg-icon,
body .q-button[aria-disabled="true"] svg,
body .q-button:disabled .q-icon,
body .q-button:disabled .q-svg-icon,
body .q-button:disabled svg {
    color: var(--tg-disabled-text) !important;
    opacity: 0.72 !important;
}

/* ==================== 开关 (.q-switch) ==================== */
body .q-switch {
    border-radius: var(--tg-pill-radius) !important;
    background-color: var(--tg-badge-grey-bg) !important;
    border: none !important;
    box-shadow: none !important;
    transition: background-color 0.16s ease !important;
}

body .q-switch.is-active {
    background-color: var(--tg-accent) !important;
}

body .q-switch__handle {
    border-radius: 50% !important;
    background-color: #FFFFFF !important;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.24) !important;
    transition: transform 0.16s ease !important;
}

/* ==================== 复选框 & 单选框 (.q-checkbox / .q-radio) ==================== */
body .q-checkbox__input {
    border-radius: 5px !important;
    border: 1.5px solid var(--tg-icon-secondary) !important;
    background-color: transparent !important;
    transition: background-color 0.12s ease, border-color 0.12s ease;
}

body .q-checkbox.is-checked .q-checkbox__input {
    background-color: var(--tg-accent) !important;
    border-color: var(--tg-accent) !important;
}

body .q-radio__input {
    border-radius: 50% !important;
    border-color: var(--tg-icon-secondary) !important;
}

/* ==================== 输入框与搜索框 (.q-input / .q-search / .q-textarea) ==================== */
body .q-input,
body .q-textarea {
    border-radius: var(--tg-control-radius) !important;
    background-color: var(--tg-bg-input) !important;
    border: 1px solid transparent !important;
    box-shadow: none !important;
    color: var(--tg-text-primary) !important;
    caret-color: var(--tg-accent);
    transition: border-color 0.14s ease, background-color 0.14s ease;
}

body .q-search__input {
    border-radius: var(--tg-pill-radius) !important;
    background-color: var(--tg-bg-input) !important;
    border: 1px solid transparent !important;
    box-shadow: none !important;
    color: var(--tg-text-primary) !important;
    caret-color: var(--tg-accent);
    transition: border-color 0.14s ease, background-color 0.14s ease;
}

body .q-input:focus-within,
body .q-textarea:focus-within,
body .q-search__input:focus-within,
body .q-search__input.is-focus {
    border-color: var(--tg-accent) !important;
    background-color: var(--tg-bg-panel) !important;
    box-shadow: var(--tg-focus-ring) !important;
}

body .q-input.is-disabled,
body .q-textarea.is-disabled,
body .q-switch.is-disabled {
    opacity: 0.56 !important;
    cursor: not-allowed !important;
}

/* ==================== 下拉菜单 & 右键菜单 ==================== */
body .q-pulldown-menu-button {
    border-radius: var(--tg-control-radius) !important;
    background-color: var(--tg-secondary-bg) !important;
    border: 1px solid var(--tg-border) !important;
    color: var(--tg-text-primary) !important;
    box-shadow: none !important;
}

body .q-pulldown-menu-button:hover {
    background-color: var(--tg-secondary-hover) !important;
}

body .q-pulldown-menu-button .content {
    color: var(--tg-text-primary) !important;
}

body .q-pulldown-menu-button .icon,
body .q-pulldown-menu-button .q-icon,
body .q-pulldown-menu-button .q-svg-icon {
    color: var(--tg-icon-secondary) !important;
}

body .q-pulldown-menu .q-pulldown-menu-wrapper,
body .q-pulldown-menu-panel,
body .q-context-menu,
body .q-context-sub-menu__container,
body .q-menu {
    border-radius: var(--tg-card-radius) !important;
    background-color: var(--tg-bg-elevated) !important;
    border: 1px solid var(--tg-border-strong) !important;
    box-shadow: var(--tg-shadow-menu) !important;
    padding: 4px !important;
    backdrop-filter: none !important;
}

body[support-gauss-blur="true"] .q-context-menu:before,
body[support-gauss-blur="true"] .q-context-sub-menu__container:before {
    display: none !important;
}

body .q-pulldown-menu-list-item,
body .q-context-menu-item {
    border-radius: 6px !important;
    transition: background-color 0.1s ease;
}

body .q-pulldown-menu-list-item:hover,
body .q-context-menu-item:hover {
    background-color: var(--tg-bg-hover) !important;
}

body .q-pulldown-menu-list-item.selected {
    background-color: var(--tg-accent-soft) !important;
    color: var(--tg-link-text) !important;
}

/* ==================== 弹窗 / 浮层 / Toast / Tooltip / Badge ==================== */
body .q-dialog-main,
body .q-dialog .q-dialog-main-new,
body .override-custom-dialog,
body .q-popover,
body .q-popup,
body .q-popup__main,
body .q-notification,
body .q-float-card {
    border-radius: 12px !important;
    background-color: var(--tg-bg-panel) !important;
    border: 1px solid var(--tg-border-strong) !important;
    box-shadow: var(--tg-shadow-dialog) !important;
}

/* 无标题弹窗保持头部透明，仅在包含标题元素时渲染分割底边 */
body .q-dialog-main .q-dialog-header {
    background-color: transparent !important;
    border-bottom: none;
    box-shadow: none;
}

body .q-dialog-main .q-dialog-header:has(.q-dialog-window-title),
body .q-dialog-main .q-dialog-header:has(.title, h1, h2, h3, h4),
body .q-popup__header {
    background-color: var(--tg-bg-panel) !important;
    border-bottom: 1px solid var(--tg-divider);
}

body .q-dialog-main .q-dialog-close {
    border-radius: 50% !important;
    transition: background-color 0.12s ease;
}

body .q-dialog-main .q-dialog-close:hover {
    background-color: var(--tg-bg-hover) !important;
}

body .q-toast-item,
body .q-toast-item--no-icon,
body .clovernt-toast:not(:has([class*="clovernt-toast"])),
body [class*="clovernt-toast__item"],
body [class*="clovernt-toast-item"] {
    border-radius: 10px !important;
    background-color: var(--tg-toast-bg) !important;
    color: var(--tg-toast-text) !important;
    border: 1px solid var(--tg-border-strong) !important;
    box-shadow: var(--tg-shadow-menu) !important;
    backdrop-filter: none !important;
}

body .q-tooltips__content,
body .q-tooltips-v2,
body .sidebar-tooltips__content {
    border-radius: 8px !important;
    background-color: var(--tg-toast-bg) !important;
    color: var(--tg-toast-text) !important;
    border: 1px solid var(--tg-border-strong) !important;
    box-shadow: var(--tg-shadow-menu) !important;
}

body .q-badge-num,
body .q-badge-text {
    border-radius: var(--tg-pill-radius) !important;
    font-family: var(--tg-font-ui) !important;
    font-weight: 600 !important;
    font-variant-numeric: tabular-nums;
    background-color: var(--tg-badge-bg) !important;
    color: var(--tg-badge-text) !important;
    border: none !important;
}

body .q-badge-sub.q-badge__grey,
body .q-badge__grey .q-badge-sub,
body .q-badge__grey .q-badge-num {
    background-color: var(--tg-badge-grey-bg) !important;
    color: var(--tg-badge-text) !important;
}

body .avatar,
body .avatar > img,
body .avatar-span > .avatar,
body .online-avatar,
body .online-avatar > img {
    border-radius: var(--tg-avatar-radius) !important;
}

/* ==================== 通用窗口控制按钮 (.window-control-area) ==================== */
body .window-control-area > div {
    border-radius: 6px !important;
    transition: background-color 0.12s ease;
}

body .window-control-area > div:hover {
    background-color: var(--tg-bg-hover) !important;
}

body .window-control-area > div.close:hover,
body .window-control-area > div.close:active {
    background-color: var(--tg-danger) !important;
    color: #FFFFFF !important;
}

/* ==================== Telegram 极细圆角半透明滚动条 (6px) ==================== */
/* 保留虚拟列表隐藏原生滚动条，避免双滚动条叠加 */
html body .q-scroll-view.scroll-view--hide-scrollbar::-webkit-scrollbar,
html body .v-list-area::-webkit-scrollbar,
html body .v-list-area .q-scroll-view::-webkit-scrollbar {
    display: none !important;
    width: 0 !important;
    height: 0 !important;
}

body .v-scrollbar-track {
    width: 6px !important;
    background: transparent !important;
}

body .v-scrollbar-thumb {
    width: 6px !important;
    border-radius: 999px !important;
    border: none !important;
    background-color: var(--tg-scroll-thumb) !important;
    box-shadow: none !important;
    transition: background-color 0.14s ease;
}

body .v-scrollbar-thumb:hover {
    background-color: var(--tg-scroll-thumb-hover) !important;
}

body .scrollbar-hover:not(.scroll-view--hide-scrollbar):not(.v-list-area)::-webkit-scrollbar,
body .q-scroll-view:not(.scroll-view--hide-scrollbar)::-webkit-scrollbar,
body .setting-main .wrapper::-webkit-scrollbar,
body .clovernt-panel::-webkit-scrollbar,
body .qqstickers::-webkit-scrollbar {
    width: 6px !important;
    height: 6px !important;
    background: transparent !important;
}

body .scrollbar-hover:not(.scroll-view--hide-scrollbar):not(.v-list-area)::-webkit-scrollbar-track,
body .q-scroll-view:not(.scroll-view--hide-scrollbar)::-webkit-scrollbar-track,
body .setting-main .wrapper::-webkit-scrollbar-track,
body .clovernt-panel::-webkit-scrollbar-track,
body .qqstickers::-webkit-scrollbar-track {
    background: transparent !important;
    border: none !important;
}

body .scrollbar-hover:not(.scroll-view--hide-scrollbar):not(.v-list-area)::-webkit-scrollbar-thumb,
body .q-scroll-view:not(.scroll-view--hide-scrollbar)::-webkit-scrollbar-thumb,
body .setting-main .wrapper::-webkit-scrollbar-thumb,
body .clovernt-panel::-webkit-scrollbar-thumb,
body .qqstickers::-webkit-scrollbar-thumb,
body .group-message-forbidden-menu::-webkit-scrollbar-thumb {
    border-radius: 999px !important;
    background-color: var(--tg-scroll-thumb) !important;
    border: none !important;
}

body .scrollbar-hover:not(.scroll-view--hide-scrollbar):not(.v-list-area)::-webkit-scrollbar-thumb:hover,
body .q-scroll-view:not(.scroll-view--hide-scrollbar)::-webkit-scrollbar-thumb:hover,
body .setting-main .wrapper::-webkit-scrollbar-thumb:hover,
body .clovernt-panel::-webkit-scrollbar-thumb:hover,
body .qqstickers::-webkit-scrollbar-thumb:hover {
    background-color: var(--tg-scroll-thumb-hover) !important;
}

/* ==================== 托盘菜单与托盘通知浮窗 (ThemeCore tray-menu / tray-notification) ==================== */
html[data-ct-window="tray-menu"] body,
html[data-ct-window="tray-menu"] #app,
html[data-ct-window="tray-notification"] body,
html[data-ct-window="tray-notification"] #app {
    font-family: var(--tg-font-ui) !important;
    color: var(--tg-text-primary) !important;
    background-color: var(--tg-bg-elevated) !important;
    border: 1px solid var(--tg-border-strong) !important;
    border-radius: var(--tg-card-radius) !important;
    box-sizing: border-box !important;
}

html[data-ct-window="tray-menu"] body [class*="item"]:hover,
html[data-ct-window="tray-notification"] body [class*="item"]:hover {
    background-color: var(--tg-bg-hover) !important;
    border-radius: var(--tg-control-radius) !important;
}

html[data-ct-window="tray-notification"] body a,
html[data-ct-window="tray-notification"] body [class*="btn"],
html[data-ct-window="tray-notification"] body [class*="action"] {
    color: var(--tg-accent) !important;
}
`;
}
