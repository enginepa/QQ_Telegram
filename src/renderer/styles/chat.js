/*
 * Copyright (c) 2026 Engine
 * MIT License
 */

/**
 * 聊天窗口（AIO）顶栏、Telegram 柔和圆角消息气泡、时间轴胶囊、扁平底栏与右侧抽屉样式。
 * 作用范围：kinds: ['main', 'chat', 'record', 'other']（覆盖独立合并转发窗口 ForwardMsgWindow）。
 * @param {import('../../shared/defaults.js').DEFAULT_CONFIG} config
 * @returns {string}
 */
export function buildChatCss(config) {
    if (!config.enabled || !config.chatBubbleStyle) return '';

    const keepPersonalization = !config.overridePersonalizationBubble;
    const centeredReading = config.centeredReadingColumn === true;
    const compactComposer = config.compactComposer !== false;
    const hideSelfAvatar = config.hideSelfAvatar !== false;
    const hideGroupSidePanel = config.hideGroupSidePanel !== false;

    const PLAIN_BUBBLE_EXCLUSIONS =
        ':where(' +
        (keepPersonalization ? ':not(.container--personalization)' : '') +
        ':not(.ark-msg-content-container)' +
        ':not(.mix-message__container--lottie-face)' +
        ':not(.mix-message__container--market-face)' +
        ':not(.mix-message__container--pic)' +
        ':not(.mix-message__container--struct-markdown)' +
        ':not(:has(.ark-view-message))' +
        ':not(:has(.forward-msg))' +
        ':not(:has(.mix-message__container--lottie-face))' +
        ':not(:has(.mix-message__container--market-face))' +
        ':not(:has(.mix-message__container--pic))' +
        ':not(:has(.mix-message__container--struct-markdown))' +
        ':not(:has(.normal-file))' +
        ':not(:has(.file-element))' +
        ')';

    return `
/* ==================== 聊天画布与扁平 54px 顶栏 ==================== */
body .aio,
body .aio-independent,
body .chat-content-frame,
body .chat-container,
body .chat-container .container-content,
html[data-ct-window="forward"] body,
html[data-ct-window="forward"] #app,
html[data-ct-window="forward"] .list,
html body[window-name="ForwardMsgWindow"],
html body[window-name="ForwardMsgWindow"] #app,
html body[window-name="ForwardMsgWindow"] .list {
    background-color: var(--tg-bg-chat) !important;
    background-image: none !important;
}

/* 独立壁纸层（挂于 .chat-msg-area 与合并转发窗口 #ml-root.list 伪元素，支持渐变/淡纹/本地图片、平铺、独立模糊与夜间压暗，不影响消息清晰度） */
body .chat-msg-area,
html[data-ct-window="forward"] #ml-root.list,
body[window-name="ForwardMsgWindow"] #ml-root.list {
    position: relative !important;
    isolation: isolate;
    overflow: hidden !important;
    background-color: var(--tg-bg-chat) !important;
}

body .chat-msg-area::before,
html[data-ct-window="forward"] #ml-root.list::before,
body[window-name="ForwardMsgWindow"] #ml-root.list::before {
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

body .chat-msg-area::after,
html[data-ct-window="forward"] #ml-root.list::after,
body[window-name="ForwardMsgWindow"] #ml-root.list::after {
    content: "" !important;
    position: absolute !important;
    inset: 0 !important;
    z-index: 0 !important;
    pointer-events: none !important;
    background-color: rgba(8, 13, 20, var(--tg-wallpaper-darken, 0));
}

body .chat-msg-area > :not(.fixed-box):not(.texture-background-wrapper):not([class*="chat-msg-area__tip"]),
html[data-ct-window="forward"] #ml-root.list > *,
body[window-name="ForwardMsgWindow"] #ml-root.list > * {
    position: relative;
    z-index: 1;
}

/* 清理 QQ 原生多彩主题/聊天背景遮罩层，避免与主题壁纸层叠加打架 */
body .aio .texture-background,
body .aio .texture-background-wrapper,
body .panel-header.chat-header-native .background-mask {
    display: none !important;
    background: transparent !important;
    background-image: none !important;
}

body .chat-input-area.miracle-background {
    background-color: var(--tg-bg-panel) !important;
    background-image: none !important;
}

body .panel-header.chat-header-native,
body .chat-header {
    position: relative !important;
    z-index: 30 !important;
    height: var(--tg-header-height) !important;
    min-height: var(--tg-header-height) !important;
    max-height: var(--tg-header-height) !important;
    box-sizing: border-box !important;
    align-items: center !important;
    background-color: var(--tg-bg-panel) !important;
    background-image: none !important;
    border-bottom: 1px solid var(--tg-divider) !important;
    box-shadow: none !important;
    -webkit-app-region: drag !important;
}

/* 合并转发聊天记录独立窗口：采用 flex 纵向铺满防底部截断，标题栏保持 36px 紧凑高度并对齐窗口控制按钮 */
html[data-ct-window="forward"] #app,
body[window-name="ForwardMsgWindow"] #app {
    display: flex !important;
    flex-direction: column !important;
    height: 100vh !important;
    overflow: hidden !important;
}

html[data-ct-window="forward"] .forward-title-bar,
body[window-name="ForwardMsgWindow"] .forward-title-bar {
    position: relative !important;
    z-index: 30 !important;
    flex: 0 0 36px !important;
    height: 36px !important;
    min-height: 36px !important;
    max-height: 36px !important;
    box-sizing: border-box !important;
    align-items: center !important;
    background-color: var(--tg-bg-panel) !important;
    background-image: none !important;
    border-bottom: 1px solid var(--tg-divider) !important;
    box-shadow: none !important;
    -webkit-app-region: drag !important;
}

html[data-ct-window="forward"] .forward-title-bar .window-title-bar__title-container,
html[data-ct-window="forward"] .forward-title-bar .window-title-bar__title,
body[window-name="ForwardMsgWindow"] .forward-title-bar .window-title-bar__title-container,
body[window-name="ForwardMsgWindow"] .forward-title-bar .window-title-bar__title {
    height: 35px !important;
    line-height: 35px !important;
    align-items: center !important;
}

html[data-ct-window="forward"] .forward-title-bar .window-control-area,
body[window-name="ForwardMsgWindow"] .forward-title-bar .window-control-area {
    height: 35px !important;
    padding: 0 4px !important;
    align-items: center !important;
    -webkit-app-region: no-drag !important;
}

html[data-ct-window="forward"] .forward-title-bar .window-control-area__btn,
body[window-name="ForwardMsgWindow"] .forward-title-bar .window-control-area__btn {
    height: 26px !important;
    width: 30px !important;
    padding: 0 !important;
    border-radius: 6px !important;
    align-items: center !important;
    justify-content: center !important;
    -webkit-app-region: no-drag !important;
}

html[data-ct-window="forward"] #ml-root.list,
body[window-name="ForwardMsgWindow"] #ml-root.list {
    flex: 1 1 0% !important;
    min-height: 0 !important;
    height: auto !important;
}

html[data-ct-window="forward"] #ml-root.list > .q-scroll-view,
body[window-name="ForwardMsgWindow"] #ml-root.list > .q-scroll-view {
    height: 100% !important;
    box-sizing: border-box !important;
    padding: 6px 0 12px !important;
}

body .chat-header button,
body .chat-header [role="button"],
body .chat-header .bar-icon,
body .chat-header .bar-more-menu,
body .chat-header .bar-more-menu *,
body .chat-header .q-float-card,
body .chat-header .q-float-card *,
body .chat-header .q-context-menu,
body .chat-header .q-context-menu *,
body .chat-header .func-bar-top *,
body .chat-header .func-bar-native *,
body .chat-header .chat-header__contact-name,
body .chat-header .qq-tg-header-meta {
    -webkit-app-region: no-drag !important;
    pointer-events: auto !important;
}

/* ==================== 消息流紧凑化 (对齐 ui/chat/chat.style) ==================== */
body .chat-msg-area__vlist {
    padding-bottom: 8px !important;
}

html body .chat-msg-area__vlist .ml-item .message-container[class],
html body .chat-msg-area__vlist .message-container[class],
html[data-ct-window="forward"] #ml-root.list .message-container[class],
body[window-name="ForwardMsgWindow"] #ml-root.list .message-container[class] {
    padding: 2px 16px !important;
    box-sizing: border-box !important;
}
${centeredReading ? `
body .chat-msg-area__vlist .message-container,
body .chat-msg-area__vlist .message__timestamp,
body .chat-msg-area__vlist .gray-tip-message,
html[data-ct-window="forward"] #ml-root.list .message-container,
html[data-ct-window="forward"] #ml-root.list .message__timestamp,
html[data-ct-window="forward"] #ml-root.list .gray-tip-message,
body[window-name="ForwardMsgWindow"] #ml-root.list .message-container,
body[window-name="ForwardMsgWindow"] #ml-root.list .message__timestamp,
body[window-name="ForwardMsgWindow"] #ml-root.list .gray-tip-message {
    max-width: var(--tg-reading-max-width) !important;
    width: 100% !important;
    margin-left: auto !important;
    margin-right: auto !important;
    box-sizing: border-box !important;
}
` : `
body .chat-msg-area__vlist .message-container,
body .chat-msg-area__vlist .gray-tip-message,
html[data-ct-window="forward"] #ml-root.list .message-container,
html[data-ct-window="forward"] #ml-root.list .gray-tip-message,
body[window-name="ForwardMsgWindow"] #ml-root.list .message-container,
body[window-name="ForwardMsgWindow"] #ml-root.list .gray-tip-message {
    max-width: none !important;
    width: 100% !important;
    margin-left: 0 !important;
    margin-right: 0 !important;
    box-sizing: border-box !important;
}
`}
${hideSelfAvatar ? `
/* 隐藏己方消息右侧头像并折叠占位网格列，贴近 TG 纯气泡对话流 */
html body .chat-msg-area__vlist .message-container--self.message-container--align-right[class],
html[data-ct-window="forward"] #ml-root.list .message-container--self.message-container--align-right[class],
body[window-name="ForwardMsgWindow"] #ml-root.list .message-container--self.message-container--align-right[class] {
    grid-template-columns: auto 1fr auto auto 0px 0px !important;
}

