/*
 * Copyright (c) 2026 Engine
 * MIT License
 */

/**
 * QQ 视觉去噪减法样式模块：针对 QQ 特有挂件、群头衔/等级铭牌、VIP 彩色标识与过重卡片装饰提供独立可开关的精简方案。
 * 作用范围：kinds: ['main', 'chat', 'record', 'profile', 'other']。
 * @param {import('../../shared/defaults.js').DEFAULT_CONFIG} config
 * @returns {string}
 */
export function buildDenoiseCss(config) {
    if (!config.enabled) return '';

    const parts = [];

    if (config.denoisePendantsAndTitles) {
        parts.push(`
/* ==================== 去噪 1：隐藏头像挂件与群头衔 / 等级铭牌 ==================== */
body .avatar-pendant,
body .pendant-box,
body .pendant-wrapper,
body .avatar-decorator,
body .message-container .avatar-span .pendant,
body .message-container .avatar-span [class*="pendant"],
body .message-container .user-name .group-member-label,
body .message-container .user-name .user-label,
body .message-container .user-name .member-role-tag,
body .message-container .user-name .q-tag--level,
body .message-container .user-name [class*="level-tag"],
body .message-container .user-name [class*="honor-tag"],
body .message-container .user-name [class*="title-tag"],
body .message-container .user-name [class*="medal"],
body .chat-msg-area__vlist .group-honor,
body .group-member-list .group-member-label,
body .group-member-list [class*="level-tag"] {
    display: none !important;
}
`);
    }

    if (config.denoiseVipBadges) {
        parts.push(`
/* ==================== 去噪 2：隐藏 / 弱化 VIP 与超级会员彩色标识 ==================== */
body .vip-icon,
body .svip-icon,
body .vip-badge,
body .svip-badge,
body .nameplate,
body .nameplate-icon,
body .message-container .user-name [class*="vip"],
body .message-container .user-name [class*="svip"],
body .message-container .user-name [class*="nameplate"],
body .message-container .user-name [class*="liang"],
body .recent-contact-item [class*="vip-icon"],
body .recent-contact-item [class*="svip-icon"],
body .list-item [class*="vip-icon"],
body .list-item [class*="svip-icon"],
body .buddy-profile [class*="vip-icon"],
body .buddy-profile [class*="svip-icon"] {
    display: none !important;
}

/* 归正群聊与列表中的会员彩色昵称，回归克制阅读对比度 */
body .message-container .user-name .text-ellipsis,
body .message-container .user-name .user-name__text {
    color: var(--tg-link-text) !important;
}

body .recent-contact-item:not(.recent-contact-item--selected) .item__title .main-info span[style*="color"],
body .list-item:not(.list-item--selected) .list-item__title .main-info span[style*="color"] {
    color: var(--tg-text-primary) !important;
}
`);
    }

    if (config.denoiseCardsAndPromos) {
        parts.push(`
/* ==================== 去噪 3：压平冗余卡片边框/阴影与无关推广入口 ==================== */
body .ark-view-message,
body .ark-msg-content-container .rich-ui-app-wrapper {
    border-radius: 12px !important;
    border: 1px solid var(--tg-bubble-other-border) !important;
    box-shadow: var(--tg-bubble-shadow) !important;
    overflow: hidden;
}

body .sidebar-promo,
body .sidebar-promo__tag,
body .sidebar-discovery-bubble,
body .nav-item-tianshu-tootips-v2,
body .mini-fishing-entry,
body .mini-fishing-entry-bubble,
body .topbar .topbar-profile .weather-widget,
body .topbar .topbar-profile .ai-assistant-entry,
body .svip-tips {
    display: none !important;
}

body .message-tips .msg-text-tail,
body .msg-text-tail {
    background-color: transparent !important;
    border: none !important;
    box-shadow: none !important;
    color: var(--tg-text-muted) !important;
}

/* 精简输入栏与聊天顶栏 QQ 专属冗余按钮（红包/窗口抖动/语音转文字/机器人指令/视频通话/屏幕共享/远程协助/群应用/邀请加群/发起群聊） */
body .chat-func-bar .bar-icon:has([aria-label*="红包"]),
body .chat-func-bar .bar-icon[aria-label*="红包"],
body .chat-func-bar .bar-icon:has([aria-label*="窗口抖动"]),
body .chat-func-bar .bar-icon[aria-label*="窗口抖动"],
body .chat-func-bar .bar-icon:has([aria-label*="语音输入文字"]),
body .chat-func-bar .bar-icon[aria-label*="语音输入文字"],
body .chat-func-bar .bar-icon:has([aria-label*="机器人指令"]),
body .chat-func-bar .bar-icon[aria-label*="机器人指令"],
body .chat-header .bar-icon:has([aria-label*="视频通话"]),
body .chat-header .bar-icon[aria-label*="视频通话"],
body .chat-header .bar-icon:has([aria-label*="屏幕"]),
body .chat-header .bar-icon[aria-label*="屏幕"],
body .chat-header .bar-icon:has([aria-label*="远程"]),
body .chat-header .bar-icon[aria-label*="远程"],
body .chat-header .bar-icon:has([aria-label*="群应用"]),
body .chat-header .bar-icon[aria-label*="群应用"],
body .chat-header .bar-icon:has([aria-label*="邀请"]),
body .chat-header .bar-icon[aria-label*="邀请"],
body .chat-header .bar-icon:has([aria-label*="发起"]),
body .chat-header .bar-icon[aria-label*="发起"],
body .chat-header .bar-icon:has([aria-label*="一起"]),
body .chat-header .bar-icon[aria-label*="一起"],
body .chat-header .bar-icon:has([aria-label*="文档"]),
body .chat-header .bar-icon[aria-label*="文档"],
body .group-member-list [class*="qzone"],
body .group-member-list [class*="update-status"],
body .group-member-list [class*="active-tag"],
body .sidebar-nav .nav-item:has([aria-label="会员专区"]),
body .sidebar-nav .nav-item[aria-label="会员专区"],
body .sidebar-nav .item-mail,
body .sidebar-nav .handoff-item {
    display: none !important;
}
`);
    }

    return parts.join('\n');
}
