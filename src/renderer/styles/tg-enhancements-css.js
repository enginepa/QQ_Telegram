/*
 * Copyright (c) 2026 Engine
 * MIT License
 */

/**
 * Telegram 交互增强模块的配套样式（气泡内联元信息、侧滑主菜单抽屉、双行顶栏与右栏开关、左置回形针代理）。
 * 作用范围：kinds: ['main', 'chat', 'record', 'other']。
 * @param {import('../../shared/defaults.js').DEFAULT_CONFIG} config
 * @returns {string}
 */
export function buildTgEnhancementsCss(config) {
    if (!config.enabled) return '';

    const parts = [];

    if (config.tgInlineBubbleMeta) {
        parts.push(`
/* ==================== 气泡内发送者昵称与右下角内联时间戳 ==================== */
html body .message-container[data-qq-tg-inline-sender="1"] > .user-name {
    display: none !important;
    height: 0 !important;
    margin: 0 !important;
}

/* Telegram 连续消息自动合并：同发送者连续消息仅末条显示底对齐头像、仅首条显示昵称、收紧组内间距 */
html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-group="first"],
html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-group="mid"] {
    padding-bottom: 1px !important;
}

html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-group="mid"],
html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-group="last"] {
    padding-top: 1px !important;
}

html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-avatar="hide"] .avatar-span {
    visibility: hidden !important;
    pointer-events: none !important;
}

html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-group="mid"] .user-name,
html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-group="last"] .user-name,
html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-group="mid"] .qq-tg-inline-sender,
html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-group="last"] .qq-tg-inline-sender {
    display: none !important;
}

body .msg-content-container[data-qq-tg-inline-sender-box="1"],
body .msg-content-container[data-qq-tg-inline-time="1"] {
    position: relative !important;
    display: block !important;
}

body .qq-tg-inline-sender {
    display: block;
    font-size: 13px;
    font-weight: 600;
    line-height: 18px;
    margin-bottom: 2px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
    user-select: none;
}

/* 同行隐形占位符：让短消息文本与右下角时间戳同行排布，长消息自然换行不遮挡 */
body .qq-tg-time-spacer {
    display: inline-block;
    width: 42px;
    height: 1px;
    vertical-align: baseline;
    pointer-events: none;
    user-select: none;
}

body .qq-tg-time-spacer.qq-tg-time-spacer--self {
    width: 58px;
}

body .qq-tg-inline-time {
    position: absolute;
    right: 10px;
    bottom: 5px;
    display: inline-flex;
    align-items: center;
    gap: 3px;
    font-size: 11px;
    line-height: 14px;
    font-variant-numeric: tabular-nums;
    color: var(--tg-text-muted);
    opacity: 0.84;
    user-select: none;
    pointer-events: none;
    white-space: nowrap;
}

body .qq-tg-inline-time__check {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    line-height: 1;
}

body .msg-content-container.container--self .qq-tg-inline-time {
    color: var(--tg-bubble-self-text);
    opacity: 0.78;
}

/* 纯图片 / 视频消息右下角 Telegram 半透明悬浮时间胶囊 */
body .msg-content-container[data-qq-tg-media-time="1"] {
    position: relative !important;
    width: fit-content !important;
}

body .qq-tg-media-time {
    position: absolute;
    right: 7px;
    bottom: 7px;
    z-index: 4;
    display: inline-flex;
    align-items: center;
    gap: 3px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(0, 0, 0, 0.48);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    color: #FFFFFF;
    font-size: 11px;
    line-height: 14px;
    font-variant-numeric: tabular-nums;
    pointer-events: none;
    user-select: none;
    white-space: nowrap;
}

/* 连续消息中的纯图片/视频气泡同步收紧内侧圆角 */
html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-group="first"] .msg-content-container.container--others[data-qq-tg-media-time="1"] .pic-element,
html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-group="first"] .msg-content-container.container--others[data-qq-tg-media-time="1"] .pic-element img,
html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-group="first"] .msg-content-container.container--others[data-qq-tg-media-time="1"] .video-element {
    border-radius: 12px 12px 12px 5px !important;
}

html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-group="mid"] .msg-content-container.container--others[data-qq-tg-media-time="1"] .pic-element,
html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-group="mid"] .msg-content-container.container--others[data-qq-tg-media-time="1"] .pic-element img,
html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-group="mid"] .msg-content-container.container--others[data-qq-tg-media-time="1"] .video-element {
    border-radius: 5px 12px 12px 5px !important;
}

html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-group="last"] .msg-content-container.container--others[data-qq-tg-media-time="1"] .pic-element,
html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-group="last"] .msg-content-container.container--others[data-qq-tg-media-time="1"] .pic-element img,
html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-group="last"] .msg-content-container.container--others[data-qq-tg-media-time="1"] .video-element {
    border-radius: 5px 12px 12px 12px !important;
}

html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-group="first"] .msg-content-container.container--self[data-qq-tg-media-time="1"] .pic-element,
html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-group="first"] .msg-content-container.container--self[data-qq-tg-media-time="1"] .pic-element img,
html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-group="first"] .msg-content-container.container--self[data-qq-tg-media-time="1"] .video-element {
    border-radius: 12px 12px 5px 12px !important;
}

html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-group="mid"] .msg-content-container.container--self[data-qq-tg-media-time="1"] .pic-element,
html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-group="mid"] .msg-content-container.container--self[data-qq-tg-media-time="1"] .pic-element img,
html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-group="mid"] .msg-content-container.container--self[data-qq-tg-media-time="1"] .video-element {
    border-radius: 12px 5px 5px 12px !important;
}

html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-group="last"] .msg-content-container.container--self[data-qq-tg-media-time="1"] .pic-element,
html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-group="last"] .msg-content-container.container--self[data-qq-tg-media-time="1"] .pic-element img,
html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-group="last"] .msg-content-container.container--self[data-qq-tg-media-time="1"] .video-element {
    border-radius: 12px 5px 12px 12px !important;
}

/* Telegram 连续消息分组圆角与末条气泡 SVG 弯曲小尾巴（直连 dataset 属性，避免每条气泡触发 :has() 重算） */
html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-group="first"] .msg-content-container.container--others[data-qq-tg-inline-time="1"] {
    border-radius: var(--tg-bubble-radius) var(--tg-bubble-radius) var(--tg-bubble-radius) 5px !important;
}

html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-group="mid"] .msg-content-container.container--others[data-qq-tg-inline-time="1"] {
    border-radius: 5px var(--tg-bubble-radius) var(--tg-bubble-radius) 5px !important;
}

html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-group="last"] .msg-content-container.container--others[data-qq-tg-inline-time="1"] {
    border-radius: 5px var(--tg-bubble-radius) var(--tg-bubble-radius) 3px !important;
}

html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-group="first"] .msg-content-container.container--self[data-qq-tg-inline-time="1"] {
    border-radius: var(--tg-bubble-radius) var(--tg-bubble-radius) 5px var(--tg-bubble-radius) !important;
}

html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-group="mid"] .msg-content-container.container--self[data-qq-tg-inline-time="1"] {
    border-radius: var(--tg-bubble-radius) 5px 5px var(--tg-bubble-radius) !important;
}

html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container[data-qq-tg-group="last"] .msg-content-container.container--self[data-qq-tg-inline-time="1"] {
    border-radius: var(--tg-bubble-radius) 5px 3px var(--tg-bubble-radius) !important;
}

/* 独立消息或连续组末条：底部渲染 Telegram 标志性弯曲气泡尾角 */
html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container:not([data-qq-tg-group="first"]):not([data-qq-tg-group="mid"]) .msg-content-container.container--others[data-qq-tg-inline-time="1"]::after {
    content: "";
    position: absolute;
    left: -6px;
    bottom: -1px;
    width: 9px;
    height: 16px;
    background-color: var(--tg-bubble-other-bg);
    -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 9 16'%3E%3Cpath d='M9 0v16H0c3.6 0 6.5-2.6 7.5-6.2C8.3 6.8 9 3.5 9 0z' fill='%23000'/%3E%3C/svg%3E");
    mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 9 16'%3E%3Cpath d='M9 0v16H0c3.6 0 6.5-2.6 7.5-6.2C8.3 6.8 9 3.5 9 0z' fill='%23000'/%3E%3C/svg%3E");
    -webkit-mask-size: 100% 100%;
    mask-size: 100% 100%;
    pointer-events: none;
}

html body :is(.chat-msg-area__vlist, #ml-root.list) .message-container:not([data-qq-tg-group="first"]):not([data-qq-tg-group="mid"]) .msg-content-container.container--self[data-qq-tg-inline-time="1"]::after {
    content: "";
    position: absolute;
    right: -6px;
    bottom: -1px;
    width: 9px;
    height: 16px;
    background-color: var(--tg-bubble-self-bg);
    -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 9 16'%3E%3Cpath d='M9 0v16H0c3.6 0 6.5-2.6 7.5-6.2C8.3 6.8 9 3.5 9 0z' fill='%23000'/%3E%3C/svg%3E");
    mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 9 16'%3E%3Cpath d='M9 0v16H0c3.6 0 6.5-2.6 7.5-6.2C8.3 6.8 9 3.5 9 0z' fill='%23000'/%3E%3C/svg%3E");
    -webkit-mask-size: 100% 100%;
    mask-size: 100% 100%;
    transform: scaleX(-1);
    pointer-events: none;
}
`);
    }

    if (config.tgSideDrawer) {
        parts.push(`
/* ==================== 联动 ChatFolders：选中具体分组时消除「所有聊天」双重高亮（收窄 :has 作用域至 .sidebar .nav） ==================== */
html[data-clover-folders-active="1"] body .sidebar .nav:has(> .cf-rail .cf-folder-item[data-folder-active="true"]:not([data-folder-id="all"])) .nav-item:has(.tab-item-mask.is-active),
html[data-clover-folders-active="1"] body .sidebar .nav:has(> .cf-rail .cf-folder-item[data-folder-active="true"]:not([data-folder-id="all"])) .nav-item.nav-item-active {
    background-color: transparent !important;
    color: var(--tg-sidebar-icon) !important;
}

html[data-clover-folders-active="1"] body .sidebar .nav:has(> .cf-rail .cf-folder-item[data-folder-active="true"]:not([data-folder-id="all"])) .nav-item.nav-item-active::before {
    display: none !important;
}

/* ==================== 左侧栏汉堡按钮与 TG 侧滑主菜单抽屉 ==================== */
/* 启用顶部 TG 汉堡后，保留底部原生 ≡ 真实几何锚点（34x34 固定在左下角）并视觉透明，既消除双汉堡又保证 QQ 原生设置弹层可正常定位弹出 */
html body .sidebar .func-menu .func-menu__item_wrap:has(.func-menu-more-component) {
    position: fixed !important;
    left: 18px !important;
    bottom: 14px !important;
    width: 34px !important;
    height: 34px !important;
    opacity: 0 !important;
    pointer-events: none !important;
    overflow: visible !important;
    z-index: -1 !important;
}
body .qq-tg-hamburger-btn {
    position: relative;
    z-index: 2;
    width: calc(100% - 12px);
    height: calc(var(--tg-header-height) - 10px);
    border: none;
    border-radius: 10px;
    background: transparent;
    color: var(--tg-sidebar-icon);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    padding: 0;
    margin: 5px 6px;
    flex-shrink: 0;
    -webkit-app-region: no-drag !important;
    transition: background-color 0.14s ease, color 0.14s ease;
}

body .qq-tg-hamburger-btn * {
    -webkit-app-region: no-drag !important;
    pointer-events: none;
}

body .qq-tg-hamburger-btn:hover {
    background-color: var(--tg-sidebar-hover);
    color: #FFFFFF;
}

/* 静默代理触发原生「更多」弹层（收藏/文件/聊天记录管理/设置/锁定）时隐藏二级浮层，实现一级直达 */
html body.qq-tg-silent-more-menu .q-context-menu.more-menu,
html body.qq-tg-silent-more-menu .q-context-menu.q-context-menu__mixed-type {
    opacity: 0 !important;
    pointer-events: none !important;
    transition: none !important;
}

body .qq-tg-drawer-backdrop {
    position: fixed;
    top: 0;
    left: 0;
    width: 0;
    height: 0;
    z-index: 9998;
    background: rgba(0, 0, 0, 0.42);
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    -webkit-app-region: unset !important;
    app-region: unset !important;
    transition: opacity 0.18s ease;
}

body .qq-tg-drawer-backdrop.is-open {
    inset: 0;
    width: auto;
    height: auto;
    visibility: visible;
    opacity: 1;
    pointer-events: auto;
    -webkit-app-region: no-drag !important;
    app-region: no-drag !important;
}

body .qq-tg-drawer {
    position: fixed;
    top: 0;
    left: 0;
    bottom: 0;
    width: 272px;
    max-width: 82vw;
    z-index: 9999;
    background-color: var(--tg-bg-panel);
    color: var(--tg-text-primary);
    box-shadow: var(--tg-shadow-dialog);
    display: flex;
    flex-direction: column;
    transform: translateX(-100%);
    visibility: hidden;
    pointer-events: none;
    transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.2s ease;
    -webkit-app-region: unset !important;
    app-region: unset !important;
    user-select: none;
}

body .qq-tg-drawer:not(.is-open) * {
    -webkit-app-region: unset !important;
    app-region: unset !important;
}

body .qq-tg-drawer.is-open {
    transform: translateX(0);
    visibility: visible;
    pointer-events: auto;
    -webkit-app-region: no-drag !important;
    app-region: no-drag !important;
}

body .qq-tg-drawer.is-open * {
    -webkit-app-region: no-drag !important;
    app-region: no-drag !important;
}

body .qq-tg-drawer__header {
    padding: 24px 20px 16px;
    border-bottom: 1px solid var(--tg-divider);
    display: flex;
    flex-direction: column;
    gap: 8px;
}

body .qq-tg-drawer__profile-btn {
    border: none;
    background: transparent;
    padding: 6px;
    margin: -6px;
    border-radius: 10px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
    cursor: pointer;
    text-align: left;
    transition: background-color 0.14s ease;
}

body .qq-tg-drawer__profile-btn:hover {
    background-color: var(--tg-bg-hover);
}

body .qq-tg-drawer__avatar {
    width: 52px;
    height: 52px;
    border-radius: 50%;
    overflow: hidden;
    background: var(--tg-accent);
    color: #FFFFFF;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    font-weight: 600;
}

body .qq-tg-drawer__avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}

body .qq-tg-drawer__name-row {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
}

body .qq-tg-drawer__status-btn {
    border: 1px solid var(--tg-divider);
    background: var(--tg-bg-recess);
    color: var(--tg-text-secondary);
    font-size: 11px;
    line-height: 18px;
    padding: 1px 8px;
    border-radius: 999px;
    cursor: pointer;
    flex-shrink: 0;
    transition: background-color 0.14s ease, color 0.14s ease, border-color 0.14s ease;
}

body .qq-tg-drawer__status-btn:hover {
    background: var(--tg-accent-soft);
    color: var(--tg-accent);
    border-color: var(--tg-accent);
}

body .qq-tg-drawer__name {
    font-size: 15px;
    font-weight: 600;
    color: var(--tg-text-primary);
    line-height: 20px;
}

body .qq-tg-drawer__sub {
    font-size: 12px;
    color: var(--tg-link-text);
    line-height: 16px;
    border: none;
    background: transparent;
    padding: 4px 6px;
    margin: -4px -6px;
    border-radius: 6px;
    cursor: pointer;
    text-align: left;
    max-width: calc(100% + 12px);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    transition: background-color 0.14s ease;
}

body .qq-tg-drawer__sub:hover {
    background-color: var(--tg-bg-hover);
}

body .qq-tg-drawer__sig-input {
    width: 100%;
    box-sizing: border-box;
    padding: 5px 8px;
    font-size: 12px;
    line-height: 16px;
    border-radius: 6px;
    border: 1px solid var(--tg-accent);
    background-color: var(--tg-bg-input);
    color: var(--tg-text-primary);
    outline: none;
    user-select: text;
}

body .qq-tg-drawer__list {
    flex: 1;
    overflow-y: auto;
    padding: 8px 0;
}

body .qq-tg-drawer__item {
    width: 100%;
    height: 44px;
    padding: 0 20px;
    border: none;
    background: transparent;
    color: var(--tg-text-primary);
    display: flex;
    align-items: center;
    gap: 18px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    text-align: left;
    transition: background-color 0.12s ease;
}

body .qq-tg-drawer__item:hover {
    background-color: var(--tg-bg-hover);
}

body .qq-tg-drawer__item-icon {
    width: 22px;
    height: 22px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: var(--tg-icon-secondary);
    flex-shrink: 0;
}

body .qq-tg-drawer__item-label {
    flex: 1;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

body .qq-tg-drawer__switch {
    width: 34px;
    height: 18px;
    border-radius: 999px;
    background-color: var(--tg-border-strong);
    position: relative;
    transition: background-color 0.16s ease;
    flex-shrink: 0;
}

body .qq-tg-drawer__switch::after {
    content: "";
    position: absolute;
    top: 2px;
    left: 2px;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background-color: var(--tg-bg-panel);
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
    transition: transform 0.16s ease;
}

body .qq-tg-drawer__switch.is-on {
    background-color: var(--tg-accent);
}

body .qq-tg-drawer__switch.is-on::after {
    transform: translateX(16px);
}

body .qq-tg-drawer__footer {
    padding: 14px 20px 18px;
    font-size: 12px;
    line-height: 18px;
    color: var(--tg-text-muted);
}
`);
    }

    if (config.tgHeaderEnhance) {
        parts.push(`
/* ==================== 聊天顶栏双行标题与右侧群面板一键切换按钮 ==================== */
body .chat-header__contact-name[data-qq-tg-split="1"] {
    display: none !important;
}

body .qq-tg-header-meta {
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-width: 0;
    gap: 1px;
    padding-right: 8px;
}

body .qq-tg-header-meta__title {
    font-size: 14px;
    font-weight: 600;
    line-height: 19px;
    color: var(--tg-text-primary);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

body .qq-tg-header-meta__sub {
    font-size: 12px;
    font-weight: 400;
    line-height: 16px;
    color: var(--tg-text-muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

body .qq-tg-panel-toggle-btn,
body .qq-tg-search-msg-btn,
body .qq-tg-list-collapse-btn {
    width: 32px;
    height: 32px;
    border: none;
    border-radius: 8px;
    background: transparent;
    color: var(--tg-icon-secondary);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    flex-shrink: 0;
    -webkit-app-region: no-drag !important;
    transition: background-color 0.12s ease, color 0.12s ease;
}

body .qq-tg-list-collapse-btn {
    margin-right: 6px;
}

body .qq-tg-panel-toggle-btn:hover,
body .qq-tg-search-msg-btn:hover,
body .qq-tg-list-collapse-btn:hover {
    background-color: var(--tg-bg-hover);
    color: var(--tg-text-primary);
}

body .qq-tg-panel-toggle-btn.is-active,
body .qq-tg-list-collapse-btn.is-active {
    color: var(--tg-accent);
}
`);
    }

    if (config.tgComposerAndShortcuts && config.compactComposer !== false) {
        parts.push(`
/* ==================== 输入栏左置回形针与 TG 附件浮层菜单 (对齐 TG 7.5.3) ==================== */
body .qq-tg-attach-btn {
    border: none;
    background: transparent;
    color: var(--tg-icon-secondary);
}

html body .chat-input-area:has(.forward-ops:not([style*="display: none"])) > .qq-tg-attach-btn {
    display: none !important;
}

html body .chat-input-area[data-qq-tg-attach-mounted="1"]:not(:has(.forward-ops:not([style*="display: none"]))) {
    grid-template-columns: 36px minmax(0, 1fr) auto auto !important;
    position: relative !important;
}

html body .chat-input-area[data-qq-tg-attach-mounted="1"]:not(:has(.forward-ops:not([style*="display: none"]))) > .qq-tg-attach-btn {
    grid-column: 1 / 2 !important;
    grid-row: 2 / 3 !important;
    align-self: end !important;
    width: 34px;
    height: 36px;
    border: none;
    border-radius: 8px;
    background: transparent;
    color: var(--tg-icon-secondary);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: background-color 0.12s ease, color 0.12s ease;
}

html body .chat-input-area[data-qq-tg-attach-mounted="1"]:not(:has(.forward-ops:not([style*="display: none"]))) > .qq-tg-attach-btn:hover,
html body .chat-input-area[data-qq-tg-attach-mounted="1"]:not(:has(.forward-ops:not([style*="display: none"]))) > .qq-tg-attach-btn.is-open {
    background-color: var(--tg-bg-hover);
    color: var(--tg-text-primary);
}

body .qq-tg-attach-menu {
    position: fixed;
    z-index: 9995;
    min-width: 176px;
    padding: 6px 0;
    border-radius: 10px;
    background-color: var(--tg-bg-panel);
    border: 1px solid var(--tg-border-strong);
    box-shadow: var(--tg-shadow-menu);
    display: none;
    flex-direction: column;
    user-select: none;
}

body .qq-tg-attach-menu.is-open {
    display: flex;
}

body .qq-tg-attach-menu__item {
    height: 38px;
    padding: 0 16px;
    border: none;
    background: transparent;
    color: var(--tg-text-primary);
    display: flex;
    align-items: center;
    gap: 14px;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    text-align: left;
    transition: background-color 0.12s ease;
}

body .qq-tg-attach-menu__item:hover {
    background-color: var(--tg-bg-hover);
}

body .qq-tg-attach-menu__icon {
    width: 18px;
    height: 18px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: var(--tg-icon-secondary);
}

body .qq-tg-attach-menu__row--submenu {
    display: flex;
    align-items: stretch;
    transition: background-color 0.12s ease;
}

body .qq-tg-attach-menu__row--submenu:hover,
body .qq-tg-attach-menu__row--submenu.is-submenu-open {
    background-color: var(--tg-bg-hover);
}

body .qq-tg-attach-menu__item--split-main {
    flex: 1 1 auto;
    min-width: 0;
    padding-right: 8px;
}

body .qq-tg-attach-menu__item--split-main:hover {
    background-color: transparent;
}

body .qq-tg-attach-menu__submenu-trigger {
    width: 34px;
    height: 38px;
    padding: 0;
    border: none;
    background: transparent;
    color: var(--tg-icon-secondary);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    flex-shrink: 0;
    transition: color 0.12s ease, background-color 0.12s ease;
}

body .qq-tg-attach-menu__submenu-trigger:hover {
    color: var(--tg-text-primary);
    background-color: var(--tg-bg-pressed);
}

body .qq-tg-attach-submenu {
    position: fixed;
    z-index: 9996;
    min-width: 224px;
    padding: 6px 0;
    border-radius: 10px;
    background-color: var(--tg-bg-panel);
    border: 1px solid var(--tg-border-strong);
    box-shadow: var(--tg-shadow-menu);
    display: none;
    flex-direction: column;
    user-select: none;
}

body .qq-tg-attach-submenu.is-open {
    display: flex;
}

body .qq-tg-attach-submenu__divider {
    height: 1px;
    margin: 4px 12px;
    background-color: var(--tg-divider);
}

body .qq-tg-attach-submenu__row {
    display: flex;
    align-items: center;
    transition: background-color 0.12s ease;
}

body .qq-tg-attach-submenu__row:hover {
    background-color: var(--tg-bg-hover);
}

body .qq-tg-attach-submenu__item {
    flex: 1 1 auto;
    min-width: 0;
    height: 36px;
    padding: 0 14px;
    border: none;
    background: transparent;
    color: var(--tg-text-primary);
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    text-align: left;
}

body .qq-tg-attach-submenu__label {
    flex: 1 1 auto;
    min-width: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

body .qq-tg-attach-submenu__desc {
    flex-shrink: 0;
    font-size: 11.5px;
    font-weight: 400;
    color: var(--tg-text-muted);
    font-variant-numeric: tabular-nums;
    margin-left: 12px;
}

body .qq-tg-attach-submenu__check {
    width: 16px;
    height: 16px;
    border-radius: 4px;
    border: 1.5px solid var(--tg-icon-secondary);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    color: #FFFFFF;
    transition: background-color 0.12s ease, border-color 0.12s ease;
}

body .qq-tg-attach-submenu__check.is-checked {
    background-color: var(--tg-accent);
    border-color: var(--tg-accent);
}

body .qq-tg-attach-submenu__side-btn {
    width: 30px;
    height: 30px;
    margin-right: 6px;
    border: none;
    border-radius: 6px;
    background: transparent;
    color: var(--tg-icon-secondary);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    flex-shrink: 0;
    transition: background-color 0.12s ease, color 0.12s ease;
}

body .qq-tg-attach-submenu__side-btn:hover {
    background-color: var(--tg-bg-pressed);
    color: var(--tg-text-primary);
}

html body .chat-input-area[data-qq-tg-attach-mounted="1"]:not(:has(.forward-ops:not([style*="display: none"]))) > .msg-input {
    grid-column: 2 / 3 !important;
    grid-row: 2 / 3 !important;
}

html body .chat-input-area[data-qq-tg-attach-mounted="1"]:not(:has(.forward-ops:not([style*="display: none"]))) > .chat-func-bar {
    grid-column: 3 / 4 !important;
    grid-row: 2 / 3 !important;
}

html body .chat-input-area[data-qq-tg-attach-mounted="1"]:not(:has(.forward-ops:not([style*="display: none"]))) > .operation {
    grid-column: 4 / 5 !important;
    grid-row: 2 / 3 !important;
}

/* 将文件/图片/截图收纳进左侧回形针浮层，将聊天记录移至顶栏放大镜，底栏仅留 表情 + 语音 + 发送；采用零宽视觉隐藏保留原生点击链路与截图快捷键 */
html body .chat-input-area[data-qq-tg-attach-mounted="1"] .chat-func-bar .bar-icon:has([aria-label="文件"]),
html body .chat-input-area[data-qq-tg-attach-mounted="1"] .chat-func-bar .bar-icon[aria-label="文件"],
html body .chat-input-area[data-qq-tg-attach-mounted="1"] .chat-func-bar .bar-icon:has([aria-label="图片"]),
html body .chat-input-area[data-qq-tg-attach-mounted="1"] .chat-func-bar .bar-icon[aria-label="图片"],
html body .chat-input-area[data-qq-tg-attach-mounted="1"] .chat-func-bar .bar-icon:has([aria-label*="截图"]),
html body .chat-input-area[data-qq-tg-attach-mounted="1"] .chat-func-bar .bar-icon[aria-label*="截图"],
html body .chat-input-area[data-qq-tg-attach-mounted="1"] .chat-func-bar .bar-icon:has([aria-label*="聊天记录"]),
html body .chat-input-area[data-qq-tg-attach-mounted="1"] .chat-func-bar .bar-icon[aria-label*="聊天记录"],
html body .chat-input-area[data-qq-tg-attach-mounted="1"] .chat-func-bar .bar-icon:has([aria-label*="消息记录"]),
html body .chat-input-area[data-qq-tg-attach-mounted="1"] .chat-func-bar .bar-icon[aria-label*="消息记录"] {
    position: absolute !important;
    width: 0 !important;
    height: 0 !important;
    min-width: 0 !important;
    padding: 0 !important;
    margin: 0 !important;
    overflow: hidden !important;
    opacity: 0 !important;
    pointer-events: none !important;
}
`);
    }

    if (config.tgComposerAndShortcuts) {
        parts.push(`
/* ==================== TG 顶置回复预览栏 (.qq-tg-reply-bar) ==================== */
html body .chat-input-area[data-qq-tg-reply-mounted="1"]:not(:has(.forward-ops:not([style*="display: none"]))) {
    grid-template-rows: auto auto auto !important;
    max-height: 276px !important;
}

html body .chat-input-area[data-qq-tg-reply-mounted="1"]:not(:has(.forward-ops:not([style*="display: none"]))) > .expression-bar {
    grid-column: 1 / -1 !important;
    grid-row: 1 / 2 !important;
}

html body .chat-input-area[data-qq-tg-reply-mounted="1"]:not(:has(.forward-ops:not([style*="display: none"]))) > .qq-tg-reply-bar {
    grid-column: 1 / -1 !important;
    grid-row: 2 / 3 !important;
}

html body .chat-input-area[data-qq-tg-reply-mounted="1"]:not(:has(.forward-ops:not([style*="display: none"]))) > .qq-tg-attach-btn,
html body .chat-input-area[data-qq-tg-reply-mounted="1"]:not(:has(.forward-ops:not([style*="display: none"]))) > .msg-input,
html body .chat-input-area[data-qq-tg-reply-mounted="1"]:not(:has(.forward-ops:not([style*="display: none"]))) > .chat-func-bar,
html body .chat-input-area[data-qq-tg-reply-mounted="1"]:not(:has(.forward-ops:not([style*="display: none"]))) > .operation {
    grid-row: 3 / 4 !important;
}

html body .chat-input-area[data-qq-tg-reply-mounted="1"] .ExEditor-qq-msg-editor .editor-el__reply-wrapper,
html body .chat-input-area[data-qq-tg-reply-mounted="1"] .ExEditor-qq-msg-editor .editor-el__reply {
    position: absolute !important;
    width: 0 !important;
    height: 0 !important;
    min-width: 0 !important;
    min-height: 0 !important;
    margin: 0 !important;
    padding: 0 !important;
    border: 0 !important;
    overflow: hidden !important;
    visibility: hidden !important;
    opacity: 0 !important;
    pointer-events: none !important;
}

html body .chat-input-area[data-qq-tg-reply-mounted="1"] .ExEditor-qq-msg-editor[data-qq-tg-reply-empty="1"]::before {
    content: "输入消息..." !important;
    position: absolute !important;
    left: 6px !important;
    top: 8px !important;
    color: var(--tg-text-muted) !important;
    pointer-events: none !important;
    font-size: 14px !important;
    line-height: 20px !important;
}

html body .chat-input-area:has(.forward-ops:not([style*="display: none"])) > .qq-tg-reply-bar {
    display: none !important;
}

body .qq-tg-reply-bar {
    width: 100%;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 4px 0 8px;
    margin-bottom: 4px;
    border-bottom: 1px solid var(--tg-divider);
    cursor: text;
    user-select: none;
    -webkit-app-region: no-drag;
}

body .qq-tg-reply-bar__icon {
    width: 34px;
    height: 34px;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: var(--tg-link-text);
}

body .qq-tg-reply-bar__thumb {
    width: 34px;
    height: 34px;
    border-radius: 5px;
    overflow: hidden;
    flex-shrink: 0;
    background-color: var(--tg-bg-recess);
    background-size: cover;
    background-position: center;
}

body .qq-tg-reply-bar__thumb img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}

body .qq-tg-reply-bar__content {
    flex: 1 1 0%;
    min-width: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 2px;
}

body .qq-tg-reply-bar__author {
    font-size: 13px;
    font-weight: 600;
    line-height: 17px;
    color: var(--tg-link-text);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

body .qq-tg-reply-bar__text {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 12.5px;
    line-height: 17px;
    color: var(--tg-text-secondary);
    min-width: 0;
}

body .qq-tg-reply-bar__text-line {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

body .qq-tg-reply-bar__face {
    width: 16px;
    height: 16px;
    object-fit: contain;
    flex-shrink: 0;
}

body .qq-tg-reply-bar__close {
    width: 32px;
    height: 32px;
    border: none;
    border-radius: 50%;
    background: transparent;
    color: var(--tg-icon-secondary);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    cursor: pointer;
    transition: background-color 0.12s ease, color 0.12s ease;
}

body .qq-tg-reply-bar__close:hover {
    background-color: var(--tg-bg-hover);
    color: var(--tg-text-primary);
}
`);
    }

    return parts.join('\n');
}