html body .chat-msg-area__vlist .message-container--self .avatar-span,
html[data-ct-window="forward"] #ml-root.list .message-container--self .avatar-span,
body[window-name="ForwardMsgWindow"] #ml-root.list .message-container--self .avatar-span {
    display: none !important;
    width: 0 !important;
    min-width: 0 !important;
}
` : ''}
${hideGroupSidePanel ? `
/* 隐藏群聊右侧公告/成员栏，让聊天画布占满右侧空间（贴齐 Telegram Desktop 默认布局） */
html body .group-panel > .group-box__container,
html body .group-panel .group-box__container {
    display: none !important;
    width: 0 !important;
    min-width: 0 !important;
}
` : ''}

body .panel-header.chat-header-native .chat-header__contact-name,
body .panel-header.chat-header-native .chat-header__title,
html[data-ct-window="forward"] .forward-title-bar .window-title-bar__title,
body[window-name="ForwardMsgWindow"] .forward-title-bar .window-title-bar__title {
    font-size: 14px;
    font-weight: 600;
    color: var(--tg-text-primary) !important;
}

/* ==================== 头像底端对齐 (Telegram 标志性排布)、居中时间轴胶囊与灰条提示 ==================== */
html body .chat-msg-area__vlist .message-container:not(.message-container--self) .avatar-span,
html[data-ct-window="forward"] #ml-root.list .message-container:not(.message-container--self) .avatar-span,
body[window-name="ForwardMsgWindow"] #ml-root.list .message-container:not(.message-container--self) .avatar-span {
    align-self: end !important;
    width: 34px !important;
    min-width: 34px !important;
    margin-bottom: 2px !important;
}

body .message-container .avatar-span .avatar,
body .message-container .avatar-span .avatar-native,
body .message-container .message-container__avatar,
body .message-container .avatar-span .avatar img,
body .message-container .message-container__avatar img {
    width: 34px !important;
    height: 34px !important;
    border-radius: var(--tg-avatar-radius) !important;
    border: none !important;
    box-shadow: none !important;
}

body .message-container .user-name {
    font-size: 13px !important;
    font-weight: 600 !important;
    line-height: 18px !important;
    margin-bottom: 2px !important;
}

/* 修复时间轴双层气泡：外层 .message__timestamp 仅负责居中排版，胶囊背景仅由内层 .babble 承载 */
body .chat-msg-area__vlist .message__timestamp,
html[data-ct-window="forward"] #ml-root.list .message__timestamp,
body[window-name="ForwardMsgWindow"] #ml-root.list .message__timestamp {
    width: fit-content !important;
    min-width: 0 !important;
    margin: 10px auto !important;
    padding: 0 !important;
    border-radius: 0 !important;
    background: transparent !important;
    background-color: transparent !important;
    border: none !important;
    box-shadow: none !important;
    color: var(--tg-service-pill-text) !important;
    font-size: 12px !important;
    font-weight: 500 !important;
    line-height: 18px !important;
    font-variant-numeric: tabular-nums;
}

body .chat-msg-area__vlist .message__timestamp:not(:has(.babble)),
html[data-ct-window="forward"] #ml-root.list .message__timestamp:not(:has(.babble)),
body[window-name="ForwardMsgWindow"] #ml-root.list .message__timestamp:not(:has(.babble)) {
    padding: 3px 11px !important;
    border-radius: var(--tg-pill-radius) !important;
    background-color: var(--tg-service-pill-bg) !important;
}

body .chat-msg-area__vlist .babble,
body .message__timestamp .babble,
body .gray-tip-message .babble,
body .gray-tip-message__inner.babble {
    display: inline-block;
    border-radius: var(--tg-pill-radius) !important;
    background-color: var(--tg-service-pill-bg) !important;
    border: none !important;
    color: var(--tg-service-pill-text) !important;
    box-shadow: none !important;
    padding: 3px 12px !important;
    font-size: 12px !important;
    line-height: 18px !important;
    font-variant-numeric: tabular-nums;
    font-weight: 500;
}

body .message-container .user-name .send-time,
body .message-container .only-time .send-time {
    font-variant-numeric: tabular-nums;
    color: var(--tg-text-muted);
    font-size: 11px;
}

/* ==================== Telegram 大圆角柔和消息气泡 (对齐 chat.style: padding 6px 10px 6px 11px, max-width 430-460px) ==================== */
body .chat-msg-area__vlist .msg-content-container${PLAIN_BUBBLE_EXCLUSIONS},
body .message-container .message-content__wrapper .msg-content-container${PLAIN_BUBBLE_EXCLUSIONS} {
    padding: 6px 10px 6px 11px !important;
    max-width: min(460px, 72vw);
    font-size: var(--tg-msg-font-size, 14px) !important;
    line-height: 1.42;
    overflow: visible !important;
    box-shadow: var(--tg-bubble-shadow) !important;
    transition: background-color var(--tg-transition-fast);
}

body .chat-msg-area__vlist .msg-content-container${PLAIN_BUBBLE_EXCLUSIONS} .text-element,
body .chat-msg-area__vlist .msg-content-container${PLAIN_BUBBLE_EXCLUSIONS} .text-normal {
    font-size: var(--tg-msg-font-size, 14px) !important;
}

body.is-colorful-theme .chat-msg-area__vlist .msg-content-container.container--self${PLAIN_BUBBLE_EXCLUSIONS},
body[is-base-theme="true"] .chat-msg-area__vlist .msg-content-container.container--self${PLAIN_BUBBLE_EXCLUSIONS},
body[is-simple-theme="true"] .chat-msg-area__vlist .msg-content-container.container--self${PLAIN_BUBBLE_EXCLUSIONS},
body .chat-msg-area__vlist .msg-content-container.container--self${PLAIN_BUBBLE_EXCLUSIONS},
body .message-container .message-content__wrapper .msg-content-container.container--self${PLAIN_BUBBLE_EXCLUSIONS} {
    background: var(--tg-bubble-self-bg) !important;
    background-image: none !important;
    color: var(--tg-bubble-self-text) !important;
    border: 1px solid var(--tg-bubble-self-border) !important;
    border-radius: var(--tg-bubble-radius) var(--tg-bubble-radius) var(--tg-bubble-tail-radius) var(--tg-bubble-radius) !important;
}

body .chat-msg-area__vlist .msg-content-container.container--self${PLAIN_BUBBLE_EXCLUSIONS} .message-content,
body .chat-msg-area__vlist .msg-content-container.container--self${PLAIN_BUBBLE_EXCLUSIONS} .text-element,
body .chat-msg-area__vlist .msg-content-container.container--self${PLAIN_BUBBLE_EXCLUSIONS} .text-normal,
body .message-container .message-content__wrapper .msg-content-container.container--self${PLAIN_BUBBLE_EXCLUSIONS} .message-content,
body .message-container .message-content__wrapper .msg-content-container.container--self${PLAIN_BUBBLE_EXCLUSIONS} .text-element,
body .message-container .message-content__wrapper .msg-content-container.container--self${PLAIN_BUBBLE_EXCLUSIONS} .text-normal {
    color: var(--tg-bubble-self-text) !important;
}

body .chat-msg-area__vlist .msg-content-container.container--others${PLAIN_BUBBLE_EXCLUSIONS},
body .message-container .message-content__wrapper .msg-content-container.container--others${PLAIN_BUBBLE_EXCLUSIONS} {
    background: var(--tg-bubble-other-bg) !important;
    background-image: none !important;
    color: var(--tg-bubble-other-text) !important;
    border: 1px solid var(--tg-bubble-other-border) !important;
    border-radius: var(--tg-bubble-radius) var(--tg-bubble-radius) var(--tg-bubble-radius) var(--tg-bubble-tail-radius) !important;
}

body .chat-msg-area__vlist .msg-content-container.container--others${PLAIN_BUBBLE_EXCLUSIONS} .message-content,
body .message-container .message-content__wrapper .msg-content-container.container--others${PLAIN_BUBBLE_EXCLUSIONS} .message-content {
    color: var(--tg-bubble-other-text);
}

${keepPersonalization ? `
/* 个性装扮气泡保留原生装扮与内联文字配色，仅解除主题外层边框/阴影干扰 */
body .msg-content-container.container--personalization {
    border: none !important;
    box-shadow: none !important;
}
` : `
/* 开启覆盖个性装扮气泡时彻底清除 .personalization-bubble 贴图与超大最小尺寸，还原紧凑 TG 气泡 */
body .msg-content-container.container--personalization${PLAIN_BUBBLE_EXCLUSIONS} {
    border-image: none !important;
    background-image: none !important;
    min-width: 0 !important;
    min-height: 0 !important;
}

