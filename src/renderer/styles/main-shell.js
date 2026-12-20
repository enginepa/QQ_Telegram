/*
 * Copyright (c) 2026 Engine
 * MIT License
 */

/**
 * 主窗口壳层、扁平标题栏、左侧极简导航栏与 Telegram 高信息密度会话列表样式。
 * 作用范围：kinds: ['main', 'chat']。
 * @param {import('../../shared/defaults.js').DEFAULT_CONFIG} config
 * @returns {string}
 */
export function buildMainShellCss(config) {
    if (!config.enabled) return '';

    const parts = [];
    const isCompact = config.listDensity === 'compact';
    const slimTopbar = config.slimTopbar !== false;
    const compactSidebarFolders = config.compactSidebarFolders !== false;

    if (config.sidebarStyle) {
        parts.push(`
/* ==================== 主容器与瘦身顶栏 (对齐 window.style) ==================== */
/* 彻底屏蔽 QQ 原生超级调色盘/多彩主题（is-colorful-theme）注入的 .q-miracle-background 与纹理层，防止顶栏/侧栏渗出深紫灰底色 */
html body .q-miracle-background,
html body .q-miracle-background__colorful_area,
html body .q-miracle-background__texture_area,
html body .texture-background-wrapper,
html body .texture-background {
    display: none !important;
    opacity: 0 !important;
    background: transparent !important;
    background-image: none !important;
}

html body .global-container[class],
html body.is-colorful-theme .global-container[class],
html body.is-colorful-theme[q-theme="dark"] .global-container[class],
html body[is-base-theme="true"] .global-container[class],
html body[is-simple-theme="true"] .global-container[class],
html body[is-simple-theme="true"][q-theme="dark"] .global-container[class],
html body[q-theme="dark"][is-base-theme="true"] .global-container[class],
html body.acrylic[q-platform="win32"][q-theme="dark"][is-base-theme="true"] .global-container[class],
html body[q-platform="win32"][is-base-theme="true"]:not([q-theme="dark"]):not(.acrylic) .global-container[class] {
    background: var(--tg-bg-nav) !important;
    background-image: none !important;
}

html body .dark-mode-overlay {
    display: none !important;
    background: transparent !important;
}

html body .global-container .container-content {
    margin: 0 !important;
    border-radius: 0 !important;
}

html body .global-container .container-topbar,
html body .global-container .topbar,
html body.is-colorful-theme .global-container .container-topbar,
html body.is-colorful-theme .global-container .topbar {
    position: relative !important;
    z-index: 3 !important;
    background: linear-gradient(
        to right,
        var(--tg-bg-sidebar) 0,
        var(--tg-bg-sidebar) var(--tg-sidebar-width),
        var(--tg-bg-panel) var(--tg-sidebar-width),
        var(--tg-bg-panel) 100%
    ) !important;
    border-bottom: none !important;
    box-shadow: none !important;
    /* 禁止对全宽 .topbar/.container-topbar/.topbar-content 施加 drag：.global-container 在 DOM 中晚于 .window-title-bar--ghost，
       Chromium 收集 DraggableRegion 时后序全宽 drag 会覆盖前序 .window-control-area 的 no-drag 导致按钮彻底无法点击；
       设为 none 让原生 .draggable-view 与左侧 .topbar-profile/.qq-logo 承担拖拽，同时保留右侧控制按钮可点击 */
    -webkit-app-region: none !important;
    app-region: none !important;
}

html body .global-container .topbar .topbar-content {
    -webkit-app-region: none !important;
    app-region: none !important;
}

html body .global-container .topbar .window-control-area,
html body .global-container .topbar .window-control-area * {
    -webkit-app-region: no-drag !important;
    app-region: no-drag !important;
}

${slimTopbar ? '' : `
/* 非紧凑顶栏模式：允许顶栏空白与资料容器拖拽，同时保留内部交互控件与窗口按钮可点击 */
html body .global-container .topbar .qq-logo,
html body .global-container .topbar .topbar-logo,
html body .global-container .topbar .topbar-profile,
html body .global-container .topbar .user-profile-card {
    -webkit-app-region: drag !important;
    app-region: drag !important;
}

html body .global-container .topbar .no-drag-region,
html body .global-container .topbar .user-avatar,
html body .global-container .topbar .avatar__status,
html body .global-container .topbar .profile-nickname__text,
html body .global-container .topbar .profile_signature,
html body .global-container .topbar .profile_signature_input,
html body .global-container .topbar input,
html body .global-container .topbar button,
html body .global-container .topbar [role="button"] {
    -webkit-app-region: no-drag !important;
    app-region: no-drag !important;
    pointer-events: auto !important;
}
`}

${slimTopbar ? `
/* 顶栏瘦身去存在感：宽屏下压缩至 28px，隐藏 QQ Logo 与冗长资料条，保留窗口拖拽与右上角控制区 */
html body:not([is-narrow="true"]) .global-container .container-topbar,
html body:not([is-narrow="true"]) .global-container .topbar,
html body:not([is-narrow="true"]) .global-container .topbar .topbar-content {
    height: var(--tg-topbar-height) !important;
    min-height: var(--tg-topbar-height) !important;
    max-height: var(--tg-topbar-height) !important;
    box-sizing: border-box !important;
}

/* 经典/窄屏模式 (body[is-narrow="true"])：折叠重复 Logo 与资料条消除大额头，顶部仅保留 28px 拖拽条（避开右侧 140px 窗口控制区） */
html body[is-narrow="true"] .global-container .container-topbar,
html body[is-narrow="true"] .global-container .topbar,
html body[is-narrow="true"] .global-container .topbar .topbar-content {
    height: auto !important;
    min-height: var(--tg-topbar-height) !important;
    max-height: none !important;
    box-sizing: border-box !important;
}

html body[is-narrow="true"] .global-container .topbar .topbar-content {
    position: relative !important;
    padding-top: var(--tg-topbar-height) !important;
}

html body[is-narrow="true"] .global-container .topbar .topbar-content::before {
    content: "" !important;
    position: absolute !important;
    top: 0 !important;
    left: 0 !important;
    right: 140px !important;
    height: var(--tg-topbar-height) !important;
    z-index: 2 !important;
    -webkit-app-region: drag !important;
    app-region: drag !important;
    pointer-events: auto !important;
}

html body[is-narrow="true"] .global-container .topbar .qq-logo,
html body[is-narrow="true"] .global-container .topbar .topbar-logo,
html body[is-narrow="true"] .global-container .topbar .topbar-profile,
html body[is-narrow="true"] .global-container .topbar .user-profile-card {
    display: none !important;
    height: 0 !important;
    min-height: 0 !important;
    padding: 0 !important;
    margin: 0 !important;
    overflow: hidden !important;
}

html body[is-narrow="true"] .global-container .topbar .main-search,
html body[is-narrow="true"] .global-container .topbar .main-search *,
html body[is-narrow="true"] .global-container .topbar .contact-adder-btn,
html body[is-narrow="true"] .global-container .topbar input,
html body[is-narrow="true"] .global-container .topbar button {
    -webkit-app-region: no-drag !important;
    app-region: no-drag !important;
}

html body:not([is-narrow="true"]) .global-container .topbar .qq-logo,
html body:not([is-narrow="true"]) .global-container .topbar .topbar-logo,
html body:not([is-narrow="true"]) .global-container .topbar .user-profile-card__content,
html body:not([is-narrow="true"]) .global-container .topbar .user-profile-card__tools {
    opacity: 0 !important;
    pointer-events: none !important;
    height: var(--tg-topbar-height) !important;
    overflow: hidden !important;
}

/* Electron 命中区规则：即使子元素已透明且禁用指针，只要仍带 no-drag/app-region:no-drag 就会阻止窗口拖动；仅对已隐藏的 Logo 与资料区（不覆盖右侧 .window-control-area）强制覆盖为 drag */
html body:not([is-narrow="true"]) .global-container .topbar .qq-logo,
html body:not([is-narrow="true"]) .global-container .topbar .qq-logo .no-drag-region,
html body:not([is-narrow="true"]) .global-container .topbar .topbar-logo,
html body:not([is-narrow="true"]) .global-container .topbar .topbar-logo .no-drag-region,
html body:not([is-narrow="true"]) .global-container .topbar .topbar-profile,
html body:not([is-narrow="true"]) .global-container .topbar .topbar-profile .no-drag-region,
html body:not([is-narrow="true"]) .global-container .topbar .user-profile-card,
html body:not([is-narrow="true"]) .global-container .topbar .user-profile-card *,
html body:not([is-narrow="true"]) .global-container .topbar .user-profile-card__content *,
html body:not([is-narrow="true"]) .global-container .topbar .profile_longnick.no-drag-region,
html body:not([is-narrow="true"]) .global-container .topbar .user-profile-card__long-nick.no-drag-region {
    -webkit-app-region: drag !important;
    app-region: drag !important;
}

/* 窗口控制按钮必须在所有 drag 规则之后声明高优先级 no-drag 与可点击，防止被顶栏拖拽热区吞掉点击 */
html body .global-container .topbar .window-control-area,
html body .global-container .topbar .window-control-area *,
html body .global-container .topbar .window-controls-container,
html body .global-container .topbar .window-controls-container *,
html body .window-title-bar--app .window-control-area,
html body .window-title-bar--app .window-control-area *,
html body .window-control-area,
html body .window-control-area * {
    -webkit-app-region: no-drag !important;
    app-region: no-drag !important;
    pointer-events: auto !important;
}

html body .window-title-bar--app,
html body .window-title-bar--app .window-control-area {
    height: var(--tg-topbar-height) !important;
    min-height: var(--tg-topbar-height) !important;
    align-items: center !important;
}

html body .window-title-bar--app .window-control-area > div {
    height: 26px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
}
` : ''}

html body .global-container .container-content .container-content-view[class],
html body.is-colorful-theme .global-container .container-content .container-content-view[class],
html body[q-theme="dark"] .global-container .container-content .container-content-view[class],
html body[is-base-theme="true"][q-theme="dark"] .global-container .container-content .container-content-view[class],
html body[is-simple-theme="true"][q-theme="dark"] .global-container .container-content .container-content-view[class] {
    background: var(--tg-bg-chat) !important;
}

body .topbar .topbar-divider {
    background-color: var(--tg-divider) !important;
}

body .titlebar .window-controls-container .window-icon-bg,
body .window-control-area .window-icon-bg {
    border-radius: 6px !important;
    transition: background-color 0.12s ease;
}

body .titlebar .window-controls-container .window-icon-bg:not(.inactive):hover,
body .window-control-area .window-icon-bg:hover {
    background-color: var(--tg-bg-hover) !important;
}

body .titlebar .window-controls-container div.window-icon-bg.window-close-bg:hover,
body .titlebar .window-controls-container div.window-icon-bg.window-close-bg:active {
    background-color: var(--tg-danger) !important;
    color: #FFFFFF !important;
}

/* ==================== 左侧极简功能导航栏 (.sidebar / .nav) ==================== */
html body .container-content .container-sidebar,
html body .sidebar,
html body .sidebar-nav[class],
html body.is-colorful-theme .sidebar-nav[class],
html body[q-theme="dark"] .sidebar-nav[class],
html body[is-base-theme="true"][q-theme="dark"] .sidebar-nav[class],
html body[is-simple-theme="true"][q-theme="dark"] .sidebar-nav[class] {
    background: var(--tg-bg-sidebar) !important;
    background-color: var(--tg-bg-sidebar) !important;
}

body .container-content .container-sidebar,
body .sidebar {
    width: var(--tg-sidebar-width) !important;
    min-width: var(--tg-sidebar-width) !important;
    border-right: 1px solid var(--tg-border) !important;
    box-shadow: none !important;
}

body .sidebar .sidebar__avatar .avatar,
body .sidebar .sidebar__avatar .avatar img,
body .sidebar .sidebar__avatar img,
body .online-avatar,
body .online-avatar img {
    border-radius: var(--tg-avatar-radius) !important;
}

body .sidebar .func-menu,
body .sidebar .func-menu .func-menu__item_wrap {
    display: flex !important;
    flex-direction: column !important;
    align-items: stretch !important;
    justify-content: center !important;
    width: 100% !important;
}

/* 侧边栏文件夹化 (对齐 window.style: windowFiltersWidth 72px + 图标+10px标签；内缩圆角胶囊态 + 3px 左侧指示条；兼容 ThemeCore [data-ct-sidebar-entry] 与 ChatFolders .cf-rail/.cf-folder-item) */
body .sidebar .nav .cf-rail {
    background: transparent !important;
    background-color: transparent !important;
    border-top: 1px solid var(--tg-divider) !important;
    padding: 4px 0 !important;
}

body .sidebar .nav .cf-rail .cf-rail__list {
    gap: 0 !important;
}

body .sidebar .nav .nav-item:not(.nav-item-weather),
body .sidebar .nav [data-ct-sidebar-entry="1"],
body .sidebar .nav [data-clover-folder-item="1"],
body .sidebar .nav .cf-folder-item {
    width: calc(100% - 12px) !important;
    height: 54px !important;
    min-width: 0 !important;
    max-width: calc(100% - 12px) !important;
    padding: 6px 4px !important;
    margin: 2px 6px !important;
    box-sizing: border-box !important;
    border-radius: 10px !important;
    position: relative !important;
    background: transparent !important;
    background-color: transparent !important;
    color: var(--tg-sidebar-icon) !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 4px !important;
    -webkit-app-region: no-drag !important;
    transition: background-color var(--tg-transition-fast), color var(--tg-transition-fast);
}

body .sidebar .nav [data-ct-sidebar-entry="1"]:hover,
body .sidebar .nav [data-clover-folder-item="1"]:hover,
body .sidebar .nav .cf-folder-item:hover {
    background-color: var(--tg-sidebar-hover) !important;
    color: #FFFFFF !important;
}

body .sidebar .nav [data-ct-sidebar-entry="1"][data-ct-sidebar-active="true"],
body .sidebar .nav [data-clover-folder-item="1"][data-folder-active="true"],
body .sidebar .nav .cf-folder-item[data-folder-active="true"] {
    background-color: var(--tg-sidebar-active) !important;
    color: var(--tg-sidebar-icon-active) !important;
}

body .sidebar .nav .nav-item.nav-item-active::before,
body .sidebar .nav .nav-item[aria-selected="true"]::before,
body .sidebar .nav .nav-item[data-active="true"]::before,
body .sidebar .nav .nav-item:has(.tab-item-mask.is-active)::before,
body .sidebar .nav [data-ct-sidebar-entry="1"][data-ct-sidebar-active="true"]::before,
body .sidebar .nav [data-clover-folder-item="1"][data-folder-active="true"]::before,
body .sidebar .nav .cf-folder-item[data-folder-active="true"]::before {
    content: "" !important;
    position: absolute !important;
    left: 0 !important;
    top: 50% !important;
    transform: translateY(-50%) !important;
    width: 3px !important;
    height: 22px !important;
    border-radius: 0 3px 3px 0 !important;
    background-color: var(--tg-sidebar-icon-active) !important;
    pointer-events: none !important;
}

body .sidebar .func-menu .func-menu__item,
body .sidebar-nav .func-menu__item {
    width: calc(100% - 12px) !important;
    height: 44px !important;
    min-width: 0 !important;
    max-width: calc(100% - 12px) !important;
    padding: 0 !important;
    margin: 2px 6px !important;
    box-sizing: border-box !important;
    border-radius: 10px !important;
    position: relative !important;
    background: transparent !important;
    background-color: transparent !important;
    color: var(--tg-sidebar-icon) !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    -webkit-app-region: no-drag !important;
    transition: background-color var(--tg-transition-fast), color var(--tg-transition-fast);
}

/* Telegram 文件夹轨道 10px 底部标签 */
body .sidebar .nav .nav-item:not(.nav-item-weather)::after {
    display: block !important;
    font-size: 10px !important;
    font-weight: 500 !important;
    line-height: 13px !important;
    letter-spacing: 0.01em;
    color: inherit !important;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 64px;
    flex-shrink: 0;
    pointer-events: none;
}

body .sidebar .nav .nav-item[aria-label*="消息"]::after,
body .sidebar .nav .nav-item:has([aria-label*="消息"])::after { content: "所有聊天"; }
body .sidebar .nav .nav-item[aria-label*="联系人"]::after,
body .sidebar .nav .nav-item:has([aria-label*="联系人"])::after { content: "联系人"; }
body .sidebar .nav .nav-item[aria-label*="空间"]::after,
body .sidebar .nav .nav-item:has([aria-label*="空间"])::after { content: "空间"; }
body .sidebar .nav .nav-item[aria-label*="频道"]::after,
body .sidebar .nav .nav-item:has([aria-label*="频道"])::after { content: "频道"; }
body .sidebar .nav .nav-item[aria-label*="会员"]::after,
body .sidebar .nav .nav-item:has([aria-label*="会员"])::after { content: "会员"; }
body .sidebar .nav .nav-item[aria-label*="更多"]::after,
body .sidebar .nav .nav-item:has([aria-label*="更多"])::after { content: "编辑"; }

${compactSidebarFolders ? `
/* 精简左侧文件夹导航轨：零宽视觉隐藏「空间 / 会员 / 编辑」，仅保留核心入口（所有聊天 / 联系人 / 频道），同时保留 ☰ 抽屉内点击代理链路 */
html body .sidebar .nav .nav-item:has([aria-label*="空间"]),
html body .sidebar .nav .nav-item[aria-label*="空间"],
html body .sidebar .nav .nav-item:has([aria-label*="会员"]),
html body .sidebar .nav .nav-item[aria-label*="会员"],
html body .sidebar .nav .nav-item.nav-item-more,
html body .sidebar .nav .nav-item[aria-label*="更多"] {
    position: absolute !important;
    width: 0 !important;
    height: 0 !important;
    min-width: 0 !important;
    min-height: 0 !important;
    padding: 0 !important;
    margin: 0 !important;
    overflow: hidden !important;
    opacity: 0 !important;
    pointer-events: none !important;
}
` : ''}

body .sidebar .nav .nav-item .q-svg-icon,
body .sidebar .nav .nav-item .q-icon,
body .sidebar .func-menu .func-menu__item .q-svg-icon,
body .sidebar .func-menu .func-menu__item .q-icon {
    color: inherit !important;
}

/* 保证图标与外层容器（含空间/会员的 .nav-item-activator）统一为 26px，杜绝把下方 10px 标签挤出裁切 */
body .sidebar .nav .nav-item .icon-item,
body .sidebar .nav .nav-item > .q-badge,
body .sidebar .nav .nav-item > .nav-item-activator,
body .sidebar .nav .nav-item > .nav-item-activator > .q-badge,
body .sidebar .nav .nav-item > .more-item,
body .sidebar .nav .nav-item > .more-item > .q-badge {
    width: auto !important;
    height: 26px !important;
    min-height: 26px !important;
    max-height: 26px !important;
    padding: 0 !important;
    margin: 0 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    position: relative !important;
    flex-shrink: 0 !important;
}

body .sidebar .func-menu .func-menu__item .icon-item,
body .sidebar .func-menu .func-menu__item > .q-badge,
body .sidebar .func-menu-more-component .update-badge,
body .sidebar .item-mail__activator-wrapper,
body .sidebar .func-menu-more-component .sidebar-more-wrapper {
    width: 100% !important;
    height: 100% !important;
    padding: 0 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    position: relative !important;
}

body .sidebar .func-menu-more-component .update-badge .q-badge-sub,
body .sidebar .item-mail__badge .q-badge-sub {
    pointer-events: none;
}

body .sidebar .func-menu-more-component .sidebar-conflict-reminder-icon {
    top: 2px !important;
    right: 2px !important;
    width: 12px !important;
    height: 12px !important;
    font-size: 12px !important;
    line-height: 1 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    pointer-events: none;
}

body .sidebar .func-menu-more-component .sidebar-conflict-reminder-icon svg {
    width: 12px !important;
    height: 12px !important;
}

body .sidebar .func-menu-more-component .update-badge .q-badge-sub {
    top: 3px !important;
    right: 3px !important;
}

body .sidebar .item-mail__badge .q-badge-sub {
    right: calc(50% - 13px) !important;
    top: calc(50% - 12px) !important;
    left: auto !important;
    margin: 0 !important;
    transform: none !important;
}

body .sidebar .item-mail__badge .q-badge-dot,
body .sidebar .item-mail__badge .q-badge-dot__large,
body .sidebar-nav .q-badge-dot,
body .sidebar-nav .q-badge-dot__large {
    width: 7px !important;
    height: 7px !important;
    margin: 0 !important;
    border-radius: 50% !important;
    background-color: var(--tg-badge-bg) !important;
}

body .sidebar .q-tooltips__content,
body .sidebar-tooltips__content {
    margin-left: 8px !important;
}

body .func-menu .func-menu__item .icon-item:before,
body .nav .nav-item .icon-item:before {
    background: transparent !important;
}

body .nav .nav-item:hover,
body .func-menu .func-menu__item:hover {
    background-color: var(--tg-sidebar-hover) !important;
    color: #FFFFFF !important;
}

body .nav .nav-item.nav-item-active,
body .nav .nav-item[aria-selected="true"],
body .nav .nav-item[data-active="true"],
body .nav .nav-item:has(.tab-item-mask.is-active),
body .func-menu .func-menu__item.active {
    background: var(--tg-sidebar-active) !important;
    background-color: var(--tg-sidebar-active) !important;
    color: var(--tg-sidebar-icon-active) !important;
}

body .func-menu .func-menu__item.active:after {
    display: none !important;
}

body .nav .nav-divider {
    height: 1px !important;
    width: 24px !important;
    background: var(--tg-divider) !important;
    box-shadow: none !important;
}
`);
    }

    if (config.recentListStyle) {
        parts.push(`
/* ==================== 会话列表与搜索顶栏 (.two-col-layout / .recent-contact) ==================== */
body .two-col-layout .two-col-layout__aside {
    background-color: var(--tg-bg-list) !important;
    border-right: 1px solid var(--tg-border) !important;
}

/* 左侧搜索顶栏与右侧 .chat-header 严格等高 54px 对齐，空白区可拖动窗口，底部微弱分隔线为首条会话留出呼吸间距 */
body .contact-top,
body .contact-top-bar,
body .recent-contact .contact-top {
    position: relative !important;
    z-index: 20 !important;
    height: var(--tg-header-height) !important;
    min-height: var(--tg-header-height) !important;
    max-height: var(--tg-header-height) !important;
    box-sizing: border-box !important;
    padding: 10px 12px !important;
    align-items: center !important;
    background-color: var(--tg-bg-list) !important;
    border-bottom: 1px solid var(--tg-divider) !important;
    box-shadow: none !important;
    -webkit-app-region: drag !important;
}

body .recent-contact .list-toggler,
body .recent-contact .recent-contact-list {
    padding-top: 4px !important;
    box-sizing: border-box !important;
}

body .contact-top-bar .main-search,
body .contact-top-bar .main-search *,
body .contact-top-bar .q-search__input,
body .contact-top-bar .q-search__input *,
body .contact-top-bar .contact-adder-btn,
body .contact-top-bar button,
body .contact-top-bar input {
    -webkit-app-region: no-drag !important;
}

body .contact-top-bar .q-search__input {
    height: 34px !important;
    border-radius: 17px !important;
    padding-left: 12px !important;
}

body .contact-top-bar .q-search__input:focus-within {
    box-shadow: none !important;
    border-color: var(--tg-accent) !important;
}

body .contact-top-bar .q-search__input input:focus,
body .main-search__search-input:focus {
    box-shadow: none !important;
    outline: none !important;
}

body .main-search__search-input {
    border-radius: var(--tg-pill-radius) !important;
}

body .main-search .search-content {
    background-color: var(--tg-bg-elevated) !important;
    border: 1px solid var(--tg-border-strong) !important;
    border-radius: var(--tg-card-radius) !important;
    box-shadow: var(--tg-shadow-menu) !important;
}

body .main-search .search-content [class*="item"] {
    border-radius: 8px !important;
}

body .contact-adder-btn {
    width: 30px !important;
    height: 30px !important;
    box-sizing: border-box !important;
    border-radius: 50% !important;
    background-color: transparent !important;
    border: none !important;
    color: var(--tg-icon-secondary) !important;
    opacity: 0.72;
    transition: background-color 0.14s ease, opacity 0.14s ease, color 0.14s ease;
}

body .contact-adder-btn:hover {
    background-color: var(--tg-bg-hover) !important;
    color: var(--tg-text-primary) !important;
    opacity: 1;
}

body .pin-collapse-bar,
body .rc-pin-collapse {
    background: var(--tg-bg-recess) !important;
    border-top: 1px solid var(--tg-divider) !important;
    box-shadow: none !important;
    color: var(--tg-text-secondary) !important;
}

body .pin-collapse-bar:hover:before,
body .rc-pin-collapse:hover:before {
    background: var(--tg-bg-hover) !important;
}

body .pin-collapse-bar__text,
body .pin-collapse-bar span,
body .rc-pin-collapse span {
    color: var(--tg-text-secondary) !important;
    opacity: 1 !important;
}

/* Telegram 高信息密度会话行与内缩圆角卡片选中态 */
body .recent-contact .list-item,
body .recent-contact .across-mode.list-item,
body .recent-contact .recent-contact-item {
    border-bottom: none !important;
}

body .list-item--rounded-style .list-item__container:before,
body .list-item .list-item__container,
body .list-item .list-item__container:before,
body .list-item .list-item__container .list-item__content,
body .list-item .list-item__container .list-item__content:before,
body .across-mode.list-item:before,
body .recent-contact-item .item__content,
body .recent-contact-item .item__content:before {
    border-radius: 10px !important;
    transition: background-color var(--tg-transition-fast);
}

body .recent-contact-item .item__content,
body .recent-contact .list-item .list-item__container .list-item__content {
    width: calc(100% - 12px) !important;
    margin: 2px 6px !important;
    box-sizing: border-box !important;
}

/* 置顶未选中项采用极克制底色，避免灰块割裂 */
body .recent-contact-item.recent-contact-item--top:not(.recent-contact-item--selected) .item__content {
    background-color: var(--tg-bg-pinned) !important;
}

${isCompact ? `
/* 对齐 dialogs.style: 62px 视觉行高（58px 内缩圆角卡片 + 上下 2px 留白），46px 圆形头像 */
body .recent-contact .list-item .list-item__container,
body .recent-contact .recent-contact-item .item__content {
    height: 58px !important;
    box-sizing: border-box !important;
    padding: 6px 10px !important;
    align-items: center !important;
}

body .recent-contact-item .item__avatar,
body .recent-contact-item .item__avatar .avatar {
    width: 46px !important;
    height: 46px !important;
}
` : `
body .recent-contact .list-item .list-item__container,
body .recent-contact .recent-contact-item .item__content {
    height: 64px !important;
    box-sizing: border-box !important;
    padding: 8px 10px !important;
    align-items: center !important;
}

body .recent-contact-item .item__avatar,
body .recent-contact-item .item__avatar .avatar {
    width: 48px !important;
    height: 48px !important;
}
`}

body .list-item .list-item__container .list-item__content:hover,
body .list-item--rounded-style .list-item__container:hover:before,
body .across-mode.list-item:hover:before,
body .recent-contact-item:not(.recent-contact-item--selected):hover .item__content,
body .recent-contact-item:not(.recent-contact-item--selected):hover .item__content:before {
    background: var(--tg-bg-hover) !important;
    background-color: var(--tg-bg-hover) !important;
}

body .list-item .list-item__container .list-item__content:active,
body .list-item--rounded-style .list-item__container:active:before,
body .across-mode.list-item:active:before,
body .recent-contact-item:not(.recent-contact-item--selected):active .item__content,
body .recent-contact-item:not(.recent-contact-item--selected):active .item__content:before {
    background: var(--tg-bg-pressed) !important;
    background-color: var(--tg-bg-pressed) !important;
}

/* Telegram 标志性当前会话实心主题蓝底 + 纯白字阶 */
html body .recent-contact .across-mode.list-item--selected[class]:before,
html body .recent-contact .list-item--selected[class] .list-item__content[class],
html body .recent-contact .list-item .list-item__container .list-item__content.active[class],
html body .recent-contact .recent-contact-item.recent-contact-item--selected[class] .item__content[class],
html body .recent-contact .recent-contact-item.recent-contact-item--selected[class] .item__content[class]:before,
html body .recent-contact-item.recent-contact-item--top.recent-contact-item--selected[class] .item__content[class],
html body .recent-contact-item.recent-contact-item--top.recent-contact-item--selected[class] .item__content[class]:before {
    background: var(--tg-bg-active-row) !important;
    background-color: var(--tg-bg-active-row) !important;
    box-shadow: none !important;
}

html body .recent-contact .across-mode.list-item--selected[class]:hover:before,
html body .recent-contact .list-item--selected[class] .list-item__content[class]:hover,
html body .recent-contact .recent-contact-item.recent-contact-item--selected[class]:hover .item__content[class],
html body .recent-contact .recent-contact-item.recent-contact-item--selected[class]:hover .item__content[class]:before,
html body .recent-contact-item.recent-contact-item--top.recent-contact-item--selected[class]:hover .item__content[class],
html body .recent-contact-item.recent-contact-item--top.recent-contact-item--selected[class]:hover .item__content[class]:before {
    background: var(--tg-bg-active-row-hover) !important;
    background-color: var(--tg-bg-active-row-hover) !important;
}

body .list-item--selected .list-item__title,
body .list-item--selected .list-item__title *,
body .recent-contact-item--selected .item__title,
body .recent-contact-item--selected .item__title * {
    color: var(--tg-active-row-text) !important;
}

body .list-item--selected .list-item__title .secondary-info,
body .list-item--selected .list-item__summary,
body .list-item--selected .list-item__summary *,
body .recent-contact-item--selected .item__title .secondary-info,
body .recent-contact-item--selected .item__summary,
body .recent-contact-item--selected .item__summary * {
    color: var(--tg-active-row-muted) !important;
}

/* 选中会话上的未读角标反色为白底蓝字（tdesktop 经典细节） */
body .recent-contact-item--selected .summary-bubble .q-badge-num,
body .recent-contact-item--selected .summary-bubble .q-badge-text,
body .list-item--selected .summary-bubble .q-badge-num,
body .list-item--selected .summary-bubble .q-badge-text {
    background-color: #FFFFFF !important;
    color: var(--tg-bg-active-row) !important;
}

body .list-item .list-item__avatar .avatar,
body .list-item .list-item__avatar .avatar img,
body .list-item .list-item__avatar img,
body .recent-contact-item .item__avatar .avatar,
body .recent-contact-item .item__avatar .avatar img,
body .recent-contact-item .item__avatar img {
    border-radius: var(--tg-avatar-radius) !important;
    border: none !important;
    box-shadow: none !important;
}

body .list-item .list-item__title .main-info,
body .recent-contact-item .item__title .main-info,
body .recent-contact-item .item__title {
    font-size: 14px;
    line-height: 20px;
    font-weight: 600;
    color: var(--tg-text-primary);
}

body .recent-contact-item .item__summary {
    font-size: 13px;
    line-height: 18px;
}

body .list-item .list-item__title .secondary-info,
body .recent-contact-item .item__title .secondary-info {
    font-variant-numeric: tabular-nums;
    font-size: 12px;
    font-weight: 400;
    color: var(--tg-text-muted);
}

body .list-item .summary-bubble .q-badge-num,
body .list-item .summary-bubble .q-badge-text,
body .recent-contact-item .summary-bubble .q-badge-num,
body .recent-contact-item .summary-bubble .q-badge-text {
    border-radius: var(--tg-pill-radius) !important;
    font-variant-numeric: tabular-nums;
    font-weight: 600 !important;
    min-width: 18px;
    padding: 0 5px !important;
}

/* ==================== 会话列表两截收起（一截 68px 迷你头像栏 / 二截 0px 沉浸隐藏） ==================== */
html body:not([is-narrow="true"]) .two-col-layout .two-col-layout__aside {
    transition: width 0.18s cubic-bezier(0.2, 0.8, 0.2, 1), flex-basis 0.18s cubic-bezier(0.2, 0.8, 0.2, 1), min-width 0.18s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.16s ease !important;
}

/* 一截收起：迷你头像栏（68px，保留圆形头像、右上角悬浮未读角标与激活态，搜索栏缩为单图标） */
html[data-qq-tg-list-mode="compact"] body:not([is-narrow="true"]) .two-col-layout .two-col-layout__aside {
    width: 68px !important;
    min-width: 68px !important;
    max-width: 68px !important;
    flex: 0 0 68px !important;
    flex-basis: 68px !important;
    overflow: hidden !important;
}

html[data-qq-tg-list-mode="compact"] body:not([is-narrow="true"]) .two-col-layout__aside > .resize-handler {
    display: none !important;
    pointer-events: none !important;
}

html[data-qq-tg-list-mode="compact"] body:not([is-narrow="true"]) .contact-top,
html[data-qq-tg-list-mode="compact"] body:not([is-narrow="true"]) .contact-top-bar,
html[data-qq-tg-list-mode="compact"] body:not([is-narrow="true"]) .recent-contact .contact-top {
    padding: 10px 0 !important;
    justify-content: center !important;
}

html[data-qq-tg-list-mode="compact"] body:not([is-narrow="true"]) .contact-top-bar .contact-adder-btn,
html[data-qq-tg-list-mode="compact"] body:not([is-narrow="true"]) .contact-top-bar .top-bar__adder {
    display: none !important;
}

html[data-qq-tg-list-mode="compact"] body:not([is-narrow="true"]) .contact-top-bar .main-search {
    width: 36px !important;
    min-width: 36px !important;
    max-width: 36px !important;
    flex: 0 0 36px !important;
    margin: 0 !important;
    cursor: pointer !important;
}

html[data-qq-tg-list-mode="compact"] body:not([is-narrow="true"]) .contact-top-bar .q-search__input {
    width: 36px !important;
    min-width: 36px !important;
    height: 34px !important;
    padding: 0 !important;
    justify-content: center !important;
    border-radius: 50% !important;
    cursor: pointer !important;
}

html[data-qq-tg-list-mode="compact"] body:not([is-narrow="true"]) .contact-top-bar .q-search__input input,
html[data-qq-tg-list-mode="compact"] body:not([is-narrow="true"]) .contact-top-bar .q-search__input .q-search__clear,
html[data-qq-tg-list-mode="compact"] body:not([is-narrow="true"]) .contact-top-bar .q-search__input .q-input__inner {
    width: 0 !important;
    min-width: 0 !important;
    flex: 0 0 0px !important;
    padding: 0 !important;
    margin: 0 !important;
    opacity: 0 !important;
    pointer-events: none !important;
}

html[data-qq-tg-list-mode="compact"] body:not([is-narrow="true"]) .contact-top-bar .q-search__input .q-search__icon,
html[data-qq-tg-list-mode="compact"] body:not([is-narrow="true"]) .contact-top-bar .q-search__input .q-icon {
    margin: 0 !important;
}

html[data-qq-tg-list-mode="compact"] body:not([is-narrow="true"]) .recent-contact .recent-contact-item {
    padding: 0 !important;
    margin: 2px 6px !important;
    width: calc(100% - 12px) !important;
    box-sizing: border-box !important;
}

html[data-qq-tg-list-mode="compact"] body:not([is-narrow="true"]) .recent-contact .recent-contact-item .item__content {
    position: relative !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    padding: 0 !important;
    gap: 0 !important;
    overflow: visible !important;
}

html[data-qq-tg-list-mode="compact"] body:not([is-narrow="true"]) .recent-contact .recent-contact-item .item__avatar {
    margin: 0 !important;
    flex-shrink: 0 !important;
}

html[data-qq-tg-list-mode="compact"] body:not([is-narrow="true"]) .recent-contact .recent-contact-item .item__info {
    position: static !important;
    width: 0 !important;
    min-width: 0 !important;
    flex: 0 0 0px !important;
    padding: 0 !important;
    margin: 0 !important;
    overflow: visible !important;
}

html[data-qq-tg-list-mode="compact"] body:not([is-narrow="true"]) .recent-contact .recent-contact-item .item__title,
html[data-qq-tg-list-mode="compact"] body:not([is-narrow="true"]) .recent-contact .recent-contact-item .summary-main {
    display: none !important;
}

html[data-qq-tg-list-mode="compact"] body:not([is-narrow="true"]) .recent-contact .recent-contact-item .item__summary {
    position: static !important;
    overflow: visible !important;
    margin: 0 !important;
    padding: 0 !important;
}

html[data-qq-tg-list-mode="compact"] body:not([is-narrow="true"]) .recent-contact .recent-contact-item .summary-bubble {
    position: absolute !important;
    top: 4px !important;
    right: 4px !important;
    margin: 0 !important;
    z-index: 3 !important;
    pointer-events: none !important;
}

html[data-qq-tg-list-mode="compact"] body:not([is-narrow="true"]) .pin-collapse-bar__text,
html[data-qq-tg-list-mode="compact"] body:not([is-narrow="true"]) .rc-pin-collapse span {
    display: none !important;
}

html[data-qq-tg-list-mode="compact"] body:not([is-narrow="true"]) .cf-filtered-list__header {
    padding-left: 0 !important;
    padding-right: 0 !important;
    justify-content: center !important;
    font-size: 11px !important;
}

html[data-qq-tg-list-mode="compact"] body:not([is-narrow="true"]) .cf-filtered-list [class*="info"],
html[data-qq-tg-list-mode="compact"] body:not([is-narrow="true"]) .cf-filtered-list [class*="title"],
html[data-qq-tg-list-mode="compact"] body:not([is-narrow="true"]) .cf-filtered-list [class*="summary"],
html[data-qq-tg-list-mode="compact"] body:not([is-narrow="true"]) .cf-filtered-list [class*="name"] {
    display: none !important;
}

html[data-qq-tg-list-mode="compact"] body:not([is-narrow="true"]) .cf-filtered-list [class*="item"] {
    justify-content: center !important;
    padding-left: 0 !important;
    padding-right: 0 !important;
}

/* 二截收起：彻底隐藏会话列表（0px 沉浸单栏聊天画布） */
html[data-qq-tg-list-mode="hidden"] body:not([is-narrow="true"]) .two-col-layout .two-col-layout__aside {
    width: 0 !important;
    min-width: 0 !important;
    max-width: 0 !important;
    flex: 0 0 0px !important;
    flex-basis: 0 !important;
    border: none !important;
    margin: 0 !important;
    padding: 0 !important;
    opacity: 0 !important;
    pointer-events: none !important;
    overflow: hidden !important;
}
`);
    }

    return parts.join('\n') + (config.experimentalBackdropEnabled === true ? buildMainShellSurfaceCss(config) : '');
}

