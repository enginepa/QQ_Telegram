/*
 * Copyright (c) 2026 Engine
 * MIT License
 */

import { chat, log } from 'clover:renderer';
import { PLUGIN_ID, PLUGIN_META } from '../shared/defaults.js';

const logger = log(PLUGIN_ID);

// Telegram Desktop 语义色板索引数量（实际色值在 tokens.js 三套主题中分别映射）
const TG_SENDER_COLOR_COUNT = 7;

const SVG_HAMBURGER =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>';

const SVG_ATTACH =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>';

const SVG_SIDEBAR_PANEL =
    '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="15" y1="4" x2="15" y2="20"/></svg>';

const SVG_SEARCH =
    '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>';

const SVG_SINGLE_CHECK =
    '<svg width="11" height="10" viewBox="0 0 12 11" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="1.5 5.6 4.8 9 10.6 2"/></svg>';

const SVG_DOUBLE_CHECK =
    '<svg width="14" height="10" viewBox="0 0 16 11" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="1 5.6 4.4 9 10.6 2"/><polyline points="5.6 5.6 9 9 15.2 2"/></svg>';

function cleanSenderText(raw) {
    return String(raw || '')
        .replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

function resolveCheckmarkSvg(cfg, isSelf) {
    if (!isSelf) return '';
    const style = cfg?.outgoingCheckmarkStyle || 'off';
    if (style === 'single') return SVG_SINGLE_CHECK;
    if (style === 'double') return SVG_DOUBLE_CHECK;
    return '';
}

const ATTACH_MENU_ICONS = {
    media: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
    doc: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
    shot: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>',
};

const DRAWER_ICONS = {
    chat: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
    contacts: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    guild: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/></svg>',
    saved: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
    qzone: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    folders: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
    files: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/></svg>',
    history: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
    lock: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    settings: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    moon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
};

function pickSenderColor(seed) {
    const str = String(seed || '');
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = ((hash << 5) - hash + str.charCodeAt(i)) | 0;
    }
    return `var(--tg-sender-color-${Math.abs(hash) % TG_SENDER_COLOR_COUNT})`;
}

function formatMessageTime(rawTime) {
    const num = Number(rawTime);
    if (!Number.isFinite(num) || num <= 0) return '';
    const ms = num > 1e12 ? num : num * 1000;
    const date = new Date(ms);
    if (Number.isNaN(date.getTime())) return '';
    const hh = String(date.getHours()).padStart(2, '0');
    const mm = String(date.getMinutes()).padStart(2, '0');
    return `${hh}:${mm}`;
}

function isPlainBubbleContainer(bubbleEl, cfg) {
    if (!bubbleEl) return false;
    if (cfg && !cfg.overridePersonalizationBubble && bubbleEl.classList.contains('container--personalization')) {
        return false;
    }
    if (
        bubbleEl.classList.contains('ark-msg-content-container') ||
        bubbleEl.classList.contains('mix-message__container--lottie-face') ||
        bubbleEl.classList.contains('mix-message__container--market-face') ||
        bubbleEl.classList.contains('mix-message__container--pic') ||
        bubbleEl.classList.contains('mix-message__container--struct-markdown')
    ) {
        return false;
    }
    if (
        bubbleEl.querySelector(
            '.ark-view-message, .forward-msg, .normal-file, .file-element, .mix-message__container--lottie-face, .mix-message__container--market-face, .mix-message__container--struct-markdown',
        )
    ) {
        return false;
    }
    // 纯图片/视频无正文文字时不强插文本气泡元信息（由媒体悬浮时间胶囊接管）
    const hasMedia = !!bubbleEl.querySelector('.pic-element, .video-element');
    const hasText = !!bubbleEl.querySelector('.text-element, .reply-element');
    if (hasMedia && !hasText) return false;
    return true;
}

function isMediaOnlyBubbleContainer(bubbleEl) {
    if (!bubbleEl) return false;
    if (
        bubbleEl.classList.contains('ark-msg-content-container') ||
        bubbleEl.classList.contains('mix-message__container--lottie-face') ||
        bubbleEl.classList.contains('mix-message__container--market-face') ||
        bubbleEl.classList.contains('mix-message__container--struct-markdown')
    ) {
        return false;
    }
    if (
        bubbleEl.querySelector(
            '.ark-view-message, .forward-msg, .normal-file, .file-element, .mix-message__container--lottie-face, .mix-message__container--market-face, .mix-message__container--struct-markdown',
        )
    ) {
        return false;
    }
    const hasMedia =
        bubbleEl.classList.contains('mix-message__container--pic') ||
        !!bubbleEl.querySelector('.pic-element, .video-element');
    const hasText = !!bubbleEl.querySelector('.text-element, .reply-element');
    return hasMedia && !hasText;
}

function findNativeNavElement(ariaKeyword) {
    if (ariaKeyword === '更多') {
        return (
            document.querySelector('.sidebar-nav .func-menu-more-component .icon-item') ||
            document.querySelector('.sidebar-nav .func-menu-more-component')
        );
    }
    const candidates = Array.from(
        document.querySelectorAll('.sidebar-nav .nav-item, .sidebar-nav .func-menu__item'),
    );
    return (
        candidates.find((el) => {
            const label =
                el.getAttribute('aria-label') ||
                el.querySelector('[aria-label]')?.getAttribute('aria-label') ||
                '';
            return label.includes(ariaKeyword);
        }) || null
    );
}

function isNativeSidebarItemVisible(ariaKeyword) {
    const el = findNativeNavElement(ariaKeyword);
    if (!el) return false;
    const target = el.closest('.nav-item, .func-menu__item') || el;
    const cs = getComputedStyle(target);
    if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) < 0.1) {
        return false;
    }
    const rect = target.getBoundingClientRect();
    return rect.width > 10 && rect.height > 10;
}

