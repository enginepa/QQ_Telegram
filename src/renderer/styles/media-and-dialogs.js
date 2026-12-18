/*
 * Copyright (c) 2026 Engine
 * MIT License
 */

/**
 * 合并转发/聊天记录窗口、媒体查看器与通用 q-dialog 业务弹层 Telegram 极简样式。
 * 作用范围：kinds: ['main', 'chat', 'record', 'profile', 'setting', 'other']。
 * @param {import('../../shared/defaults.js').DEFAULT_CONFIG} config
 * @returns {string}
 */
export function buildMediaAndDialogsCss(config) {
    if (!config.enabled || !config.mediaAndDialogsStyle) return '';

    return `
/* ==================== 1. 聊天记录窗口 (record) ==================== */
body .msg-record,
body .msg-record .msg-record-container,
body .chat-record-context {
    background-color: var(--tg-bg-chat) !important;
}

body .record-msg-panel .message-filter-container,
body .search-block__container .search-block__header {
    background-color: var(--tg-bg-panel);
    border-bottom: 1px solid var(--tg-divider);
}

body .vc-container,
body .vc-popover-content-wrapper .vc-popover-content,
body .vc-container .vc-nav-popover-container {
    border-radius: 12px !important;
    background-color: var(--tg-bg-elevated) !important;
    border: 1px solid var(--tg-border-strong) !important;
    box-shadow: var(--tg-shadow-menu) !important;
}

/* ==================== 2. 图片与视频查看器 ==================== */
body .main-area__footer {
    border-top: 1px solid var(--tg-divider) !important;
}

body .image-viewer__icon,
body .main-area__view-origin,
body .main-area__arrow-icon,
body .edit-toolbar .toolbar-item,
body .edit-toolbar .custom-item {
    border-radius: 8px !important;
}

/* ==================== 3. 通用业务 q-dialog 弹层 ==================== */
body .nav-manage-dialog.q-dialog-main .nav-manage-item {
    border-radius: var(--tg-card-radius) !important;
    background: var(--tg-bg-card) !important;
    border: 1px solid var(--tg-divider) !important;
}

body .nav-manage-dialog.q-dialog-main .nav-manage-item:hover {
    background: var(--tg-bg-hover) !important;
}

/* 隐藏无按钮的空底部栏，消除冗余灰条 */
body .q-dialog-footer:empty,
body .nav-manage-dialog.q-dialog-main .q-dialog-footer:empty,
body .nav-manage-dialog.q-dialog-main .q-dialog-footer:not(:has(button, .q-button)) {
    display: none !important;
    height: 0 !important;
    padding: 0 !important;
    border-top: none !important;
}

body .nav-manage-dialog.q-dialog-main .q-dialog-footer:has(button, .q-button) {
    background-color: var(--tg-bg-panel) !important;
    border-top: 1px solid var(--tg-divider);
}

/* 转发 / 分享选择器弹窗 (.selector-dialog) 与分享类弹层 */
body .selector-dialog .selector,
body .selector-dialog .selector .selector-layout__left-area,
body .selector-dialog .selector .relation-list,
body .selector-dialog .selector .relation-list__catalog,
body .selector-dialog .selector .q-collapse-item__header,
body .selector-dialog .selector .list-item {
    background: transparent !important;
    background-color: transparent !important;
    border-bottom: none !important;
    box-shadow: none !important;
}

body .selector-dialog .selector > * + * {
    border-left: 1px solid var(--tg-divider) !important;
}

body .selector-dialog .selector .list-item {
    border-radius: 6px !important;
    transition: background-color 0.12s ease;
}

body .selector-dialog .selector .list-item:hover,
body .selector-dialog .selector .list-item--hover {
    background-color: var(--tg-bg-hover) !important;
}

body .selector-dialog .selector .list-item:active {
    background-color: var(--tg-bg-pressed) !important;
}

body .selector-dialog .selector .relation-list .q-collapse-item__header {
    border-radius: 6px !important;
    transition: background-color 0.12s ease;
}

body .selector-dialog .selector .relation-list .q-collapse-item__header:hover {
    background-color: var(--tg-bg-hover) !important;
}

body .selector-dialog .selector .relation-list .q-collapse-item__header:active {
    background-color: var(--tg-bg-pressed) !important;
}

body .selector-dialog .selector .selector-layout__right-area .forward-view .selector-editor,
body .selector-dialog .selector .selector-layout__right-area .forward-view .selector-editor-focus,
body .selector-dialog .selector .selector-layout__input .q-input .q-input__inner {
    border-radius: var(--tg-control-radius) !important;
    background-color: var(--tg-bg-input) !important;
    color: var(--tg-text-primary) !important;
}

body .selector-dialog .selector .selector-layout__right-area .forward-view .selector-editor-focus {
    border-color: var(--tg-accent) !important;
}

body .selector-dialog .selector .selector-layout__right-area .with-msgs .with-msgs__text {
    color: var(--tg-text-secondary) !important;
}

body .friend-select-container .selector-dialog.q-dialog-main {
    border: none !important;
    border-radius: 0 !important;
    box-shadow: none !important;
}

body .share-dialog,
body .flash-transfer-file-set-share-dialog,
body .ai-assistant-share-dialog {
    border-radius: 12px !important;
    background-color: var(--tg-bg-panel) !important;
    border: 1px solid var(--tg-border-strong) !important;
    color: var(--tg-text-primary) !important;
}

body .selector-dialog .selector .selector-layout__friends_list::-webkit-scrollbar,
body .selector-dialog .selector .selector-editor::-webkit-scrollbar {
    width: 6px !important;
    height: 6px !important;
    background: transparent !important;
}

body .selector-dialog .selector .selector-layout__friends_list::-webkit-scrollbar-thumb,
body .selector-dialog .selector .selector-editor::-webkit-scrollbar-thumb {
    border-radius: 999px !important;
    background-color: var(--tg-scroll-thumb) !important;
}

body .selector-dialog .selector .selector-layout__friends_list::-webkit-scrollbar-thumb:hover,
body .selector-dialog .selector .selector-editor::-webkit-scrollbar-thumb:hover {
    background-color: var(--tg-scroll-thumb-hover) !important;
}
`;
}
