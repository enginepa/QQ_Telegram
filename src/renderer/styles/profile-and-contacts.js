/*
 * Copyright (c) 2026 Engine
 * MIT License
 */

/**
 * 资料卡、群资料/群公告/群文件、联系人管理页、好友管理器与新朋友通知样式。
 * 作用范围：kinds: ['main', 'chat', 'profile', 'other']。
 * @param {import('../../shared/defaults.js').DEFAULT_CONFIG} config
 * @returns {string}
 */
export function buildProfileAndContactsCss(config) {
    if (!config.enabled || !config.profileAndContactsStyle) return '';

    return `
/* ==================== 1. 资料卡、群资料与二维码卡片 ==================== */
body .mini-buddy,
body .mini-group,
body .buddy-profile,
body .robot-profile,
body .qrcode-viewer-dialog,
body .finger-memo-dialog,
body .group-menu-panel,
body .attribute-panel,
body .download-box,
body .q-popover:has(.mini-buddy),
body .q-popover:has(.buddy-profile),
body .q-popover:has(.mini-group) {
    border-radius: 12px !important;
    background-color: var(--tg-bg-panel) !important;
    background-image: none !important;
    border: 1px solid var(--tg-border-strong) !important;
    box-shadow: var(--tg-shadow-dialog) !important;
    color: var(--tg-text-primary) !important;
}

body .qrcode-card,
body .group-qrcode-card {
    border-radius: 12px !important;
    background-color: var(--tg-bg-card) !important;
    background-image: none !important;
    border: 1px solid var(--tg-divider) !important;
    box-shadow: var(--tg-bubble-shadow) !important;
    color: var(--tg-text-primary) !important;
}

body .group-qrcode-card__name,
body .group-qrcode-viewer__text {
    color: var(--tg-text-primary) !important;
}

body .group-qrcode-card__code {
    color: var(--tg-text-secondary) !important;
}

/* 对齐 Telegram 个人资料弹窗：隐藏 QQ 花哨封面渐变，使用圆形头像 + 深色操作按钮块 */
body .mini-buddy .buddy-profile__header-bg,
body .buddy-profile .buddy-profile__header-bg,
body .mini-buddy [class*="cover-bg"],
body .buddy-profile [class*="cover-bg"] {
    background: var(--tg-bg-panel) !important;
    background-image: none !important;
}

body .mini-buddy .avatar,
body .mini-buddy .avatar img,
body .buddy-profile .avatar,
body .buddy-profile .avatar img {
    border-radius: var(--tg-avatar-radius) !important;
    border: none !important;
    box-shadow: none !important;
}

body .mini-buddy .q-button,
body .buddy-profile .q-button,
body .mini-group .q-button {
    border-radius: 10px !important;
    background-color: var(--tg-bg-input) !important;
    border: 1px solid transparent !important;
    color: var(--tg-text-primary) !important;
}

body .mini-buddy .q-button:hover,
body .buddy-profile .q-button:hover,
body .mini-group .q-button:hover {
    background-color: var(--tg-bg-hover) !important;
}

body .mini-buddy .q-button--primary,
body .buddy-profile .q-button--primary {
    background-color: var(--tg-accent) !important;
    color: #FFFFFF !important;
}

body .group-qrcode-viewer__buttons .btn-item {
    border-radius: var(--tg-card-radius) !important;
    background-color: var(--tg-secondary-bg) !important;
    border: 1px solid var(--tg-border) !important;
    color: var(--tg-text-primary) !important;
    box-shadow: none !important;
}

body .group-qrcode-viewer__buttons .btn-item .btn-text {
    color: var(--tg-text-primary) !important;
}

body .circle-button {
    border-radius: 50% !important;
    background-color: var(--tg-secondary-bg) !important;
    border: 1px solid var(--tg-border) !important;
    box-shadow: none !important;
}

body .group-qrcode-viewer__buttons .btn-item:hover,
body .circle-button:hover,
body .buddy-profile__info-online:hover {
    background-color: var(--tg-bg-hover) !important;
}

/* ==================== 2. 群信息卡片、公告与群文件 ==================== */
body .tag-page-card,
body .category-block-wrapper,
body .muzzle-setting,
body .table,
body .cascader,
body .notice-item,
body .setting-container .setting-content,
body .announcement-setting .setting-content {
    border-radius: var(--tg-card-radius) !important;
    background-color: var(--tg-bg-card) !important;
    border: 1px solid var(--tg-divider) !important;
    box-shadow: none !important;
}

body .notice,
body .notice-view,
body .notice-edit {
    background-color: var(--tg-bg-panel) !important;
}

/* ==================== 3. 联系人管理页与分段切换 ==================== */
body .contact {
    background: var(--tg-bg-list) !important;
}

body .radio-tab {
    border-radius: var(--tg-pill-radius) !important;
    background: var(--tg-bg-recess) !important;
    border: 1px solid var(--tg-divider) !important;
    padding: 3px !important;
}

body .radio-tab .radio-tab__item {
    border-radius: var(--tg-pill-radius) !important;
    font-weight: 500;
}

body .radio-tab .radio-tab__item.radio-tab__item--background {
    border-radius: var(--tg-pill-radius) !important;
    background: var(--tg-bg-elevated) !important;
    box-shadow: var(--tg-bubble-shadow) !important;
}

body .notify-option {
    border-radius: var(--tg-list-item-radius) !important;
    transition: background-color 0.12s ease;
}

body .contact-list .contact-list__collapse-item .q-collapse-item__header:hover:before,
body .notify-option:hover {
    background: var(--tg-bg-hover) !important;
}

body .notify-option:active,
body .notify-option.is-active,
body .notify-option--selected {
    background: var(--tg-bg-active-row) !important;
    color: var(--tg-active-row-text) !important;
}

/* ==================== 4. 好友管理器 (.contact-management) ==================== */
body .contact-management .sidebar {
    background-color: var(--tg-bg-list) !important;
    border-right: 1px solid var(--tg-border) !important;
}

body .contact-management .sidebar .category-item {
    border-radius: var(--tg-list-item-radius) !important;
    transition: background-color 0.12s ease;
}

body .contact-management .sidebar .category-item:hover {
    background: var(--tg-bg-hover) !important;
}

body .contact-management .sidebar .category-item--selected {
    background: var(--tg-bg-active-row) !important;
    color: var(--tg-active-row-text) !important;
}

body .contact-management .contact-table {
    border-radius: var(--tg-card-radius) !important;
    background-color: var(--tg-bg-panel) !important;
    border: 1px solid var(--tg-divider) !important;
}

/* 闭合态行内控件保持透明无框融入表格，避免刺眼按钮堆叠 */
body .category-col--close .q-pulldown-menu-button {
    background-color: transparent !important;
    border: 1px solid transparent !important;
    box-shadow: none !important;
    color: var(--tg-text-primary) !important;
}

body .category-col:hover .q-pulldown-menu-button,
body .category-col:not(.category-col--close) .q-pulldown-menu-button {
    background-color: var(--tg-secondary-bg) !important;
    border: 1px solid var(--tg-border) !important;
    color: var(--tg-text-primary) !important;
}

body .category-col .q-pulldown-menu-button .content {
    color: var(--tg-text-primary) !important;
}

body .category-col .q-pulldown-menu-button .icon,
body .category-col .q-pulldown-menu-button .q-icon,
body .category-col .q-pulldown-menu-button .q-svg-icon {
    color: var(--tg-icon-secondary) !important;
}

body .remark-col__input--close.q-input {
    background-color: transparent !important;
    border-color: transparent !important;
    box-shadow: none !important;
}

/* ==================== 5. 群/好友通知卡片（杜绝内层 .list-item 框套框） ==================== */
body .sys-notify-card {
    border-radius: var(--tg-card-radius) !important;
    background-color: var(--tg-bg-card) !important;
    border: 1px solid var(--tg-divider) !important;
    box-shadow: none !important;
    transition: background-color 0.12s ease;
}

body .sys-notify-card:hover {
    background-color: var(--tg-bg-hover) !important;
}

body .sys-notify-card .list-item,
body .sys-notify-card .list-item .list-item__container,
body .sys-notify-card .list-item .list-item__container:before,
body .sys-notify-card .list-item .list-item__container:hover:before,
body .sys-notify-card .list-item .list-item__container:active:before,
body .sys-notify-card .across-mode.list-item:hover:before,
body .sys-notify-card .across-mode.list-item:active:before,
body .sys-notify-card .list-item .list-item__container .list-item__content,
body .sys-notify-card .list-item .list-item__container .list-item__content:hover,
body .sys-notify-card .list-item .list-item__container .list-item__content:active,
body .sys-notify-card .list-item .list-item__container .list-item__content.active,
body .sys-notify-card .list-item--selected .list-item__content {
    background: transparent !important;
    box-shadow: none !important;
}

body .search-list-panel,
body .network-panel-content,
body .search-recommend-fallback__section {
    border-radius: var(--tg-card-radius) !important;
    background-color: var(--tg-bg-card) !important;
    border: 1px solid var(--tg-divider) !important;
}
`;
}