function clickNativeNav(ariaKeyword) {
    if (ariaKeyword === '更多') {
        const iconBtn = document.querySelector('.sidebar-nav .func-menu-more-component .icon-item');
        if (iconBtn instanceof HTMLElement) {
            iconBtn.click();
            return true;
        }
    }
    const target = findNativeNavElement(ariaKeyword);
    if (target) {
        const innerBtn = target.querySelector('.icon-item[role="button"], .nav-item-activator, [role="button"]');
        if (innerBtn instanceof HTMLElement) innerBtn.click();
        else if (target instanceof HTMLElement) target.click();
        return true;
    }
    return false;
}

/**
 * 静默触发原生「更多」弹层并直接点击指定子项，消除抽屉内再弹二级菜单的套娃体验。
 * @param {{ selector?: string, text?: string }} matcher
 */
function triggerNativeMoreMenuItem(matcher) {
    const body = document.body;
    if (!body) return false;

    const findTarget = () => {
        const menu = document.querySelector('.q-context-menu.more-menu');
        if (!menu) return null;
        if (matcher.selector) {
            const el = menu.querySelector(matcher.selector);
            if (el instanceof HTMLElement) return el;
        }
        if (matcher.text) {
            const items = Array.from(menu.querySelectorAll('a.q-context-menu-item, .more-h-menu-icon'));
            const hit = items.find((el) => (el.textContent || '').trim() === matcher.text);
            if (hit instanceof HTMLElement) return hit;
        }
        return null;
    };

    const cleanupSilent = () => {
        body.classList.remove('qq-tg-silent-more-menu');
    };

    body.classList.add('qq-tg-silent-more-menu');

    const immediate = findTarget();
    if (immediate) {
        immediate.click();
        setTimeout(cleanupSilent, 120);
        return true;
    }

    const opened = clickNativeNav('更多');
    if (!opened) {
        cleanupSilent();
        return false;
    }

    let attempts = 0;
    const poll = () => {
        const target = findTarget();
        if (target) {
            target.click();
            setTimeout(cleanupSilent, 120);
            return;
        }
        attempts += 1;
        if (attempts < 18) {
            requestAnimationFrame(poll);
        } else {
            cleanupSilent();
        }
    };
    requestAnimationFrame(poll);
    return true;
}

function openNativeProfileCard() {
    const nick = document.querySelector('.topbar .profile-nickname__text');
    if (nick instanceof HTMLElement) {
        nick.click();
        return true;
    }
    const avatar = document.querySelector('.topbar .user-avatar');
    if (avatar instanceof HTMLElement) {
        avatar.click();
        return true;
    }
    return false;
}

function commitNativeSignature(nextValue) {
    const sigSpan = document.querySelector('.topbar .profile_signature');
    if (sigSpan instanceof HTMLElement) {
        sigSpan.click();
    }
    const applyValue = (tries = 0) => {
        const input = document.querySelector('.topbar .profile_signature_input');
        if (input instanceof HTMLInputElement) {
            const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
            if (setter) setter.call(input, nextValue);
            else input.value = nextValue;
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.dispatchEvent(new Event('change', { bubbles: true }));
            input.dispatchEvent(
                new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, bubbles: true }),
            );
            input.blur();
            return;
        }
        if (tries < 10) {
            requestAnimationFrame(() => applyValue(tries + 1));
        }
    };
    requestAnimationFrame(() => applyValue(0));
}

function clickComposerBarIcon(ariaKeyword) {
    const inputArea = document.querySelector('.chat-input-area');
    if (!inputArea) return false;
    const icon =
        inputArea.querySelector(`.chat-func-bar .bar-icon[aria-label*="${ariaKeyword}"]`) ||
        inputArea.querySelector(`.chat-func-bar .bar-icon:has([aria-label*="${ariaKeyword}"])`);
    const target =
        icon?.querySelector(`.icon-item[aria-label*="${ariaKeyword}"]`) ||
        icon?.querySelector('.icon-item[role="button"]') ||
        icon?.querySelector('button, [role="button"], i, svg') ||
        icon;
    if (target instanceof HTMLElement) {
        target.click();
        return true;
    }
    return false;
}

function isCurrentNightMode(cfg) {
    if (cfg.themePreset === 'night' || cfg.themePreset === 'tinted') return true;
    if (cfg.themePreset === 'day') return false;
    return document.body?.getAttribute('q-theme') === 'dark';
}

/**
 * 创建 Telegram 交互增强控制器（支持配置实时热更新与无残留热卸载）。
 * @param {ReturnType<import('./state.js').createConfigStore>} configStore
 */