body .msg-content-container.container--personalization${PLAIN_BUBBLE_EXCLUSIONS} .mix-message__inner {
    padding: 0 !important;
    margin: 0 !important;
    min-width: 0 !important;
    min-height: 0 !important;
}

body .msg-content-container.container--personalization${PLAIN_BUBBLE_EXCLUSIONS} .personalization-bubble,
body .msg-content-container.container--personalization${PLAIN_BUBBLE_EXCLUSIONS} .bubble-bg,
body .msg-content-container.container--personalization${PLAIN_BUBBLE_EXCLUSIONS} [class*="bubble-bg"],
body .msg-content-container.container--personalization${PLAIN_BUBBLE_EXCLUSIONS} [class*="bubble-dec"],
body .msg-content-container.container--personalization${PLAIN_BUBBLE_EXCLUSIONS} .container--personalization-bg {
    display: none !important;
}
`}

/* 纯图片 / 表情包、Ark 小程序与合并转发始终保持透明无气泡底框 */
body .msg-content-container.ark-msg-content-container,
body .msg-content-container:has(.ark-view-message),
body .msg-content-container:has(.forward-msg),
body .msg-content-container.mix-message__container--lottie-face,
body .msg-content-container.mix-message__container--market-face,
body .msg-content-container.mix-message__container--pic,
body .msg-content-container:has(.mix-message__container--lottie-face),
body .msg-content-container:has(.mix-message__container--market-face),
body .msg-content-container:has(.mix-message__container--pic) {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
}

body .pic-element,
body .pic-element img,
body .image-content {
    border-radius: 12px !important;
}

/* 多选拖拽框：保持原生 absolute 定位脱离文档流，仅用 inset 阴影杜绝空闲 0x0 态左上角残留色点 */
body .fixed-box {
    position: absolute !important;
    background: var(--tg-accent-soft) !important;
    border: none !important;
    box-shadow: inset 0 0 0 1.5px var(--tg-accent) !important;
    border-radius: 4px !important;
    box-sizing: border-box !important;
}

/* ==================== 引用、合并转发与文件卡片 ==================== */
body .msg-content-container .reply-element {
    border-radius: 6px !important;
    border-left: 3px solid var(--tg-quote-color, var(--tg-accent)) !important;
    background-color: color-mix(in srgb, var(--tg-quote-color, var(--tg-accent)) 14%, transparent) !important;
    padding: 4px 8px !important;
    margin-bottom: 4px !important;
}

body .msg-content-container .reply-element .reply-info,
body .msg-content-container .reply-element .reply-info .text-ellipsis,
body .msg-content-container .reply-element .reply-jump {
    color: var(--tg-quote-color, var(--tg-link-text)) !important;
    font-weight: 600 !important;
}

body .msg-content-container .reply-element .reply-content {
    color: var(--tg-text-secondary) !important;
}

body .forward-msg {
    border-radius: 12px !important;
    background-color: var(--tg-bubble-other-bg) !important;
    border: 1px solid var(--tg-bubble-other-border) !important;
    border-left: 3px solid var(--tg-accent) !important;
    box-shadow: var(--tg-bubble-shadow) !important;
}

body .forward-msg .fwd-title {
    color: var(--tg-text-primary) !important;
    font-weight: 600;
}

body .forward-msg .fwd-content,
body .forward-msg .count {
    color: var(--tg-text-secondary) !important;
}

body .forward-msg .count {
    border-top: 1px solid var(--tg-divider) !important;
}

body .chat-msg-area__vlist .msg-content-container:has(.normal-file),
body .chat-msg-area__vlist .msg-content-container:has(.file-element),
body .message-container .message-content__wrapper .msg-content-container:has(.normal-file),
body .message-container .message-content__wrapper .msg-content-container:has(.file-element) {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    padding: 0 !important;
}

body .normal-file,
body .file-message__multi-pic {
    border-radius: 12px !important;
    background-color: var(--tg-bubble-other-bg) !important;
    border: 1px solid var(--tg-bubble-other-border) !important;
    box-shadow: var(--tg-bubble-shadow) !important;
}

body .normal-file .file-header .file-name {
    color: var(--tg-text-primary) !important;
}

body .normal-file .file-info {
    color: var(--tg-text-muted) !important;
}

body .file-container-action,
body .message-file-action > * {
    border-radius: 8px !important;
    background-color: var(--tg-bg-panel) !important;
    border: 1px solid var(--tg-border) !important;
    color: var(--tg-icon-primary) !important;
    box-shadow: var(--tg-bubble-shadow) !important;
}

body .file-container-action:hover,
body .message-file-action > *:hover {
    background-color: var(--tg-bg-hover) !important;
}

/* 新消息跳转与底部悬浮提示 */
body .chat-msg-area__tip--top-btn,
body .chat-msg-area__tip--bottom,
body .chat-msg-area__tip--roaming {
    border-radius: var(--tg-pill-radius) !important;
    border: 1px solid var(--tg-border-strong) !important;
    background-color: var(--tg-bg-elevated) !important;
    color: var(--tg-link-text) !important;
    box-shadow: var(--tg-shadow-menu) !important;
}

body .chat-msg-area__tip--top-btn *,
body .chat-msg-area__tip--bottom *,
body .chat-msg-area__tip--roaming * {
    color: var(--tg-link-text) !important;
}

/* ==================== 表情选择面板与联想条 ==================== */
body .sticker-bar,
body .sticker-panel {
    border-radius: 12px !important;
    background-color: var(--tg-bg-elevated) !important;
    border: 1px solid var(--tg-border-strong) !important;
    box-shadow: var(--tg-shadow-menu) !important;
    backdrop-filter: none !important;
}

body .sticker-panel .sticker-panel__divide {
    background-color: var(--tg-divider) !important;
}

body .sticker-panel .tabs-container-item,
body .sticker-panel .qqface-item,
body .sticker-panel .stickers-item {
    border-radius: 8px !important;
}

body .sticker-panel .tabs-container-item-active {
    background-color: var(--tg-accent-soft) !important;
}

/* ==================== 扁平底部输入区、工具栏与发送按钮 ==================== */
body .chat-input-area {
    position: relative !important;
    background-color: var(--tg-bg-panel) !important;
    background-image: none !important;
    border-top: 1px solid var(--tg-divider) !important;
    box-shadow: none !important;
}

body .chat-input-area .chat-func-bar {
    height: 36px !important;
    min-height: 36px !important;
    padding: 4px 12px 0 !important;
    align-items: center !important;
    box-sizing: border-box !important;
}

body .chat-input-area .operation {
    height: 44px !important;
    padding: 0 14px !important;
    align-items: center !important;
    box-sizing: border-box !important;
}

${compactComposer ? `
/* 单行 TG 紧凑输入栏 (对齐真实 TG 布局：左侧极简输入区 + 右侧克制图标与无框发送按钮) */
html body .chat-input-area:not(:has(.forward-ops:not([style*="display: none"]))) {
    display: grid !important;
    grid-template-columns: minmax(0, 1fr) auto auto !important;
    grid-template-rows: auto auto !important;
    align-items: end !important;
    column-gap: 4px !important;
    height: auto !important;
    flex-basis: auto !important;
    min-height: 46px !important;
    max-height: 224px !important;
    padding: 5px 12px !important;
    box-sizing: border-box !important;
}