function buildMainShellSurfaceCss(config) {
    const sShell = config.surfaceShell || 'dwm';
    const sSearch = config.surfaceSearch || 'dwm';
    const sList = config.surfaceList || 'dwm';
    const sHeader = config.surfaceChatHeader || 'solid';
    const sCanvas = config.surfaceChatCanvas || 'solid';
    const sComposer = config.surfaceComposer || 'solid';

    const anyDwm = [sShell, sSearch, sList, sHeader, sCanvas, sComposer].includes('dwm');
    const leftGlass = sSearch === 'glass' || sList === 'glass';

    const chunks = [];

    if (anyDwm) {
        chunks.push(`
/* ==================== 实验性界面材质（根容器 DWM 透传） ==================== */
html,
html body,
html body #app,
html body .global-container[class],
html body.is-colorful-theme .global-container[class],
html body.is-colorful-theme[q-theme="dark"] .global-container[class],
html body[is-base-theme="true"] .global-container[class],
html body[is-simple-theme="true"] .global-container[class],
html body[q-theme="dark"][is-base-theme="true"] .global-container[class],
html body .global-container .container-content,
html body .two-col-layout {
    background: transparent !important;
    background-color: transparent !important;
    background-image: none !important;
}
`);
    }

    if (sShell === 'dwm') {
        chunks.push(`
/* 顶栏、左侧导航栏与 ChatFolders 分组轨透传 DWM 基础层 */
html body,
html body .sidebar .nav .cf-rail {
    --clover-cf-rail-bg: transparent;
    --clover-cf-icon: var(--tg-dwm-shell-icon);
    --clover-cf-icon-active: var(--tg-dwm-shell-icon-active);
    --clover-cf-hover-bg: var(--tg-dwm-shell-hover);
    --clover-cf-active-bg: var(--tg-dwm-shell-active);
}

html body .global-container .container-topbar,
html body .global-container .topbar,
html body.is-colorful-theme .global-container .container-topbar,
html body.is-colorful-theme .global-container .topbar,
html body .container-content .container-sidebar,
html body .sidebar,
html body .sidebar-nav[class],
html body.is-colorful-theme .sidebar-nav[class],
html body[q-theme="dark"] .sidebar-nav[class],
html body[is-base-theme="true"][q-theme="dark"] .sidebar-nav[class],
html body[is-simple-theme="true"][q-theme="dark"] .sidebar-nav[class] {
    background: var(--tg-dwm-shell-tint) !important;
    background-color: var(--tg-dwm-shell-tint) !important;
    background-image: none !important;
    border-right-color: transparent !important;
}

body .sidebar .nav .cf-rail {
    border-top-color: var(--tg-dwm-hairline) !important;
}

body .sidebar .nav .nav-item:not(.nav-item-weather),
body .sidebar .nav [data-ct-sidebar-entry="1"],
body .sidebar .nav [data-clover-folder-item="1"],
body .sidebar .nav .cf-folder-item,
body .sidebar .func-menu .func-menu__item,
body .sidebar-nav .func-menu__item,
body .qq-tg-hamburger-btn {
    color: var(--tg-dwm-shell-icon) !important;
}

body .sidebar .nav .nav-item:hover,
body .sidebar .nav [data-ct-sidebar-entry="1"]:hover,
body .sidebar .nav [data-clover-folder-item="1"]:hover,
body .sidebar .nav .cf-folder-item:hover,
body .sidebar .func-menu .func-menu__item:hover,
body .qq-tg-hamburger-btn:hover {
    background-color: var(--tg-dwm-shell-hover) !important;
    color: var(--tg-text-primary) !important;
}

body .sidebar .nav .nav-item.nav-item-active,
body .sidebar .nav .nav-item[aria-selected="true"],
body .sidebar .nav .nav-item[data-active="true"],
body .sidebar .nav .nav-item:has(.tab-item-mask.is-active),
body .sidebar .nav [data-ct-sidebar-entry="1"][data-ct-sidebar-active="true"],
body .sidebar .nav [data-clover-folder-item="1"][data-folder-active="true"],
body .sidebar .nav .cf-folder-item[data-folder-active="true"] {
    background: var(--tg-dwm-shell-active) !important;
    background-color: var(--tg-dwm-shell-active) !important;
    color: var(--tg-dwm-shell-icon-active) !important;
}

/* WinUI 3 内圆角与 1px 细描边：统一采用 10px 内圆角；二截收起时平滑移交至右侧聊天主区 */
html body .two-col-layout .two-col-layout__aside {
    border-top-left-radius: 10px !important;
    border-top: 1px solid var(--tg-dwm-hairline) !important;
    border-left: 1px solid var(--tg-dwm-hairline) !important;
    overflow: hidden !important;
}

html[data-qq-tg-list-mode="hidden"] body:not([is-narrow="true"]) .two-col-layout .two-col-layout__main {
    border-top-left-radius: 10px !important;
    border-top: 1px solid var(--tg-dwm-hairline) !important;
    border-left: 1px solid var(--tg-dwm-hairline) !important;
    overflow: hidden !important;
}
`);
    }

    if (leftGlass) {
        chunks.push(`
/* 左侧启用聊天背景毛玻璃时，将连续聊天壁纸铺设在 .container-content-view 底层供左右毛玻璃面板模糊 */
html body .global-container .container-content .container-content-view[class],
html body.is-colorful-theme .global-container .container-content .container-content-view[class],
html body[q-theme="dark"] .global-container .container-content .container-content-view[class] {
    position: relative !important;
    isolation: isolate;
    overflow: hidden !important;
    background-color: var(--tg-bg-chat) !important;
}

html body .global-container .container-content .container-content-view::before {
    content: "" !important;
    position: absolute !important;
    inset: -24px !important;
    z-index: 0 !important;
    pointer-events: none !important;
    background-color: var(--tg-bg-chat);
    background-image: var(--tg-wallpaper-image, none);
    background-size: var(--tg-wallpaper-size, auto);
    background-repeat: var(--tg-wallpaper-repeat, repeat);
    background-position: var(--tg-wallpaper-position, center center);
    filter: blur(var(--tg-wallpaper-blur, 0px));
    transform: translateZ(0);
}

html body .global-container .container-content .container-content-view::after {
    content: "" !important;
    position: absolute !important;
    inset: 0 !important;
    z-index: 0 !important;
    pointer-events: none !important;
    background-color: rgba(8, 13, 20, var(--tg-wallpaper-darken, 0));
}

html body .global-container .container-content .container-content-view > * {
    position: relative;
    z-index: 1;
}
`);
    }

    if (sSearch !== 'solid' || sList !== 'solid') {
        chunks.push(`
html body .two-col-layout .two-col-layout__aside {
    background: transparent !important;
    background-color: transparent !important;
    border-right: 1px solid ${sSearch === 'glass' || sList === 'glass' ? 'var(--tg-glass-border)' : 'var(--tg-dwm-hairline)'} !important;
}
`);
    }

    if (sSearch === 'dwm') {
        chunks.push(`
html body .contact-top,
html body .contact-top-bar,
html body .recent-contact .contact-top {
    background: var(--tg-dwm-layer-fill) !important;
    background-color: var(--tg-dwm-layer-fill) !important;
    border-bottom: 1px solid var(--tg-dwm-hairline) !important;
}
`);
    } else if (sSearch === 'glass') {
        chunks.push(`
html body .contact-top,
html body .contact-top-bar,
html body .recent-contact .contact-top {
    background: var(--tg-glass-fill) !important;
    background-color: var(--tg-glass-fill) !important;
    backdrop-filter: blur(var(--tg-glass-blur, 18px)) saturate(1.35) !important;
    -webkit-backdrop-filter: blur(var(--tg-glass-blur, 18px)) saturate(1.35) !important;
    border-bottom: 1px solid var(--tg-glass-border) !important;
}
`);
    } else if (sList !== 'solid') {
        chunks.push(`
html body .contact-top,
html body .contact-top-bar,
html body .recent-contact .contact-top {
    background: var(--tg-bg-list) !important;
    background-color: var(--tg-bg-list) !important;
}
`);
    }

    if (sList === 'dwm') {
        chunks.push(`
html body,
html body .cf-filtered-list {
    --clover-cf-list-bg: transparent;
}

html body .two-col-layout .two-col-layout__aside .recent-contact,
html body .recent-contact .recent-contact-list,
html body .recent-contact .list-toggler,
html body .cf-filtered-list,
html body .cf-filtered-list__header {
    background: var(--tg-dwm-layer-fill) !important;
    background-color: var(--tg-dwm-layer-fill) !important;
}
`);
    } else if (sList === 'glass') {
        chunks.push(`
html body,
html body .cf-filtered-list {
    --clover-cf-list-bg: transparent;
}

html body .two-col-layout .two-col-layout__aside .recent-contact,
html body .recent-contact .recent-contact-list,
html body .recent-contact .list-toggler,
html body .cf-filtered-list,
html body .cf-filtered-list__header {
    background: var(--tg-glass-fill) !important;
    background-color: var(--tg-glass-fill) !important;
    backdrop-filter: blur(var(--tg-glass-blur, 18px)) saturate(1.35) !important;
    -webkit-backdrop-filter: blur(var(--tg-glass-blur, 18px)) saturate(1.35) !important;
}
`);
    } else if (sSearch !== 'solid') {
        chunks.push(`
html body .two-col-layout .two-col-layout__aside .recent-contact,
html body .recent-contact .recent-contact-list,
html body .recent-contact .list-toggler,
html body .cf-filtered-list,
html body .cf-filtered-list__header {
    background: var(--tg-bg-list) !important;
    background-color: var(--tg-bg-list) !important;
}
`);
    }

    return chunks.join('\n');
}