export function createTgEnhancementsController(configStore) {
    let disposed = false;
    let currentCfg = configStore.get();

    // 1. 气泡内联昵称与时间戳 (chat.onMessage)
    let stopChatMessages = null;
    let lastInlineMetaSig = '';

    // 2. 侧滑主菜单抽屉状态
    let drawerBackdrop = null;
    let drawerEl = null;
    let drawerSwitchEl = null;
    let drawerAvatarEl = null;
    let drawerNameEl = null;
    let drawerOpen = false;
    let hamburgerBtn = null;

    // 3. 顶栏双行 + 历史搜索 + 右栏一键切换状态
    let searchMsgBtn = null;
    let panelToggleBtn = null;

    // 4. 输入栏左侧回形针代理与附件浮层菜单
    let attachBtn = null;
    let attachMenu = null;
    let attachMenuOpen = false;
    let outsideClickAttached = false;

    // 5. DOM 观察器与快捷键
    let domObserver = null;
    let rafToken = 0;
    let keydownAttached = false;
    let supportsShellEnhance = false;
    let supportsInlineMeta = false;
    let scheduleDomSync = () => {};

    const closeDrawer = () => {
        drawerOpen = false;
        drawerBackdrop?.classList.remove('is-open');
        drawerEl?.classList.remove('is-open');
    };

    const syncDrawerMeta = () => {
        if (!drawerEl) return;
        const nightOn = isCurrentNightMode(currentCfg);
        drawerSwitchEl?.classList.toggle('is-on', nightOn);

        if (drawerAvatarEl) {
            const avatarImg = document.querySelector(
                '.topbar .user-avatar img, .sidebar__avatar img, .online-avatar img, .sidebar .avatar img',
            );
            const avatarBgEl = document.querySelector(
                '.topbar .user-avatar, .topbar .user-profile-card__avatar .avatar, .sidebar__avatar .avatar',
            );
            const imgSrc = avatarImg?.getAttribute('src') || '';
            const bgImage = avatarBgEl ? getComputedStyle(avatarBgEl).backgroundImage : '';

            if (imgSrc) {
                if (drawerAvatarEl.dataset.src !== imgSrc) {
                    drawerAvatarEl.dataset.src = imgSrc;
                    drawerAvatarEl.style.backgroundImage = '';
                    drawerAvatarEl.innerHTML = '';
                    const img = document.createElement('img');
                    img.src = imgSrc;
                    img.alt = 'avatar';
                    drawerAvatarEl.append(img);
                }
            } else if (bgImage && bgImage !== 'none') {
                if (drawerAvatarEl.dataset.src !== bgImage) {
                    drawerAvatarEl.dataset.src = bgImage;
                    drawerAvatarEl.innerHTML = '';
                    drawerAvatarEl.style.backgroundImage = bgImage;
                    drawerAvatarEl.style.backgroundSize = 'cover';
                    drawerAvatarEl.style.backgroundPosition = 'center';
                }
            } else if (!drawerAvatarEl.textContent) {
                drawerAvatarEl.textContent = 'Q';
            }
        }
        if (drawerNameEl) {
            const nick =
                document.querySelector('.topbar .profile-nickname__text')?.textContent?.trim() ||
                document.querySelector('.topbar .user-profile-card__nick')?.textContent?.trim() ||
                'QQ Desktop';
            drawerNameEl.textContent = nick;
        }
        const subEl = drawerEl.querySelector('.qq-tg-drawer__sub');
        if (subEl) {
            const sig = document.querySelector('.topbar .profile_signature')?.textContent?.trim();
            subEl.textContent = sig || '在线 · Telegram 风格模式';
        }

        // 动态去重：主界面侧栏已可见的导航入口不在抽屉重复显示，仅展示主界面隐藏或未呈现的入口
        drawerEl.querySelectorAll('.qq-tg-drawer__item[data-native-keyword]').forEach((btn) => {
            const kw = btn.getAttribute('data-native-keyword');
            if (!kw) return;
            const visibleOnRail = isNativeSidebarItemVisible(kw);
            btn.style.display = visibleOnRail ? 'none' : '';
        });

        // 松耦合群分组插件联动：检测到外部插件宣告能力时展示「管理聊天分组」入口
        const foldersBtn = drawerEl.querySelector('.qq-tg-drawer__item[data-clover-folders-entry="1"]');
        if (foldersBtn instanceof HTMLElement) {
            const hasFoldersPlugin = document.documentElement.dataset.cloverFoldersActive === '1';
            foldersBtn.style.display = hasFoldersPlugin ? '' : 'none';
        }
    };

    const onFoldersProtocolEvent = () => {
        if (drawerEl) syncDrawerMeta();
    };
    let foldersEventsAttached = false;

    const openDrawer = () => {
        syncDrawerMeta();
        drawerOpen = true;
        drawerBackdrop?.classList.add('is-open');
        drawerEl?.classList.add('is-open');
    };

    const mountDrawerDom = () => {
        if (drawerEl) return;

        drawerBackdrop = document.createElement('div');
        drawerBackdrop.className = 'qq-tg-drawer-backdrop';
        drawerBackdrop.addEventListener('click', closeDrawer);

        drawerEl = document.createElement('aside');
        drawerEl.className = 'qq-tg-drawer';
        drawerEl.setAttribute('role', 'dialog');
        drawerEl.setAttribute('aria-label', 'Telegram 风格主菜单');

        const header = document.createElement('div');
        header.className = 'qq-tg-drawer__header';

        const profileBtn = document.createElement('button');
        profileBtn.type = 'button';
        profileBtn.className = 'qq-tg-drawer__profile-btn';
        profileBtn.title = '点击打开个人资料卡（修改头像 / 昵称）';
        profileBtn.addEventListener('click', () => {
            closeDrawer();
            setTimeout(() => {
                openNativeProfileCard();
            }, 0);
        });

        drawerAvatarEl = document.createElement('div');
        drawerAvatarEl.className = 'qq-tg-drawer__avatar';
        drawerAvatarEl.textContent = 'Q';

        drawerNameEl = document.createElement('div');
        drawerNameEl.className = 'qq-tg-drawer__name';
        drawerNameEl.textContent = 'QQ Desktop';

        profileBtn.append(drawerAvatarEl, drawerNameEl);

        const sub = document.createElement('button');
        sub.type = 'button';
        sub.className = 'qq-tg-drawer__sub';
        sub.title = '点击编辑个性签名';
        sub.textContent = '在线 · Telegram 风格模式';

        sub.addEventListener('click', () => {
            if (header.querySelector('.qq-tg-drawer__sig-input')) return;
            const currentSig =
                document.querySelector('.topbar .profile_signature')?.textContent?.trim() || '';
            const input = document.createElement('input');
            input.type = 'text';
            input.className = 'qq-tg-drawer__sig-input';
            input.value = currentSig;
            input.placeholder = '输入个性签名，回车保存';
            sub.style.display = 'none';
            header.append(input);
            input.focus();
            input.select();

            let finished = false;
            const finish = (save) => {
                if (finished) return;
                finished = true;
                const nextVal = input.value.trim();
                input.remove();
                sub.style.display = '';
                if (save && nextVal !== currentSig) {
                    sub.textContent = nextVal || '编辑个性签名';
                    commitNativeSignature(nextVal);
                }
            };

            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    finish(true);
                } else if (e.key === 'Escape') {
                    e.preventDefault();
                    e.stopPropagation();
                    finish(false);
                }
            });
            input.addEventListener('blur', () => finish(true));
        });

        header.append(profileBtn, sub);

        const list = document.createElement('div');
        list.className = 'qq-tg-drawer__list';

        const addItem = (iconSvg, label, onClick, { extraRight = null, nativeKeyword = '', extraAttrs = null } = {}) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'qq-tg-drawer__item';
            if (nativeKeyword) btn.setAttribute('data-native-keyword', nativeKeyword);
            if (extraAttrs) {
                for (const [k, v] of Object.entries(extraAttrs)) btn.setAttribute(k, v);
            }

            const iconSpan = document.createElement('span');
            iconSpan.className = 'qq-tg-drawer__item-icon';
            iconSpan.innerHTML = iconSvg;

            const labelSpan = document.createElement('span');
            labelSpan.className = 'qq-tg-drawer__item-label';
            labelSpan.textContent = label;

            btn.append(iconSpan, labelSpan);
            if (extraRight) btn.append(extraRight);
            btn.addEventListener('click', onClick);
            list.append(btn);
        };

        addItem(DRAWER_ICONS.chat, '所有消息', () => {
            closeDrawer();
            clickNativeNav('消息');
        }, { nativeKeyword: '消息' });
        addItem(DRAWER_ICONS.contacts, '联系人', () => {
            closeDrawer();
            clickNativeNav('联系人');
        }, { nativeKeyword: '联系人' });
        addItem(DRAWER_ICONS.guild, '腾讯频道', () => {
            closeDrawer();
            clickNativeNav('频道');
        }, { nativeKeyword: '频道' });
        addItem(DRAWER_ICONS.qzone, 'QQ 空间', () => {
            closeDrawer();
            clickNativeNav('空间');
        }, { nativeKeyword: '空间' });
        addItem(DRAWER_ICONS.folders, '管理聊天分组', () => {
            closeDrawer();
            window.dispatchEvent(new CustomEvent('clover:folders:open-manager'));
        }, { extraAttrs: { 'data-clover-folders-entry': '1' } });
        addItem(DRAWER_ICONS.saved, '收藏', () => {
            closeDrawer();
            setTimeout(() => triggerNativeMoreMenuItem({ selector: '.item-collection' }), 0);
        });
        addItem(DRAWER_ICONS.files, '文件', () => {
            closeDrawer();
            setTimeout(() => triggerNativeMoreMenuItem({ selector: '.item-folder' }), 0);
        });
        addItem(DRAWER_ICONS.history, '聊天记录管理', () => {
            closeDrawer();
            setTimeout(() => triggerNativeMoreMenuItem({ text: '聊天记录管理' }), 0);
        });
        addItem(DRAWER_ICONS.settings, '设置', () => {
            closeDrawer();
            setTimeout(() => triggerNativeMoreMenuItem({ text: '设置' }), 0);
        });
        addItem(DRAWER_ICONS.lock, '锁定', () => {
            closeDrawer();
            setTimeout(() => triggerNativeMoreMenuItem({ text: '锁定' }), 0);
        });

        drawerSwitchEl = document.createElement('span');
        drawerSwitchEl.className = 'qq-tg-drawer__switch';
        addItem(
            DRAWER_ICONS.moon,
            '夜间模式',
            () => {
                const nextPreset = isCurrentNightMode(currentCfg) ? 'day' : 'night';
                void configStore.patch({ themePreset: nextPreset });
            },
            { extraRight: drawerSwitchEl },
        );

        const footer = document.createElement('div');
        footer.className = 'qq-tg-drawer__footer';
        footer.textContent = `${PLUGIN_META.pluginName} ${PLUGIN_META.version} · tdesktop style`;

        drawerEl.append(header, list, footer);
        document.body.append(drawerBackdrop, drawerEl);
        if (!foldersEventsAttached) {
            window.addEventListener('clover:folders:changed', onFoldersProtocolEvent);
            window.addEventListener('clover:folders:disposed', onFoldersProtocolEvent);
            foldersEventsAttached = true;
        }
        syncDrawerMeta();
    };

    const unmountDrawerDom = () => {
        closeDrawer();
        document.body?.classList.remove('qq-tg-silent-more-menu');
        if (foldersEventsAttached) {
            window.removeEventListener('clover:folders:changed', onFoldersProtocolEvent);
            window.removeEventListener('clover:folders:disposed', onFoldersProtocolEvent);
            foldersEventsAttached = false;
        }
        hamburgerBtn?.remove();
        hamburgerBtn = null;
        drawerBackdrop?.remove();
        drawerBackdrop = null;
        drawerEl?.remove();
        drawerEl = null;
        drawerSwitchEl = null;
        drawerAvatarEl = null;
        drawerNameEl = null;
    };

    const ensureHamburger = () => {
        if (!currentCfg.enabled || !currentCfg.tgSideDrawer) {
            unmountDrawerDom();
            return;
        }
        const sidebarNav = document.querySelector('.sidebar-nav');
        if (!sidebarNav) return;

        mountDrawerDom();
        if (!hamburgerBtn || !hamburgerBtn.isConnected) {
            hamburgerBtn = document.createElement('button');
            hamburgerBtn.type = 'button';
            hamburgerBtn.className = 'qq-tg-hamburger-btn';
            hamburgerBtn.title = '打开 Telegram 风格主菜单';
            hamburgerBtn.setAttribute('aria-label', '主菜单');
            hamburgerBtn.innerHTML = SVG_HAMBURGER;
            hamburgerBtn.addEventListener('click', () => {
                if (drawerOpen) closeDrawer();
                else openDrawer();
            });
            sidebarNav.prepend(hamburgerBtn);
        }
        syncDrawerMeta();
    };

    const cleanupHeaderEnhancements = () => {
        document.querySelectorAll('.chat-header__contact-name[data-qq-tg-split]').forEach((el) => {
            delete el.dataset.qqTgSplit;
        });
        document.querySelectorAll('.qq-tg-header-meta').forEach((el) => el.remove());
        searchMsgBtn?.remove();
        searchMsgBtn = null;
        panelToggleBtn?.remove();
        panelToggleBtn = null;
    };

    const syncHeaderEnhancements = () => {
        if (!currentCfg.enabled || !currentCfg.tgHeaderEnhance) {
            cleanupHeaderEnhancements();
            return;
        }

        const header = document.querySelector('.chat-header');
        if (!header) return;

        // 1. 双行标题：匹配 "群名 (99)" 或 "群名（99）"
        const contactNameEl = header.querySelector('.chat-header__contact-name');
        if (contactNameEl && contactNameEl.parentElement) {
            const rawText = (contactNameEl.textContent || '').replace(/\s+/g, ' ').trim();
            const match = rawText.match(/^(.*?)\s*[（(](\d+)[）)]\s*$/);
            let metaEl = contactNameEl.parentElement.querySelector('.qq-tg-header-meta');

            if (match) {
                const titleText = match[1].trim() || rawText;
                const countText = `${match[2]} 位成员`;
                contactNameEl.dataset.qqTgSplit = '1';

                if (!metaEl) {
                    metaEl = document.createElement('div');
                    metaEl.className = 'qq-tg-header-meta';
                    const t = document.createElement('div');
                    t.className = 'qq-tg-header-meta__title';
                    const s = document.createElement('div');
                    s.className = 'qq-tg-header-meta__sub';
                    metaEl.append(t, s);
                    contactNameEl.insertAdjacentElement('afterend', metaEl);
                }

                const titleNode = metaEl.querySelector('.qq-tg-header-meta__title');
                const subNode = metaEl.querySelector('.qq-tg-header-meta__sub');
                if (titleNode && titleNode.textContent !== titleText) {
                    titleNode.textContent = titleText;
                }
                if (subNode && subNode.textContent !== countText) {
                    subNode.textContent = countText;
                }
            } else {
                if (contactNameEl.dataset.qqTgSplit) {
                    delete contactNameEl.dataset.qqTgSplit;
                }
                metaEl?.remove();
            }
        }

        const actionBar = header.querySelector('.func-bar-top, .func-bar-native');
        if (!actionBar) return;

        // 2. 聊天记录搜索按钮（对齐 tdesktop 顶栏最左侧 🔍，代理底栏聊天记录）
        if (!searchMsgBtn || !searchMsgBtn.isConnected) {
            searchMsgBtn = document.createElement('button');
            searchMsgBtn.type = 'button';
            searchMsgBtn.className = 'qq-tg-search-msg-btn';
            searchMsgBtn.title = '搜索聊天记录';
            searchMsgBtn.setAttribute('aria-label', '搜索聊天记录');
            searchMsgBtn.innerHTML = SVG_SEARCH;
            searchMsgBtn.addEventListener('click', () => {
                clickComposerBarIcon('聊天记录');
            });
            actionBar.prepend(searchMsgBtn);
        }

        // 3. 右侧群面板一键切换按钮（对齐 tdesktop 顶栏 ▯，放在语音通话之后、更多之前）
        const hasGroupPanel = !!document.querySelector('.group-panel .group-box__container');
        if (hasGroupPanel) {
            if (!panelToggleBtn || !panelToggleBtn.isConnected) {
                panelToggleBtn = document.createElement('button');
                panelToggleBtn.type = 'button';
                panelToggleBtn.className = 'qq-tg-panel-toggle-btn';
                panelToggleBtn.title = '切换右侧群公告 / 成员栏 (Alt+])';
                panelToggleBtn.setAttribute('aria-label', '切换群信息侧栏');
                panelToggleBtn.innerHTML = SVG_SIDEBAR_PANEL;
                panelToggleBtn.addEventListener('click', () => {
                    void configStore.patch({
                        hideGroupSidePanel: !configStore.get().hideGroupSidePanel,
                    });
                });
                const moreIcon =
                    actionBar.querySelector('.bar-icon[aria-label*="更多"]') ||
                    actionBar.querySelector('.bar-icon:has([aria-label*="更多"])') ||
                    actionBar.lastElementChild;
                if (moreIcon && moreIcon !== searchMsgBtn) {
                    actionBar.insertBefore(panelToggleBtn, moreIcon);
                } else {
                    actionBar.append(panelToggleBtn);
                }
            }
            const isPanelVisible = currentCfg.hideGroupSidePanel === false;
            panelToggleBtn.classList.toggle('is-active', isPanelVisible);
        } else {
            panelToggleBtn?.remove();
            panelToggleBtn = null;
        }
    };

    const closeAttachMenu = () => {
        attachMenuOpen = false;
        attachMenu?.classList.remove('is-open');
        attachBtn?.classList.remove('is-open');
    };

    const onDocumentMouseDown = (event) => {
        if (!attachMenuOpen) return;
        const target = event.target;
        if (target instanceof Node) {
            if (attachMenu?.contains(target) || attachBtn?.contains(target)) {
                return;
            }
        }
        closeAttachMenu();
    };

    const ensureAttachMenuDom = () => {
        if (attachMenu && attachMenu.isConnected) return;
        attachMenu = document.createElement('div');
        attachMenu.className = 'qq-tg-attach-menu';
        attachMenu.setAttribute('role', 'menu');
        attachMenu.setAttribute('aria-label', '发送附件菜单');

        const items = [
            { icon: ATTACH_MENU_ICONS.media, label: '图片或视频', keyword: '图片' },
            { icon: ATTACH_MENU_ICONS.doc, label: '文档', keyword: '文件' },
            { icon: ATTACH_MENU_ICONS.shot, label: '截图', keyword: '截图' },
        ];

        for (const item of items) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'qq-tg-attach-menu__item';
            btn.setAttribute('role', 'menuitem');

            const iconSpan = document.createElement('span');
            iconSpan.className = 'qq-tg-attach-menu__icon';
            iconSpan.innerHTML = item.icon;

            const textSpan = document.createElement('span');
            textSpan.textContent = item.label;

            btn.append(iconSpan, textSpan);
            btn.addEventListener('click', () => {
                closeAttachMenu();
                clickComposerBarIcon(item.keyword);
            });
            attachMenu.append(btn);
        }

        document.body.append(attachMenu);
        if (!outsideClickAttached) {
            document.addEventListener('mousedown', onDocumentMouseDown, true);
            outsideClickAttached = true;
        }
    };

    const openAttachMenu = () => {
        if (!attachBtn) return;
        ensureAttachMenuDom();
        const rect = attachBtn.getBoundingClientRect();
        if (attachMenu) {
            attachMenu.style.left = `${Math.max(8, Math.round(rect.left))}px`;
            attachMenu.style.bottom = `${Math.max(52, Math.round(window.innerHeight - rect.top + 8))}px`;
            attachMenu.classList.add('is-open');
            attachBtn.classList.add('is-open');
            attachMenuOpen = true;
        }
    };

    const cleanupAttachProxy = () => {
        closeAttachMenu();
        attachMenu?.remove();
        attachMenu = null;
        if (outsideClickAttached) {
            document.removeEventListener('mousedown', onDocumentMouseDown, true);
            outsideClickAttached = false;
        }
        attachBtn?.remove();
        attachBtn = null;
    };

    const syncAttachProxy = () => {
        if (!currentCfg.enabled || !currentCfg.tgComposerAndShortcuts || currentCfg.compactComposer === false) {
            cleanupAttachProxy();
            return;
        }
        const inputArea = document.querySelector('.chat-input-area');
        if (!inputArea) return;

        if (!attachBtn || !attachBtn.isConnected) {
            attachBtn = document.createElement('button');
            attachBtn.type = 'button';
            attachBtn.className = 'qq-tg-attach-btn';
            attachBtn.title = '发送图片、文档或截图';
            attachBtn.setAttribute('aria-label', '发送附件');
            attachBtn.innerHTML = SVG_ATTACH;
            attachBtn.addEventListener('click', (event) => {
                event.stopPropagation();
                if (attachMenuOpen) closeAttachMenu();
                else openAttachMenu();
            });
            inputArea.prepend(attachBtn);
        }
    };

    const syncInlineBubbleMeta = () => {
        const shouldRun = Boolean(currentCfg.enabled && currentCfg.tgInlineBubbleMeta && supportsInlineMeta);
        if (!shouldRun) {
            stopChatMessages?.();
            stopChatMessages = null;
            lastInlineMetaSig = '';
            return;
        }
        const nextSig = `${Boolean(currentCfg.overridePersonalizationBubble)}:${currentCfg.outgoingCheckmarkStyle || 'off'}`;
        if (stopChatMessages && lastInlineMetaSig === nextSig) return;
        if (stopChatMessages) {
            stopChatMessages();
            stopChatMessages = null;
        }
        lastInlineMetaSig = nextSig;

        try {
            stopChatMessages = chat.onMessage(({ el, contentEl, message, isSelf }) => {
                if (!el || !contentEl) return;
                const containerEl =
                    contentEl.closest('.message-container') ||
                    el.querySelector('.message-container') ||
                    el;
                const bubbleEl =
                    contentEl.closest('.msg-content-container') ||
                    containerEl.querySelector('.msg-content-container');
                if (!bubbleEl) return;

                scheduleDomSync();

                const timeText = formatMessageTime(message?.msgTime);
                const checkSvg = resolveCheckmarkSvg(currentCfg, isSelf);

                // 纯图片 / 视频消息：右下角悬浮 Telegram 半透明圆角时间胶囊
                if (!isPlainBubbleContainer(bubbleEl, currentCfg)) {
                    if (!timeText || !isMediaOnlyBubbleContainer(bubbleEl)) return;
                    const mediaTimeNode = document.createElement('span');
                    mediaTimeNode.className = 'qq-tg-media-time';
                    const textSpan = document.createElement('span');
                    textSpan.textContent = timeText;
                    mediaTimeNode.append(textSpan);
                    if (checkSvg) {
                        const checkSpan = document.createElement('span');
                        checkSpan.className = 'qq-tg-inline-time__check';
                        checkSpan.innerHTML = checkSvg;
                        mediaTimeNode.append(checkSpan);
                    }
                    bubbleEl.dataset.qqTgMediaTime = '1';
                    bubbleEl.append(mediaTimeNode);
                    return () => {
                        mediaTimeNode.remove();
                        if (bubbleEl.dataset.qqTgMediaTime) {
                            delete bubbleEl.dataset.qqTgMediaTime;
                        }
                    };
                }

                let senderNode = null;
                let timeNode = null;

                // 1. 群聊对方消息：将发送者昵称无损放进气泡顶部，并隐藏外部 .user-name
                const extUserName = containerEl.querySelector('.user-name');
                const senderName = cleanSenderText(
                    (typeof message?.sendMemberName === 'string' && message.sendMemberName) ||
                        (typeof message?.sendNickName === 'string' && message.sendNickName) ||
                        extUserName?.querySelector('.text-ellipsis, .user-name__text')?.textContent ||
                        extUserName?.textContent ||
                        '',
                );

                if (!isSelf && senderName && extUserName) {
                    senderNode = document.createElement('div');
                    senderNode.className = 'qq-tg-inline-sender';
                    senderNode.textContent = senderName;
                    senderNode.style.color = pickSenderColor(
                        message?.senderUid || message?.senderUin || senderName,
                    );
                    bubbleEl.prepend(senderNode);
                    containerEl.dataset.qqTgInlineSender = '1';
                }

                // 2. 彩色引用块：按被引用发送者名称确定性着色，还原 TG 左竖条 + 柔和同色底纹
                const replyEl = bubbleEl.querySelector('.reply-element');
                if (replyEl) {
                    const quotedAuthor = cleanSenderText(
                        replyEl.querySelector('.reply-info .text-ellipsis, .reply-info')?.textContent || '',
                    );
                    if (quotedAuthor) {
                        replyEl.style.setProperty('--tg-quote-color', pickSenderColor(quotedAuthor));
                    }
                }

                // 3. 每条文本气泡右下角同行内联时间戳 (HH:MM + 可选纯装饰勾号) + 末尾隐形占位符
                let spacerNode = null;
                if (timeText) {
                    const msgContentEl =
                        bubbleEl.querySelector('.message-content.mix-message__inner, .message-content.reply-message__inner, .message-content') ||
                        bubbleEl;
                    spacerNode = document.createElement('span');
                    spacerNode.className = checkSvg ? 'qq-tg-time-spacer qq-tg-time-spacer--self' : 'qq-tg-time-spacer';
                    spacerNode.setAttribute('aria-hidden', 'true');
                    msgContentEl.append(spacerNode);

                    timeNode = document.createElement('span');
                    timeNode.className = 'qq-tg-inline-time';
                    const textSpan = document.createElement('span');
                    textSpan.textContent = timeText;
                    timeNode.append(textSpan);
                    if (checkSvg) {
                        const checkSpan = document.createElement('span');
                        checkSpan.className = 'qq-tg-inline-time__check';
                        checkSpan.innerHTML = checkSvg;
                        timeNode.append(checkSpan);
                    }
                    bubbleEl.append(timeNode);
                }

                return () => {
                    senderNode?.remove();
                    spacerNode?.remove();
                    timeNode?.remove();
                    if (replyEl) {
                        replyEl.style.removeProperty('--tg-quote-color');
                    }
                    if (containerEl.dataset.qqTgInlineSender) {
                        delete containerEl.dataset.qqTgInlineSender;
                    }
                };
            });
        } catch (err) {
            logger.warn(`chat.onMessage attach failed: ${err?.message ?? String(err)}`);
        }
    };

    const onKeyDown = (event) => {
        if (!currentCfg.enabled) return;

        if (event.key === 'Escape') {
            if (attachMenuOpen) {
                event.preventDefault();
                closeAttachMenu();
                return;
            }
            if (drawerOpen) {
                event.preventDefault();
                closeDrawer();
                return;
            }
            const active = document.activeElement;
            if (active instanceof HTMLElement && active.closest('.contact-top-bar')) {
                active.blur();
            }
            return;
        }

        if (!currentCfg.tgComposerAndShortcuts) return;

        // Ctrl+K：Telegram 经典快速聚焦搜索框
        if ((event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === 'k') {
            const searchInput = document.querySelector('.contact-top-bar input');
            if (searchInput instanceof HTMLInputElement) {
                event.preventDefault();
                searchInput.focus();
                searchInput.select();
            }
            return;
        }

        // Alt+]：快速切换右侧群公告/成员栏
        if (event.altKey && !event.ctrlKey && !event.metaKey && event.key === ']') {
            event.preventDefault();
            void configStore.patch({
                hideGroupSidePanel: !configStore.get().hideGroupSidePanel,
            });
        }
    };

    const clearMessageGrouping = () => {
        document.querySelectorAll('.message-container[data-qq-tg-group]').forEach((el) => {
            delete el.dataset.qqTgGroup;
        });
        document.querySelectorAll('.message-container[data-qq-tg-avatar]').forEach((el) => {
            delete el.dataset.qqTgAvatar;
        });
    };

    const syncMessageGrouping = () => {
        if (!currentCfg.enabled || !currentCfg.tgInlineBubbleMeta) {
            clearMessageGrouping();
            return;
        }
        const items = Array.from(document.querySelectorAll('.chat-msg-area__vlist .ml-item'));
        if (!items.length) return;

        let lastOtherKey = null;
        const rows = items.map((item) => {
            const hasBreakBefore = Boolean(item.querySelector('.message__timestamp, .gray-tip-message'));
            if (hasBreakBefore) {
                lastOtherKey = null;
            }
            const container = item.querySelector('.message-container');
            if (!container) {
                lastOtherKey = null;
                return { container: null, key: null, hasAvatar: false, breakBefore: true };
            }
            const isSelf = container.classList.contains('message-container--self');
            const avatarImgSrc =
                container.querySelector('.avatar-span img:not([src*="pendant"])')?.getAttribute('src') || '';
            const avatarBg =
                !avatarImgSrc
                    ? container.querySelector('.avatar-span .avatar, .avatar-span .avatar-native')?.style?.backgroundImage || ''
                    : '';
            const hasAvatar = Boolean(
                avatarImgSrc ||
                (avatarBg && avatarBg !== 'none') ||
                container.querySelector('.avatar-span img'),
            );
            const userNameEl = container.querySelector('.user-name');
            const nameText = cleanSenderText(
                container.querySelector('.qq-tg-inline-sender')?.textContent ||
                    userNameEl?.querySelector('.text-ellipsis, .user-name__text')?.textContent ||
                    userNameEl?.textContent ||
                    '',
            );

            if (isSelf) {
                lastOtherKey = null;
                return { container, key: `self:${nameText || avatarImgSrc || 'me'}`, hasAvatar, breakBefore: hasBreakBefore };
            }

            const idPart = nameText || avatarImgSrc || avatarBg;
            let key = null;
            if (idPart) {
                key = `other:${idPart}`;
                lastOtherKey = key;
            } else if (!userNameEl) {
                // 私聊无 .user-name
                key = 'other:peer';
                lastOtherKey = key;
            } else if (lastOtherKey) {
                // QQNT 群聊原生连续消息：中间/后续项 .user-name 含不可见字符 \u2061 且无头像，继承上一条发送者
                key = lastOtherKey;
            }
            return { container, key, hasAvatar, breakBefore: hasBreakBefore };
        });

        let i = 0;
        while (i < rows.length) {
            const cur = rows[i];
            if (!cur.container || !cur.key) {
                if (cur.container) {
                    delete cur.container.dataset.qqTgGroup;
                    delete cur.container.dataset.qqTgAvatar;
                }
                i += 1;
                continue;
            }
            let j = i;
            while (j + 1 < rows.length && !rows[j + 1].breakBefore && rows[j + 1].key === cur.key) {
                j += 1;
            }
            const groupLen = j - i + 1;
            if (groupLen === 1) {
                delete cur.container.dataset.qqTgGroup;
                delete cur.container.dataset.qqTgAvatar;
            } else {
                // 仅在同组中最后一条拥有真实头像的消息上显示头像，其余隐藏；若全组无头像则不强制隐藏
                let lastAvatarIdx = -1;
                for (let k = i; k <= j; k++) {
                    if (rows[k].hasAvatar) lastAvatarIdx = k;
                }
                for (let k = i; k <= j; k++) {
                    const row = rows[k];
                    if (k === i) row.container.dataset.qqTgGroup = 'first';
                    else if (k === j) row.container.dataset.qqTgGroup = 'last';
                    else row.container.dataset.qqTgGroup = 'mid';

                    if (lastAvatarIdx !== -1 && k !== lastAvatarIdx) {
                        row.container.dataset.qqTgAvatar = 'hide';
                    } else {
                        delete row.container.dataset.qqTgAvatar;
                    }
                }
            }
            i = j + 1;
        }
    };

    scheduleDomSync = () => {
        if (disposed || rafToken) return;
        rafToken = requestAnimationFrame(() => {
            rafToken = 0;
            if (disposed) return;
            if (supportsShellEnhance) {
                ensureHamburger();
                syncHeaderEnhancements();
                syncAttachProxy();
            } else {
                unmountDrawerDom();
                cleanupHeaderEnhancements();
                cleanupAttachProxy();
            }
            if (supportsInlineMeta) {
                syncMessageGrouping();
            } else {
                clearMessageGrouping();
            }
        });
    };

    const ensureObserverAndKeys = () => {
        const needShell =
            supportsShellEnhance &&
            currentCfg.enabled &&
            (currentCfg.tgSideDrawer || currentCfg.tgHeaderEnhance || currentCfg.tgComposerAndShortcuts);
        const needMeta = supportsInlineMeta && currentCfg.enabled && currentCfg.tgInlineBubbleMeta;
        const needAnyDom = needShell || needMeta;

        if (needAnyDom) {
            if (!domObserver && document.body) {
                domObserver = new MutationObserver(scheduleDomSync);
                domObserver.observe(document.body, { childList: true, subtree: true });
            }
            if (supportsShellEnhance && !keydownAttached) {
                window.addEventListener('keydown', onKeyDown, true);
                keydownAttached = true;
            } else if (!supportsShellEnhance && keydownAttached) {
                window.removeEventListener('keydown', onKeyDown, true);
                keydownAttached = false;
            }
            scheduleDomSync();
        } else {
            domObserver?.disconnect();
            domObserver = null;
            if (keydownAttached) {
                window.removeEventListener('keydown', onKeyDown, true);
                keydownAttached = false;
            }
            unmountDrawerDom();
            cleanupHeaderEnhancements();
            cleanupAttachProxy();
            clearMessageGrouping();
        }
    };

    return {
        update(nextCfg, windowKind = 'main') {
            if (disposed) return;
            currentCfg = nextCfg;
            supportsShellEnhance = windowKind === 'main' || windowKind === 'chat';
            supportsInlineMeta =
                windowKind === 'main' ||
                windowKind === 'chat' ||
                windowKind === 'record' ||
                windowKind === 'other';
            syncInlineBubbleMeta();
            ensureObserverAndKeys();
            if (drawerEl) {
                syncDrawerMeta();
            }
        },
        onRouteChange() {
            if (disposed) return;
            if (supportsShellEnhance || supportsInlineMeta) {
                scheduleDomSync();
            }
        },
        dispose() {
            if (disposed) return;
            disposed = true;
            if (rafToken) {
                cancelAnimationFrame(rafToken);
                rafToken = 0;
            }
            domObserver?.disconnect();
            domObserver = null;
            if (keydownAttached) {
                window.removeEventListener('keydown', onKeyDown, true);
                keydownAttached = false;
            }
            stopChatMessages?.();
            stopChatMessages = null;
            unmountDrawerDom();
            cleanupHeaderEnhancements();
            cleanupAttachProxy();
            clearMessageGrouping();
        },
    };
}