html body .chat-input-area:not(:has(.forward-ops:not([style*="display: none"]))) > .expression-bar {
    grid-column: 1 / -1 !important;
    grid-row: 1 !important;
}

html body .chat-input-area:not(:has(.forward-ops:not([style*="display: none"]))) > .resize-handler {
    display: none !important;
    pointer-events: none !important;
}

html body .chat-input-area:not(:has(.forward-ops:not([style*="display: none"]))) > .msg-input {
    grid-column: 1 !important;
    grid-row: 2 !important;
    width: 100% !important;
    min-width: 0 !important;
    height: auto !important;
    min-height: 36px !important;
    max-height: 204px !important;
    border-radius: 0 !important;
    background-color: transparent !important;
}

html body .chat-input-area:not(:has(.forward-ops:not([style*="display: none"]))) > .msg-input .ExEditor-qq-msg-editor {
    height: auto !important;
    min-height: 36px !important;
    max-height: 204px !important;
    padding: 8px 6px !important;
    line-height: 20px !important;
    position: relative !important;
}

html body .chat-input-area:not(:has(.forward-ops:not([style*="display: none"]))) > .msg-input .ExEditor-qq-msg-editor.is-empty:has(.exeditor-placeholder-container):not(:has(img:not(.ProseMirror-separator))):before {
    content: "输入消息..." !important;
    position: absolute !important;
    left: 6px !important;
    top: 8px !important;
    color: var(--tg-text-muted) !important;
    pointer-events: none !important;
    font-size: 14px !important;
    line-height: 20px !important;
}

html body .chat-input-area:not(:has(.forward-ops:not([style*="display: none"]))) > .chat-func-bar {
    grid-column: 2 !important;
    grid-row: 2 !important;
    width: auto !important;
    height: 36px !important;
    min-height: 36px !important;
    padding: 0 !important;
    margin: 0 !important;
    gap: 2px !important;
    align-items: center !important;
}

html body .chat-input-area:not(:has(.forward-ops:not([style*="display: none"]))) > .chat-func-bar .bar-icon {
    width: 30px !important;
    height: 32px !important;
    opacity: 0.78;
    transition: opacity var(--tg-transition-fast);
}

html body .chat-input-area:not(:has(.forward-ops:not([style*="display: none"]))) > .chat-func-bar .bar-icon:hover {
    opacity: 1;
}

html body .chat-input-area:not(:has(.forward-ops:not([style*="display: none"]))) > .operation {
    grid-column: 3 !important;
    grid-row: 2 !important;
    position: static !important;
    width: auto !important;
    height: 36px !important;
    padding: 0 0 0 4px !important;
    margin: 0 !important;
    align-items: center !important;
    background: transparent !important;
}

/* 去除笨重「发送 | ▾」拆分按钮，还原 Telegram 标志性纸飞机 ➤ 发送键（有内容呈 TG 主题蓝，空态柔和弱化） */
html body .chat-input-area:not(:has(.forward-ops:not([style*="display: none"]))) > .operation .send-btn-wrap[class],
html body .chat-input-area:not(:has(.forward-ops:not([style*="display: none"]))) > .operation .send-btn-wrap.send-btn--disabled[class],
html body .chat-input-area:not(:has(.forward-ops:not([style*="display: none"]))) > .operation .send-btn-wrap[class]:has(.send--disabled) {
    background: transparent !important;
    background-color: transparent !important;
    border: none !important;
    box-shadow: none !important;
    height: 36px !important;
    padding: 0 !important;
    overflow: visible !important;
}

html body .chat-input-area:not(:has(.forward-ops:not([style*="display: none"]))) > .operation .send-btn-wrap .divider,
html body .chat-input-area:not(:has(.forward-ops:not([style*="display: none"]))) > .operation .send-btn-wrap .send-setting__wrapper {
    display: none !important;
}

html body .chat-input-area:not(:has(.forward-ops:not([style*="display: none"]))) > .operation .send-btn-wrap .send {
    position: relative !important;
    width: 36px !important;
    height: 36px !important;
    padding: 0 !important;
    border-radius: 50% !important;
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    background: transparent !important;
    transition: background-color var(--tg-transition-fast) !important;
}

html body .chat-input-area:not(:has(.forward-ops:not([style*="display: none"]))) > .operation .send-btn-wrap .send:not(.send--disabled):hover {
    background-color: var(--tg-bg-hover) !important;
}

html body .chat-input-area:not(:has(.forward-ops:not([style*="display: none"]))) > .operation .send-btn-wrap .send .send-msg {
    position: absolute !important;
    inset: 0 !important;
    width: 100% !important;
    height: 100% !important;
    font-size: 0 !important;
    line-height: 0 !important;
    color: transparent !important;
    overflow: hidden !important;
}

html body .chat-input-area:not(:has(.forward-ops:not([style*="display: none"]))) > .operation .send-btn-wrap .send::after {
    content: "";
    width: 20px;
    height: 20px;
    display: block;
    pointer-events: none;
    background-color: var(--tg-icon-active);
    -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M3.4 20.4l17.45-7.48a1 1 0 0 0 0-1.84L3.4 3.6a.993.993 0 0 0-1.39.91L2 9.12c0 .5.37.93.87.99L17 12 2.87 13.88c-.5.07-.87.5-.87 1l.01 4.61c0 .71.73 1.2 1.39.91z' fill='%23000'/%3E%3C/svg%3E");
    mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M3.4 20.4l17.45-7.48a1 1 0 0 0 0-1.84L3.4 3.6a.993.993 0 0 0-1.39.91L2 9.12c0 .5.37.93.87.99L17 12 2.87 13.88c-.5.07-.87.5-.87 1l.01 4.61c0 .71.73 1.2 1.39.91z' fill='%23000'/%3E%3C/svg%3E");
    -webkit-mask-size: contain;
    mask-size: contain;
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
    -webkit-mask-position: center;
    mask-position: center;
    transition: background-color var(--tg-transition-fast), opacity var(--tg-transition-fast);
}

html body .chat-input-area:not(:has(.forward-ops:not([style*="display: none"]))) > .operation .send-btn-wrap .send.send--disabled::after {
    background-color: var(--tg-icon-secondary);
    opacity: 0.45;
}

/* 兜底防御：任何未点名的动态子面板（语音录制、引用条、拖拽层等）强制跨全列铺满，绝不被挤进 36px 附件窄列 */
html body .chat-input-area:not(:has(.forward-ops:not([style*="display: none"]))) > :not(.qq-tg-attach-btn):not(.qq-tg-reply-bar):not(.msg-input):not(.chat-func-bar):not(.operation):not(.expression-panel):not(.expression-bar):not(.resize-handler) {
    grid-column: 1 / -1 !important;
    grid-row: 1 / 2 !important;
    width: 100% !important;
    min-width: 100% !important;
    box-sizing: border-box !important;
}

/* 语音录制面板跨全列铺满 */
html body .chat-input-area:not(:has(.forward-ops:not([style*="display: none"]))) > .audio-msg-input,
html body .chat-input-area:not(:has(.forward-ops:not([style*="display: none"]))) > [class*="audio-record"] {
    grid-column: 1 / -1 !important;
    grid-row: 1 / 2 !important;
    width: 100% !important;
    min-width: 100% !important;
    box-sizing: border-box !important;
}

/* 表情面板与悬浮快捷表情对齐右侧表情按钮上方，不再飘向最左侧 */
html body .chat-input-area:not(:has(.forward-ops:not([style*="display: none"]))) > .expression-panel {
    left: auto !important;
    right: 12px !important;
}

html body .chat-input-area:not(:has(.forward-ops:not([style*="display: none"]))) > .expression-panel > .expression-panel-inner {
    left: auto !important;
    right: 0 !important;
}
` : ''}

body .func-bar-native .bar-icon,
body .func-bar-native .bar-icon .icon-item,
body .header-funcbar__item {
    border-radius: 8px !important;
}

body .func-bar-native .bar-icon:not(.separate-hover):hover:before,
body .func-bar-native .bar-icon.separate-hover .icon-item:hover:before,
body .func-bar-native .bar-icon.separate-hover .arrow:hover:before,
body .header-funcbar__item:hover {
    background: var(--tg-bg-hover) !important;
    border-radius: 8px !important;
}

/* 严格防止中间点击死区、第 4 行文字裁剪与空编辑器多余滚动条 */
body .chat-input-area .msg-input {
    display: flex !important;
    flex-direction: column !important;
    flex: 1 1 0% !important;
    min-height: 0 !important;
    max-height: 100% !important;
    overflow: hidden !important;
    box-sizing: border-box !important;
    background-color: transparent !important;
}

body .chat-input-area .msg-input *:has(.ExEditor-qq-msg-editor),
body .chat-input-area .msg-input .qq-msg-editor__root,
body .chat-input-area .msg-input .qq-msg-editor,
body .chat-input-area .msg-input .qq-editor,
body .chat-input-area .msg-input .ck-editor,
body .chat-input-area .msg-input .ck-editor__main {
    display: flex !important;
    flex-direction: column !important;
    flex: 1 1 0% !important;
    width: 100% !important;
    height: 100% !important;
    min-height: 0 !important;
    max-height: 100% !important;
    overflow: hidden !important;
    box-sizing: border-box !important;
}

body .chat-input-area .ExEditor-qq-msg-editor {
    flex: 1 1 0% !important;
    width: 100% !important;
    height: 100% !important;
    min-height: 0 !important;
    max-height: 100% !important;
    box-sizing: border-box !important;
    padding: ${compactComposer ? '8px 10px' : '6px 14px'} !important;
    overflow-y: auto !important;
    overflow-x: hidden !important;
    cursor: text !important;
    caret-color: var(--tg-accent);
    color: var(--tg-text-primary);
}

body .chat-input-area .ExEditor-qq-msg-editor.is-empty {
    overflow-y: hidden !important;
}

body .chat-input-area .msg-input::-webkit-scrollbar,
body .chat-input-area .ExEditor-qq-msg-editor.is-empty::-webkit-scrollbar,
body .chat-input-area .msg-input:has(.ExEditor-qq-msg-editor.is-empty) .q-scroll-view::-webkit-scrollbar {
    display: none !important;
    width: 0 !important;
}

body .chat-input-area .ExEditor-qq-msg-editor::-webkit-scrollbar {
    width: 6px !important;
    background: transparent !important;
}

body .chat-input-area .ExEditor-qq-msg-editor::-webkit-scrollbar-thumb {
    border-radius: 999px !important;
    background-color: var(--tg-scroll-thumb) !important;
}

body .chat-input-area .editor-el__reply .reply-inline {
    border-radius: 8px !important;
    background-color: var(--tg-bg-recess) !important;
    border-left: 3px solid var(--tg-accent) !important;
    color: var(--tg-text-secondary) !important;
    padding: 6px 10px !important;
}

body .chat-input-area .operation .send-btn-wrap {
    height: 30px !important;
    border-radius: var(--tg-control-radius) !important;
    background-color: var(--tg-accent) !important;
    border: none !important;
    box-shadow: none !important;
    overflow: hidden;
    transition: background-color var(--tg-transition-normal);
}

body .chat-input-area .operation .send-btn-wrap .send {
    height: 30px !important;
    border-radius: var(--tg-control-radius) 0 0 var(--tg-control-radius) !important;
}

html body .chat-input-area .operation .send-btn-wrap[class]:has(.send--disabled),
html body .chat-input-area .operation .send-btn-wrap.send-btn--disabled[class] {
    background-color: var(--tg-disabled-bg) !important;
}

/* 仅对 .send--disabled 显示禁止光标，保持下拉箭头可点击指针 */
body .chat-input-area .operation .send--disabled {
    color: var(--tg-disabled-text) !important;
    cursor: not-allowed !important;
}

body .chat-input-area .operation .send-btn-wrap .send-setting__wrapper,
body .chat-input-area .operation .send-btn-wrap .send-setting__wrapper * {
    cursor: pointer !important;
}

body .chat-input-area .operation .send-btn-wrap .send-setting__wrapper,
body .chat-input-area .operation .send-btn-wrap .send-setting__wrapper .q-icon,
body .chat-input-area .operation .send-btn-wrap .send-setting__wrapper svg {
    color: var(--tg-accent-text) !important;
}

body .chat-input-area .operation .send-btn-wrap:has(.send--disabled) .send-setting__wrapper,
body .chat-input-area .operation .send-btn-wrap:has(.send--disabled) .send-setting__wrapper .q-icon,
body .chat-input-area .operation .send-btn-wrap:has(.send--disabled) .send-setting__wrapper svg {
    color: var(--tg-disabled-text) !important;
}

body .chat-input-area .operation .send-btn-wrap:hover:not(:has(.send--disabled)) {
    background-color: var(--tg-accent-hover) !important;
}

/* ==================== 右侧设置抽屉与多选底部操作栏 ==================== */
body .side-panel {
    background-color: var(--tg-bg-panel) !important;
    border-left: 1px solid var(--tg-border) !important;
    box-shadow: var(--tg-shadow-menu) !important;
}

body .side-panel .panel-content .set-top,
body .side-panel .panel-content .set-disturb,
body .side-panel .panel-content .set-block,
body .side-panel .panel-content .file-section .transmission-list,
body .side-panel .panel-content .file-section .auto-download,
body .side-panel .group-profile-card,
body .side-panel .group-member-card {
    border-radius: var(--tg-card-radius) !important;
    background-color: var(--tg-bg-card) !important;
    border: 1px solid var(--tg-divider) !important;
    box-shadow: none !important;
}

body .side-panel .warn-button,
body .q-button.warn-button,
body .q-button--secondary.warn-button {
    border-radius: var(--tg-control-radius) !important;
    background-color: var(--tg-danger) !important;
    border-color: transparent !important;
    color: #FFFFFF !important;
}

body .side-panel .warn-button:hover,
body .q-button.warn-button:hover {
    background-color: var(--tg-danger-hover) !important;
}

body .forward-ops .op-icon,
body .forward-ops .q-button.op-icon {
    border-radius: 50% !important;
    background-color: var(--tg-bg-elevated) !important;
    border: 1px solid var(--tg-border-strong) !important;
    color: var(--tg-icon-primary) !important;
    box-shadow: none !important;
}

body .forward-ops .op-icon .q-icon,
body .forward-ops .op-icon .q-svg-icon,
body .forward-ops .op-icon svg {
    color: var(--tg-icon-primary) !important;
    opacity: 1 !important;
}

body .forward-ops .op-icon:hover:not([aria-disabled="true"]):not(:disabled) {
    background-color: var(--tg-bg-hover) !important;
}
${config.experimentalBackdropEnabled === true ? buildChatSurfaceCss(config) : ''}
`;
}

function buildChatSurfaceCss(config) {
    const sSearch = config.surfaceSearch || 'dwm';
    const sList = config.surfaceList || 'dwm';
    const sHeader = config.surfaceChatHeader || 'solid';
    const sCanvas = config.surfaceChatCanvas || 'solid';
    const sComposer = config.surfaceComposer || 'solid';

    const leftGlass = sSearch === 'glass' || sList === 'glass';
    const rightGlass = sHeader === 'glass' || sComposer === 'glass';
    const rightDwm = sHeader === 'dwm' || sCanvas === 'dwm' || sComposer === 'dwm';
    if (!leftGlass && !rightGlass && !rightDwm) return '';

    const chunks = [`
/* ==================== 实验性界面材质与聊天背景毛玻璃（右侧聊天区） ==================== */
html body .aio,
html body .aio-independent,
html body .chat-content-frame,
html body .chat-container,
html body .chat-container .container-content {
    background: transparent !important;
    background-color: transparent !important;
}
`];

    if (rightDwm && !leftGlass) {
        chunks.push(`
html body .global-container .container-content .container-content-view[class],
html body.is-colorful-theme .global-container .container-content .container-content-view[class],
html body[q-theme="dark"] .global-container .container-content .container-content-view[class] {
    background: transparent !important;
    background-color: transparent !important;
}
`);
    }

    if (rightGlass && !leftGlass && sCanvas !== 'dwm') {
        chunks.push(`
/* 仅右侧启用聊天背景毛玻璃时，将连续壁纸层挂在右侧主区与独立聊天窗上，避免遮挡左侧 DWM */
html body .two-col-layout .two-col-layout__main,
html body .aio-independent {
    position: relative !important;
    isolation: isolate;
    overflow: hidden !important;
    background-color: var(--tg-bg-chat) !important;
}

html body .two-col-layout .two-col-layout__main::before,
html body .aio-independent::before {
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

html body .two-col-layout .two-col-layout__main::after,
html body .aio-independent::after {
    content: "" !important;
    position: absolute !important;
    inset: 0 !important;
    z-index: 0 !important;
    pointer-events: none !important;
    background-color: rgba(8, 13, 20, var(--tg-wallpaper-darken, 0));
}

html body .two-col-layout .two-col-layout__main > *,
html body .aio-independent > * {
    position: relative;
    z-index: 1;
}
`);
    }

    if ((leftGlass || rightGlass) && sCanvas !== 'dwm') {
        chunks.push(`
/* 聊天背景已由外层连续画布承载，透明化 .chat-msg-area 避免接缝与双重压暗 */
html body .chat-msg-area {
    background: transparent !important;
    background-color: transparent !important;
}

html body .chat-msg-area::before,
html body .chat-msg-area::after {
    display: none !important;
}
`);
    }

    if (sHeader === 'glass' && sCanvas !== 'dwm') {
        chunks.push(`
/* 合并转发聊天记录窗在顶栏毛玻璃模式下将连续壁纸挂在 #app，确保顶栏磨砂透出壁纸 */
html[data-ct-window="forward"] #app,
body[window-name="ForwardMsgWindow"] #app {
    position: relative !important;
    isolation: isolate;
    background-color: var(--tg-bg-chat) !important;
}

html[data-ct-window="forward"] #app::before,
body[window-name="ForwardMsgWindow"] #app::before {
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

html[data-ct-window="forward"] #app::after,
body[window-name="ForwardMsgWindow"] #app::after {
    content: "" !important;
    position: absolute !important;
    inset: 0 !important;
    z-index: 0 !important;
    pointer-events: none !important;
    background-color: rgba(8, 13, 20, var(--tg-wallpaper-darken, 0));
}

html[data-ct-window="forward"] #app > *,
body[window-name="ForwardMsgWindow"] #app > * {
    position: relative;
    z-index: 1;
}

html[data-ct-window="forward"] #ml-root.list,
body[window-name="ForwardMsgWindow"] #ml-root.list {
    background: transparent !important;
    background-color: transparent !important;
}

html[data-ct-window="forward"] #ml-root.list::before,
html[data-ct-window="forward"] #ml-root.list::after,
body[window-name="ForwardMsgWindow"] #ml-root.list::before,
body[window-name="ForwardMsgWindow"] #ml-root.list::after {
    display: none !important;
}
`);
    }

    if (sHeader === 'dwm') {
        chunks.push(`
html[data-ct-window="forward"] body,
html[data-ct-window="forward"] #app,
body[window-name="ForwardMsgWindow"],
body[window-name="ForwardMsgWindow"] #app {
    background: transparent !important;
    background-color: transparent !important;
}

html body .panel-header.chat-header-native,
html body .chat-header,
html[data-ct-window="forward"] .forward-title-bar,
body[window-name="ForwardMsgWindow"] .forward-title-bar {
    background: var(--tg-dwm-elevated-fill) !important;
    background-color: var(--tg-dwm-elevated-fill) !important;
    border-bottom: 1px solid var(--tg-dwm-hairline) !important;
}
`);
    } else if (sHeader === 'glass') {
        chunks.push(`
html body .panel-header.chat-header-native,
html body .chat-header,
html[data-ct-window="forward"] .forward-title-bar,
body[window-name="ForwardMsgWindow"] .forward-title-bar {
    background: var(--tg-glass-fill-strong) !important;
    background-color: var(--tg-glass-fill-strong) !important;
    backdrop-filter: blur(var(--tg-glass-blur, 18px)) saturate(1.4) !important;
    -webkit-backdrop-filter: blur(var(--tg-glass-blur, 18px)) saturate(1.4) !important;
    border-bottom: 1px solid var(--tg-glass-border) !important;
}
`);
    }

    if (sCanvas === 'dwm') {
        chunks.push(`
html[data-ct-window="forward"] body,
html[data-ct-window="forward"] #app,
body[window-name="ForwardMsgWindow"],
body[window-name="ForwardMsgWindow"] #app {
    background: transparent !important;
    background-color: transparent !important;
}

html body .chat-msg-area,
html[data-ct-window="forward"] #ml-root.list,
body[window-name="ForwardMsgWindow"] #ml-root.list {
    background: var(--tg-dwm-canvas-fill) !important;
    background-color: var(--tg-dwm-canvas-fill) !important;
}

html body .chat-msg-area::before,
html[data-ct-window="forward"] #ml-root.list::before,
body[window-name="ForwardMsgWindow"] #ml-root.list::before {
    background-color: transparent !important;
    background-image: none !important;
}

html body .chat-msg-area::after,
html[data-ct-window="forward"] #ml-root.list::after,
body[window-name="ForwardMsgWindow"] #ml-root.list::after {
    background-color: transparent !important;
}
`);
    }

    if (sComposer === 'dwm') {
        chunks.push(`
html body .chat-input-area,
html body .chat-input-area.miracle-background {
    background: var(--tg-dwm-elevated-fill) !important;
    background-color: var(--tg-dwm-elevated-fill) !important;
    border-top: 1px solid var(--tg-dwm-hairline) !important;
}
`);
    } else if (sComposer === 'glass') {
        chunks.push(`
html body .chat-input-area,
html body .chat-input-area.miracle-background {
    position: relative !important;
    z-index: 20 !important;
    background: var(--tg-glass-fill-strong) !important;
    background-color: var(--tg-glass-fill-strong) !important;
    backdrop-filter: blur(var(--tg-glass-blur, 18px)) saturate(1.4) !important;
    -webkit-backdrop-filter: blur(var(--tg-glass-blur, 18px)) saturate(1.4) !important;
    border-top: 1px solid var(--tg-glass-border) !important;
}
`);
    }

    return chunks.join('\n');
}
