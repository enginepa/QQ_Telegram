/*
 * Copyright (c) 2026 Engine
 * MIT License
 */

import { chat, dom, log } from 'clover:renderer';
import { DEFAULT_DRAWER_ORDER, PLUGIN_ID, PLUGIN_META } from '../shared/defaults.js';

const logger = log(PLUGIN_ID);

// Telegram Desktop 语义色板索引数量（实际色值在 tokens.js 三套主题中分别映射）
const TG_SENDER_COLOR_COUNT = 7;

const SVG_HAMBURGER =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>';

const SVG_ATTACH =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>';

const SVG_REPLY =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg>';

const SVG_CLOSE =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>';

const SVG_SIDEBAR_PANEL =
    '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="15" y1="4" x2="15" y2="20"/></svg>';

const SVG_LIST_EXPANDED =
    '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="10" y1="4" x2="10" y2="20"/><polyline points="15 9 12.5 12 15 15"/></svg>';

const SVG_LIST_COMPACT =
    '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="7.5" y1="4" x2="7.5" y2="20"/><polyline points="14.5 9 12 12 14.5 15"/></svg>';

const SVG_LIST_HIDDEN =
    '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><polyline points="10.5 9 13.5 12 10.5 15"/></svg>';

const SVG_SEARCH =
    '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>';

const SVG_SINGLE_CHECK =
    '<svg width="11" height="10" viewBox="0 0 12 11" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="1.5 5.6 4.8 9 10.6 2"/></svg>';

const SVG_DOUBLE_CHECK =
    '<svg width="14" height="10" viewBox="0 0 16 11" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="1 5.6 4.4 9 10.6 2"/><polyline points="5.6 5.6 9 9 15.2 2"/></svg>';

const ATTACH_MENU_ICONS = {
    media: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
    doc: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
    shot: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>',
    chevron: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
    check: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    gear: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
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

function isSafeImageSrc(raw) {
    const src = String(raw || '').trim();
    if (!src) return false;
    return /^(https?:|appimg:|file:|blob:|data:image\/)/i.test(src);
}

function extractCssUrl(raw) {
    const match = String(raw || '').match(/url\(\s*['"]?([^'")]+)['"]?\s*\)/i);
    return match ? match[1].trim() : '';
}

function extractNativeReplyInfo(replyNode) {
    const rawName = cleanSenderText(replyNode.querySelector('.editor-el__reply--name')?.textContent || '');
    const strippedName = rawName.replace(/[:：]\s*$/, '').replace(/^回复\s+/, '').trim();
    const authorLabel = strippedName ? `回复 ${strippedName}` : '回复消息';

    // 1. 提取图片 / 视频 / 缩略图
    let thumbSrc = '';
    const picEl = replyNode.querySelector('.editor-el__reply--pic');
    if (picEl) {
        const candidate =
            picEl.getAttribute?.('src') ||
            picEl.querySelector?.('img')?.getAttribute?.('src') ||
            extractCssUrl(picEl.style?.backgroundImage);
        if (isSafeImageSrc(candidate)) thumbSrc = candidate;
    }
    if (!thumbSrc) {
        const videoEl = replyNode.querySelector('.editor-el__reply--video-thumb');
        if (videoEl) {
            const candidate =
                extractCssUrl(videoEl.style?.getPropertyValue?.('--video-img')) ||
                extractCssUrl(videoEl.style?.backgroundImage);
            if (isSafeImageSrc(candidate)) thumbSrc = candidate;
        }
    }

    // 2. 提取内置 QQ 表情（若有）
    let faceSrc = '';
    const faceImg = replyNode.querySelector('.face-item img, img.face-item');
    if (faceImg) {
        const candidate = faceImg.getAttribute('src') || '';
        if (isSafeImageSrc(candidate)) faceSrc = candidate;
    }

    // 3. 提取正文摘要
    const snippetContainer =
        replyNode.querySelector('.editor-el__reply--text') ||
        replyNode.querySelector('.editor-el__reply--file .file-name') ||
        replyNode.querySelector('.mixed-container') ||
        replyNode.querySelector('.reply-inline') ||
        replyNode;

    const pieces = [];
    const walkSnippet = (node) => {
        if (!node) return;
        if (node.nodeType === 3) {
            const txt = cleanSenderText(node.textContent);
            if (txt) pieces.push(txt);
            return;
        }
        if (!(node instanceof Element)) return;
        if (
            node.classList.contains('editor-el__reply--name') ||
            node.classList.contains('editor-el__reply-delete')
        ) {
            return;
        }
        if (node.classList.contains('face-item') || node.classList.contains('face-item__default')) {
            const alt = cleanSenderText(node.getAttribute('alt') || node.getAttribute('title') || '');
            pieces.push(alt || '表情');
            return;
        }
        for (const child of node.childNodes) {
            walkSnippet(child);
        }
    };
    walkSnippet(snippetContainer);

    let snippetText = cleanSenderText(pieces.join(' '));
    if (!snippetText) {
        if (replyNode.querySelector('.editor-el__reply--pic')) snippetText = '[图片]';
        else if (replyNode.querySelector('.editor-el__reply--video-thumb')) snippetText = '[视频]';
        else if (replyNode.querySelector('.editor-el__reply--file')) snippetText = '[文件]';
        else if (faceSrc) snippetText = '表情';
        else snippetText = '引用消息';
    }

    return { authorLabel, snippetText, thumbSrc, faceSrc };
}

function isReplyEditorEmpty(editorEl, replyNode) {
    if (!editorEl) return false;
    for (const child of editorEl.children) {
        if (child === replyNode || replyNode?.contains(child)) continue;
        if (replyNode && child.contains(replyNode)) {
            const walker = document.createTreeWalker(child, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
            let node = walker.nextNode();
            while (node) {
                if (!replyNode.contains(node)) {
                    if (node.nodeType === 3 && cleanSenderText(node.textContent) !== '') return false;
                    if (
                        node instanceof Element &&
                        node.matches(
                            'img:not(.ProseMirror-separator), .editor-el__pic, .editor-el__qqface, .editor-el__at, .editor-el__media, .editor-el__combine',
                        )
                    ) {
                        return false;
                    }
                }
                node = walker.nextNode();
            }
            continue;
        }
        if (child.querySelector?.('img:not(.ProseMirror-separator), .editor-el__pic, .editor-el__qqface, .editor-el__at, .editor-el__media, .editor-el__combine')) {
            return false;
        }
        if (cleanSenderText(child.textContent) !== '') {
            return false;
        }
    }
    return true;
}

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

/**
 * 判断 DOM 节点是否属于本插件自产元素（.qq-tg-*），用于过滤自触发变更，防止观察器死循环。
 * @param {Node | null | undefined} node
 * @returns {boolean}
 */
function isPluginOwnedNode(node) {
    if (!node) return false;
    if (!(node instanceof Element)) {
        return Boolean(node.parentElement?.closest?.('[class*="qq-tg-"]'));
    }
    const cls = node.getAttribute('class') || '';
    if (cls.includes('qq-tg-')) return true;
    return Boolean(node.closest?.('[class*="qq-tg-"]'));
}

/**
 * 判断 MutationObserver 批次是否全部由本插件自身的节点/属性变更产生。
 * @param {MutationRecord[]} mutations
 * @returns {boolean}
 */
function isPluginOnlyMutation(mutations) {
    if (!Array.isArray(mutations) || mutations.length === 0) return true;
    for (const record of mutations) {
        if (record.type === 'attributes') {
            const attr = record.attributeName || '';
            if (attr.startsWith('data-qq-tg-')) continue;
            if (isPluginOwnedNode(record.target)) continue;
            return false;
        }
        if (record.type === 'characterData') {
            if (isPluginOwnedNode(record.target)) continue;
            return false;
        }
        if (record.type === 'childList') {
            if (isPluginOwnedNode(record.target)) continue;
            const totalTouched = record.addedNodes.length + record.removedNodes.length;
            if (totalTouched === 0) continue;
            let allPlugin = true;
            for (const n of record.addedNodes) {
                if (!isPluginOwnedNode(n)) {
                    allPlugin = false;
                    break;
                }
            }
            if (allPlugin) {
                for (const n of record.removedNodes) {
                    if (!isPluginOwnedNode(n)) {
                        allPlugin = false;
                        break;
                    }
                }
            }
            if (allPlugin) continue;
            return false;
        }
        return false;
    }
    return true;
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

function openNativeOnlineStatus() {
    const statusIcon = document.querySelector('.topbar .avatar__status, .topbar .user-avatar .avatar__status');
    if (statusIcon instanceof HTMLElement) {
        statusIcon.click();
        return true;
    }
    return openNativeProfileCard();
}

function findComposerBarIcon(ariaKeyword) {
    const inputArea = document.querySelector('.chat-input-area');
    if (!inputArea) return null;
    return (
        inputArea.querySelector(`.chat-func-bar .bar-icon[aria-label*="${ariaKeyword}"]`) ||
        inputArea.querySelector(`.chat-func-bar .bar-icon:has([aria-label*="${ariaKeyword}"])`) ||
        null
    );
}

function clickComposerBarIcon(ariaKeyword) {
    const icon = findComposerBarIcon(ariaKeyword);
    if (!icon) return false;
    const target =
        icon.querySelector(`.icon-item[aria-label*="${ariaKeyword}"]`) ||
        icon.querySelector('.icon-item[role="button"]') ||
        icon.querySelector('button, [role="button"], i, svg') ||
        icon;
    if (target instanceof HTMLElement) {
        target.click();
        return true;
    }
    return false;
}

function getNativeScreenshotMenuItems() {
    const shotIcon = findComposerBarIcon('截图');
    if (!shotIcon) return [];
    const items = Array.from(shotIcon.querySelectorAll('.bar-more-menu .q-context-menu-item'));
    return items
        .filter((el) => el instanceof HTMLElement)
        .map((el) => {
            const labelEl =
                el.querySelector('.sub-menu-label') ||
                el.querySelector('.q-context-menu-item__text > span:first-child');
            const descEl = el.querySelector('.sub-menu-desc');
            const checkboxWrap = el.querySelector('.q-checkbox');
            const checkboxInput = el.querySelector('input[type="checkbox"]');
            const sideActionEl = el.querySelector('.sub-menu-side');
            const label =
                cleanSenderText(labelEl?.textContent || '') ||
                cleanSenderText(el.getAttribute('aria-label') || '') ||
                cleanSenderText(el.textContent || '');
            const desc = cleanSenderText(descEl?.textContent || '');
            const isCheckbox = Boolean(checkboxWrap || checkboxInput);
            const checked = Boolean(
                (checkboxInput instanceof HTMLInputElement && checkboxInput.checked) ||
                checkboxWrap?.classList.contains('is-checked'),
            );
            const sideTip =
                sideActionEl?.getAttribute('data-side-tips') ||
                sideActionEl?.getAttribute('aria-label') ||
                '设置';
            return {
                el,
                label,
                desc,
                isCheckbox,
                checked,
                sideActionEl: sideActionEl instanceof HTMLElement ? sideActionEl : null,
                sideTip,
            };
        })
        .filter((item) => item.label);
}

function isCurrentNightMode(cfg) {
    if (cfg.themePreset === 'night' || cfg.themePreset === 'tinted') return true;
    if (cfg.themePreset === 'day') return false;
    return (
        document.documentElement?.getAttribute('data-ct-theme') === 'dark' ||
        document.body?.getAttribute('q-theme') === 'dark'
    );
}

/**
 * 增量写入或清理元素的 data-* 属性，未变化时不触发 DOM 写操作。
 * @param {HTMLElement | null} el
 * @param {string} key
 * @param {string | null | undefined} nextVal
 */
function setDatasetIfChanged(el, key, nextVal) {
    if (!el) return;
    const prev = el.dataset[key];
    if (nextVal === undefined || nextVal === null || nextVal === '') {
        if (prev !== undefined) {
            delete el.dataset[key];
        }
    } else if (prev !== nextVal) {
        el.dataset[key] = nextVal;
    }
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

    // 2. 侧滑主菜单抽屉状态与增量缓存
    let drawerBackdrop = null;
    let drawerEl = null;
    let drawerListEl = null;
    let drawerSwitchEl = null;
    let drawerAvatarEl = null;
    let drawerNameEl = null;
    let drawerSubEl = null;
    let drawerFoldersBtn = null;
    /** @type {Map<string, { btn: HTMLElement, kw: string, isFolders: boolean }>} */
    let drawerItemMap = new Map();
    let cachedDrawerLayoutSig = '';
    let drawerOpen = false;
    let hamburgerBtn = null;

    let cachedDrawerNight = null;
    let cachedDrawerAvatarMode = null;
    let cachedDrawerAvatarSrc = null;
    let cachedDrawerName = null;
    let cachedDrawerSub = null;

    // 3. 顶栏双行 + 历史搜索 + 右栏一键切换 + 左侧会话列表两截收起状态
    let searchMsgBtn = null;
    let panelToggleBtn = null;
    let listCollapseBtn = null;
    let cachedPanelToggleActive = null;
    let cachedListCollapseMode = null;
    let compactSearchClickAttached = false;
    let currentWindowKind = 'other';

    // 4. 输入栏左侧回形针代理、附件浮层菜单（含原生截图二级菜单）与顶置回复预览栏
    let attachBtn = null;
    let attachMenu = null;
    let attachSubmenu = null;
    let attachShotRow = null;
    let attachHostEl = null;
    let attachMenuOpen = false;
    let attachSubmenuOpen = false;
    let attachSubmenuCloseTimer = 0;
    let outsideClickAttached = false;

    let replyBarEl = null;
    let replyAuthorEl = null;
    let replyTextWrapEl = null;
    let replyThumbEl = null;
    let replyHostArea = null;
    let replyEditorEl = null;
    let lastReplySig = '';

    // 5. 局部观测器、rAF 与快捷键 / 定时器资源句柄
    let shellRafToken = 0;
    let groupingRafToken = 0;
    let replyRafToken = 0;
    let keydownAttached = false;
    let visibilityAttached = false;
    let supportsShellEnhance = false;
    let supportsInlineMeta = false;
    let silentMenuTimer = 0;
    let silentPollRaf = 0;
    let sigApplyRaf = 0;

    let shellStopCleanups = [];
    let groupingStopCleanups = [];
    let shellMountedSig = '';
    let groupingMounted = false;
    let headerElObserved = null;
    let headerLocalObserver = null;
    let vlistLocalObserver = null;
    let vlistHostObserved = null;
    let replyNodeInnerObserver = null;
    let replyNodeObserved = null;

    // 缓存每条消息容器的上次分组结果，避免反复写相同 dataset
    let rowStateCache = new WeakMap();

    const resetDrawerCaches = () => {
        cachedDrawerNight = null;
        cachedDrawerAvatarMode = null;
        cachedDrawerAvatarSrc = null;
        cachedDrawerName = null;
        cachedDrawerSub = null;
        cachedDrawerLayoutSig = '';
    };

    const clearPendingTransientActions = () => {
        if (silentMenuTimer) {
            clearTimeout(silentMenuTimer);
            silentMenuTimer = 0;
        }
        if (silentPollRaf) {
            cancelAnimationFrame(silentPollRaf);
            silentPollRaf = 0;
        }
        if (sigApplyRaf) {
            cancelAnimationFrame(sigApplyRaf);
            sigApplyRaf = 0;
        }
        document.body?.classList.remove('qq-tg-silent-more-menu');
    };

    const triggerNativeMoreMenuItem = (matcher) => {
        const body = document.body;
        if (!body || disposed) return false;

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
            silentMenuTimer = 0;
            body.classList.remove('qq-tg-silent-more-menu');
        };

        if (silentMenuTimer) {
            clearTimeout(silentMenuTimer);
            silentMenuTimer = 0;
        }
        if (silentPollRaf) {
            cancelAnimationFrame(silentPollRaf);
            silentPollRaf = 0;
        }

        body.classList.add('qq-tg-silent-more-menu');

        const immediate = findTarget();
        if (immediate) {
            immediate.click();
            silentMenuTimer = setTimeout(cleanupSilent, 120);
            return true;
        }

        const opened = clickNativeNav('更多');
        if (!opened) {
            cleanupSilent();
            return false;
        }

        let attempts = 0;
        const poll = () => {
            silentPollRaf = 0;
            if (disposed) {
                cleanupSilent();
                return;
            }
            const target = findTarget();
            if (target) {
                target.click();
                silentMenuTimer = setTimeout(cleanupSilent, 120);
                return;
            }
            attempts += 1;
            if (attempts < 18) {
                silentPollRaf = requestAnimationFrame(poll);
            } else {
                cleanupSilent();
            }
        };
        silentPollRaf = requestAnimationFrame(poll);
        return true;
    };

    const commitNativeSignature = (nextValue) => {
        if (disposed) return;
        const sigSpan = document.querySelector('.topbar .profile_signature');
        if (sigSpan instanceof HTMLElement) {
            sigSpan.click();
        }
        if (sigApplyRaf) {
            cancelAnimationFrame(sigApplyRaf);
            sigApplyRaf = 0;
        }
        const applyValue = (tries = 0) => {
            sigApplyRaf = 0;
            if (disposed) return;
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
                sigApplyRaf = requestAnimationFrame(() => applyValue(tries + 1));
            }
        };
        sigApplyRaf = requestAnimationFrame(() => applyValue(0));
    };

    const closeDrawer = () => {
        drawerOpen = false;
        drawerBackdrop?.classList.remove('is-open');
        drawerEl?.classList.remove('is-open');
    };

    /**
     * 严格增量刷新抽屉元数据：
     * 仅在抽屉实际打开（drawerOpen === true）时执行，任何值先判等后写入，杜绝空转。
     */
    const syncDrawerMeta = () => {
        if (!drawerEl || !drawerOpen || disposed) return;

        const nightOn = isCurrentNightMode(currentCfg);
        if (drawerSwitchEl && cachedDrawerNight !== nightOn) {
            cachedDrawerNight = nightOn;
            drawerSwitchEl.classList.toggle('is-on', nightOn);
        }

        if (drawerAvatarEl) {
            const avatarImg = document.querySelector(
                '.topbar .user-avatar img, .sidebar__avatar img, .online-avatar img, .sidebar .avatar img',
            );
            const imgSrc = avatarImg?.getAttribute('src') || '';
            if (imgSrc) {
                if (cachedDrawerAvatarMode !== 'img' || cachedDrawerAvatarSrc !== imgSrc) {
                    cachedDrawerAvatarMode = 'img';
                    cachedDrawerAvatarSrc = imgSrc;
                    drawerAvatarEl.dataset.src = imgSrc;
                    if (drawerAvatarEl.style.backgroundImage) {
                        drawerAvatarEl.style.backgroundImage = '';
                    }
                    drawerAvatarEl.replaceChildren();
                    const img = document.createElement('img');
                    img.src = imgSrc;
                    img.alt = 'avatar';
                    drawerAvatarEl.append(img);
                }
            } else {
                const avatarBgEl = document.querySelector(
                    '.topbar .user-avatar, .topbar .user-profile-card__avatar .avatar, .sidebar__avatar .avatar',
                );
                const bgImage = avatarBgEl ? getComputedStyle(avatarBgEl).backgroundImage : '';
                if (bgImage && bgImage !== 'none') {
                    if (cachedDrawerAvatarMode !== 'bg' || cachedDrawerAvatarSrc !== bgImage) {
                        cachedDrawerAvatarMode = 'bg';
                        cachedDrawerAvatarSrc = bgImage;
                        drawerAvatarEl.dataset.src = bgImage;
                        drawerAvatarEl.replaceChildren();
                        drawerAvatarEl.style.backgroundImage = bgImage;
                        drawerAvatarEl.style.backgroundSize = 'cover';
                        drawerAvatarEl.style.backgroundPosition = 'center';
                    }
                } else if (cachedDrawerAvatarMode !== 'fallback') {
                    cachedDrawerAvatarMode = 'fallback';
                    cachedDrawerAvatarSrc = '';
                    if (drawerAvatarEl.dataset.src !== undefined) {
                        delete drawerAvatarEl.dataset.src;
                    }
                    if (drawerAvatarEl.style.backgroundImage) {
                        drawerAvatarEl.style.backgroundImage = '';
                    }
                    if (drawerAvatarEl.textContent !== 'Q') {
                        drawerAvatarEl.textContent = 'Q';
                    }
                }
            }
        }

        if (drawerNameEl) {
            const nick =
                document.querySelector('.topbar .profile-nickname__text')?.textContent?.trim() ||
                document.querySelector('.topbar .user-profile-card__nick')?.textContent?.trim() ||
                'QQ Desktop';
            if (cachedDrawerName !== nick) {
                cachedDrawerName = nick;
                if (drawerNameEl.textContent !== nick) {
                    drawerNameEl.textContent = nick;
                }
            }
        }

        if (drawerSubEl) {
            const sig = document.querySelector('.topbar .profile_signature')?.textContent?.trim();
            const nextSub = sig || '在线 · Telegram 风格模式';
            if (cachedDrawerSub !== nextSub) {
                cachedDrawerSub = nextSub;
                if (drawerSubEl.textContent !== nextSub) {
                    drawerSubEl.textContent = nextSub;
                }
            }
        }

        // 按配置重排抽屉条目顺序，并同步用户隐藏项、侧栏动态去重与分组插件可见性
        if (drawerListEl && drawerItemMap.size > 0) {
            const order = Array.isArray(currentCfg.drawerOrder) && currentCfg.drawerOrder.length
                ? currentCfg.drawerOrder
                : DEFAULT_DRAWER_ORDER;
            const hiddenSet = new Set(Array.isArray(currentCfg.drawerHidden) ? currentCfg.drawerHidden : []);
            const hasFoldersPlugin = document.documentElement?.dataset?.cloverFoldersActive === '1';

            const orderSig = order.join(',');
            if (cachedDrawerLayoutSig !== orderSig) {
                cachedDrawerLayoutSig = orderSig;
                for (const id of order) {
                    const entry = drawerItemMap.get(id);
                    if (entry) drawerListEl.append(entry.btn);
                }
            }

            for (const [id, entry] of drawerItemMap.entries()) {
                let hide = hiddenSet.has(id);
                if (!hide && entry.kw) {
                    hide = isNativeSidebarItemVisible(entry.kw);
                }
                if (!hide && entry.isFolders) {
                    hide = !hasFoldersPlugin;
                }
                const nextDisplay = hide ? 'none' : '';
                if (entry.btn.style.display !== nextDisplay) {
                    entry.btn.style.display = nextDisplay;
                }
            }
        }
    };

    const onFoldersProtocolEvent = () => {
        if (drawerOpen && drawerEl) {
            syncDrawerMeta();
        }
    };
    let foldersEventsAttached = false;

    const openDrawer = () => {
        drawerOpen = true;
        syncDrawerMeta();
        drawerBackdrop?.classList.add('is-open');
        drawerEl?.classList.add('is-open');
    };

    const mountDrawerDom = () => {
        if (drawerEl) return;

        resetDrawerCaches();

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
                if (!disposed) openNativeProfileCard();
            }, 0);
        });

        drawerAvatarEl = document.createElement('div');
        drawerAvatarEl.className = 'qq-tg-drawer__avatar';
        drawerAvatarEl.textContent = 'Q';

        drawerNameEl = document.createElement('div');
        drawerNameEl.className = 'qq-tg-drawer__name';
        drawerNameEl.textContent = 'QQ Desktop';

        const statusBtn = document.createElement('button');
        statusBtn.type = 'button';
        statusBtn.className = 'qq-tg-drawer__status-btn';
        statusBtn.title = '切换 QQ 在线状态';
        statusBtn.textContent = '在线状态';
        statusBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            closeDrawer();
            setTimeout(() => {
                if (!disposed) openNativeOnlineStatus();
            }, 0);
        });

        const nameRow = document.createElement('div');
        nameRow.className = 'qq-tg-drawer__name-row';
        nameRow.append(drawerNameEl, statusBtn);

        profileBtn.append(drawerAvatarEl, nameRow);

        drawerSubEl = document.createElement('button');
        drawerSubEl.type = 'button';
        drawerSubEl.className = 'qq-tg-drawer__sub';
        drawerSubEl.title = '点击编辑个性签名';
        drawerSubEl.textContent = '在线 · Telegram 风格模式';

        drawerSubEl.addEventListener('click', () => {
            if (header.querySelector('.qq-tg-drawer__sig-input')) return;
            const currentSig =
                document.querySelector('.topbar .profile_signature')?.textContent?.trim() || '';
            const input = document.createElement('input');
            input.type = 'text';
            input.className = 'qq-tg-drawer__sig-input';
            input.value = currentSig;
            input.placeholder = '输入个性签名，回车保存';
            drawerSubEl.style.display = 'none';
            header.append(input);
            input.focus();
            input.select();

            let finished = false;
            const finish = (save) => {
                if (finished) return;
                finished = true;
                const nextVal = input.value.trim();
                input.remove();
                if (drawerSubEl) drawerSubEl.style.display = '';
                if (save && nextVal !== currentSig) {
                    const nextDisplayText = nextVal || '编辑个性签名';
                    cachedDrawerSub = nextDisplayText;
                    if (drawerSubEl && drawerSubEl.textContent !== nextDisplayText) {
                        drawerSubEl.textContent = nextDisplayText;
                    }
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

        header.append(profileBtn, drawerSubEl);

        const list = document.createElement('div');
        list.className = 'qq-tg-drawer__list';
        drawerListEl = list;
        drawerItemMap = new Map();
        drawerFoldersBtn = null;

        const addItem = (
            id,
            iconSvg,
            label,
            onClick,
            { extraRight = null, nativeKeyword = '', isFolders = false, extraAttrs = null } = {},
        ) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'qq-tg-drawer__item';
            btn.dataset.drawerId = id;
            if (nativeKeyword) {
                btn.setAttribute('data-native-keyword', nativeKeyword);
            }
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
            drawerItemMap.set(id, { btn, kw: nativeKeyword, isFolders });
            list.append(btn);
            return btn;
        };

        addItem('chat', DRAWER_ICONS.chat, '所有消息', () => {
            closeDrawer();
            clickNativeNav('消息');
        }, { nativeKeyword: '消息' });
        addItem('contacts', DRAWER_ICONS.contacts, '联系人', () => {
            closeDrawer();
            clickNativeNav('联系人');
        }, { nativeKeyword: '联系人' });
        addItem('guild', DRAWER_ICONS.guild, '腾讯频道', () => {
            closeDrawer();
            clickNativeNav('频道');
        }, { nativeKeyword: '频道' });
        addItem('qzone', DRAWER_ICONS.qzone, 'QQ 空间', () => {
            closeDrawer();
            clickNativeNav('空间');
        }, { nativeKeyword: '空间' });
        drawerFoldersBtn = addItem('folders', DRAWER_ICONS.folders, '管理聊天分组', () => {
            closeDrawer();
            window.dispatchEvent(new CustomEvent('clover:folders:open-manager'));
        }, { isFolders: true, extraAttrs: { 'data-clover-folders-entry': '1' } });
        drawerFoldersBtn.style.display = 'none';
        addItem('saved', DRAWER_ICONS.saved, '收藏', () => {
            closeDrawer();
            setTimeout(() => {
                if (!disposed) triggerNativeMoreMenuItem({ selector: '.item-collection' });
            }, 0);
        });
        addItem('files', DRAWER_ICONS.files, '文件', () => {
            closeDrawer();
            setTimeout(() => {
                if (!disposed) triggerNativeMoreMenuItem({ selector: '.item-folder' });
            }, 0);
        });
        addItem('history', DRAWER_ICONS.history, '聊天记录管理', () => {
            closeDrawer();
            setTimeout(() => {
                if (!disposed) triggerNativeMoreMenuItem({ text: '聊天记录管理' });
            }, 0);
        });
        addItem('settings', DRAWER_ICONS.settings, '设置', () => {
            closeDrawer();
            setTimeout(() => {
                if (!disposed) triggerNativeMoreMenuItem({ text: '设置' });
            }, 0);
        });
        addItem('lock', DRAWER_ICONS.lock, '锁定', () => {
            closeDrawer();
            setTimeout(() => {
                if (!disposed) triggerNativeMoreMenuItem({ text: '锁定' });
            }, 0);
        });

        drawerSwitchEl = document.createElement('span');
        drawerSwitchEl.className = 'qq-tg-drawer__switch';
        addItem(
            'night',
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
    };

    const unmountDrawerDom = () => {
        closeDrawer();
        clearPendingTransientActions();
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
        drawerListEl = null;
        drawerSwitchEl = null;
        drawerAvatarEl = null;
        drawerNameEl = null;
        drawerSubEl = null;
        drawerFoldersBtn = null;
        drawerItemMap = new Map();
        resetDrawerCaches();
    };

    const ensureHamburger = (targetSidebarNav = null) => {
        if (!currentCfg.enabled || !currentCfg.tgSideDrawer) {
            unmountDrawerDom();
            return;
        }
        const sidebarNav = targetSidebarNav || document.querySelector('.sidebar-nav');
        if (!sidebarNav) return;

        mountDrawerDom();
        if (!hamburgerBtn || !hamburgerBtn.isConnected || hamburgerBtn.parentElement !== sidebarNav) {
            if (!hamburgerBtn) {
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
            }
            sidebarNav.prepend(hamburgerBtn);
        }
        // 抽屉关闭时绝不在后台执行 syncDrawerMeta()，避免 getComputedStyle / getBoundingClientRect 空转
        if (drawerOpen) {
            syncDrawerMeta();
        }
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
        listCollapseBtn?.remove();
        listCollapseBtn = null;
        cachedPanelToggleActive = null;
        cachedListCollapseMode = null;
    };

    const resolveChatListMode = (cfg) => {
        const mode = cfg?.chatListMode;
        return mode === 'compact' || mode === 'hidden' ? mode : 'expanded';
    };

    const cycleChatListMode = () => {
        const cur = resolveChatListMode(configStore.get());
        const next = cur === 'expanded' ? 'compact' : cur === 'compact' ? 'hidden' : 'expanded';
        void configStore.patch({ chatListMode: next });
    };

    const syncChatListModeAttr = () => {
        if (!currentCfg.enabled || currentWindowKind !== 'main') {
            delete document.documentElement.dataset.qqTgListMode;
            return;
        }
        const mode = resolveChatListMode(currentCfg);
        if (mode === 'expanded') {
            delete document.documentElement.dataset.qqTgListMode;
        } else if (document.documentElement.dataset.qqTgListMode !== mode) {
            document.documentElement.dataset.qqTgListMode = mode;
        }
    };

    const onCompactSearchClick = (event) => {
        if (!currentCfg.enabled || resolveChatListMode(currentCfg) !== 'compact') return;
        const target = event.target instanceof Element ? event.target : null;
        if (!target || !target.closest('.contact-top-bar .main-search')) return;
        void configStore.patch({ chatListMode: 'expanded' }).then(() => {
            setTimeout(() => {
                const input = document.querySelector('.contact-top-bar input');
                if (input instanceof HTMLInputElement) {
                    input.focus();
                    input.select();
                }
            }, 60);
        });
    };

    const syncHeaderEnhancements = (targetHeader = null) => {
        syncChatListModeAttr();
        if (!currentCfg.enabled || !currentCfg.tgHeaderEnhance) {
            cleanupHeaderEnhancements();
            return;
        }

        const header = targetHeader || document.querySelector('.chat-header');
        if (!header) return;

        // 0. 左侧会话列表两截收起按钮（仅在存在 .two-col-layout__aside 的主窗口挂载）
        const hasAside = Boolean(document.querySelector('.two-col-layout__aside'));
        const titleWrap = header.querySelector('.panel-header__title');
        if (hasAside && titleWrap) {
            if (!listCollapseBtn || !listCollapseBtn.isConnected) {
                if (!listCollapseBtn) {
                    listCollapseBtn = document.createElement('button');
                    listCollapseBtn.type = 'button';
                    listCollapseBtn.className = 'qq-tg-list-collapse-btn';
                    listCollapseBtn.addEventListener('click', () => {
                        cycleChatListMode();
                    });
                }
                titleWrap.prepend(listCollapseBtn);
                cachedListCollapseMode = null;
            }
            const mode = resolveChatListMode(currentCfg);
            if (cachedListCollapseMode !== mode) {
                cachedListCollapseMode = mode;
                listCollapseBtn.innerHTML =
                    mode === 'compact'
                        ? SVG_LIST_COMPACT
                        : mode === 'hidden'
                          ? SVG_LIST_HIDDEN
                          : SVG_LIST_EXPANDED;
                const nextTip =
                    mode === 'expanded'
                        ? '一截收起：切换为迷你头像栏 (Ctrl+\\)'
                        : mode === 'compact'
                          ? '二截收起：彻底隐藏会话列表 (Ctrl+\\)'
                          : '展开会话列表 (Ctrl+\\)';
                listCollapseBtn.title = nextTip;
                listCollapseBtn.setAttribute('aria-label', nextTip);
                listCollapseBtn.classList.toggle('is-active', mode !== 'expanded');
            }
        } else if (listCollapseBtn) {
            listCollapseBtn.remove();
            listCollapseBtn = null;
            cachedListCollapseMode = null;
        }

        // 1. 双行标题：匹配 "群名 (99)" 或 "群名（99）"
        const contactNameEl = header.querySelector('.chat-header__contact-name');
        if (contactNameEl && contactNameEl.parentElement) {
            const rawText = (contactNameEl.textContent || '').replace(/\s+/g, ' ').trim();
            const match = rawText.match(/^(.*?)\s*[（(](\d+)[）)]\s*$/);
            let metaEl = contactNameEl.parentElement.querySelector('.qq-tg-header-meta');

            if (match) {
                const titleText = match[1].trim() || rawText;
                const countText = `${match[2]} 位成员`;
                if (contactNameEl.dataset.qqTgSplit !== '1') {
                    contactNameEl.dataset.qqTgSplit = '1';
                }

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
            if (!searchMsgBtn) {
                searchMsgBtn = document.createElement('button');
                searchMsgBtn.type = 'button';
                searchMsgBtn.className = 'qq-tg-search-msg-btn';
                searchMsgBtn.title = '搜索聊天记录';
                searchMsgBtn.setAttribute('aria-label', '搜索聊天记录');
                searchMsgBtn.innerHTML = SVG_SEARCH;
                searchMsgBtn.addEventListener('click', () => {
                    clickComposerBarIcon('聊天记录');
                });
            }
            actionBar.prepend(searchMsgBtn);
        }

        // 3. 右侧群面板一键切换按钮（仅在当前 .aio 确实存在已挂载群信息容器 .group-box__wrapper 时显示，私聊空壳不误显示）
        const aioScope = header.closest('.aio, .chat-container, .two-col-layout__main') || document;
        const groupBox = aioScope.querySelector('.group-panel .group-box__container');
        const hasGroupPanel = Boolean(
            groupBox &&
            (groupBox.childElementCount > 0 || groupBox.querySelector('.group-box__wrapper, .group-box')),
        );
        if (hasGroupPanel) {
            if (!panelToggleBtn || !panelToggleBtn.isConnected) {
                if (!panelToggleBtn) {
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
                }
                const moreIcon =
                    actionBar.querySelector('.bar-icon[aria-label*="更多"]') ||
                    actionBar.querySelector('.bar-icon:has([aria-label*="更多"])') ||
                    actionBar.lastElementChild;
                if (moreIcon && moreIcon !== searchMsgBtn) {
                    actionBar.insertBefore(panelToggleBtn, moreIcon);
                } else {
                    actionBar.append(panelToggleBtn);
                }
                cachedPanelToggleActive = null;
            }
            const isPanelVisible = currentCfg.hideGroupSidePanel === false;
            if (cachedPanelToggleActive !== isPanelVisible) {
                cachedPanelToggleActive = isPanelVisible;
                panelToggleBtn.classList.toggle('is-active', isPanelVisible);
            }
        } else {
            if (panelToggleBtn) {
                panelToggleBtn.remove();
                panelToggleBtn = null;
            }
            cachedPanelToggleActive = null;
        }
    };

    const cancelAttachSubmenuClose = () => {
        if (attachSubmenuCloseTimer) {
            clearTimeout(attachSubmenuCloseTimer);
            attachSubmenuCloseTimer = 0;
        }
    };

    const closeAttachSubmenu = () => {
        cancelAttachSubmenuClose();
        attachSubmenuOpen = false;
        attachSubmenu?.classList.remove('is-open');
        attachShotRow?.classList.remove('is-submenu-open');
    };

    const scheduleCloseAttachSubmenu = () => {
        cancelAttachSubmenuClose();
        attachSubmenuCloseTimer = setTimeout(() => {
            attachSubmenuCloseTimer = 0;
            closeAttachSubmenu();
        }, 160);
    };

    const closeAttachMenu = () => {
        closeAttachSubmenu();
        attachMenuOpen = false;
        attachMenu?.classList.remove('is-open');
        attachBtn?.classList.remove('is-open');
    };

    const onDocumentMouseDown = (event) => {
        if (!attachMenuOpen) return;
        const target = event.target;
        if (target instanceof Node) {
            if (
                attachMenu?.contains(target) ||
                attachSubmenu?.contains(target) ||
                attachBtn?.contains(target)
            ) {
                return;
            }
        }
        closeAttachMenu();
    };

    const renderScreenshotSubmenuItems = () => {
        if (!attachSubmenu) return false;
        const nativeItems = getNativeScreenshotMenuItems();
        if (!nativeItems.length) return false;

        const frag = document.createDocumentFragment();
        let insertedDivider = false;

        for (const item of nativeItems) {
            if (item.isCheckbox && !insertedDivider && frag.childNodes.length > 0) {
                const divider = document.createElement('div');
                divider.className = 'qq-tg-attach-submenu__divider';
                frag.append(divider);
                insertedDivider = true;
            }

            const row = document.createElement('div');
            row.className = 'qq-tg-attach-submenu__row';

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'qq-tg-attach-submenu__item';
            btn.setAttribute('role', item.isCheckbox ? 'menuitemcheckbox' : 'menuitem');
            if (item.isCheckbox) {
                btn.setAttribute('aria-checked', item.checked ? 'true' : 'false');
                const checkBox = document.createElement('span');
                checkBox.className = item.checked
                    ? 'qq-tg-attach-submenu__check is-checked'
                    : 'qq-tg-attach-submenu__check';
                checkBox.innerHTML = item.checked ? ATTACH_MENU_ICONS.check : '';
                btn.append(checkBox);
            }

            const labelSpan = document.createElement('span');
            labelSpan.className = 'qq-tg-attach-submenu__label';
            labelSpan.textContent = item.label;
            btn.append(labelSpan);

            if (item.desc) {
                const descSpan = document.createElement('span');
                descSpan.className = 'qq-tg-attach-submenu__desc';
                descSpan.textContent = item.desc;
                btn.append(descSpan);
            }

            btn.addEventListener('click', (event) => {
                event.stopPropagation();
                if (item.isCheckbox) {
                    item.el.click();
                    requestAnimationFrame(() => {
                        if (!disposed && attachSubmenuOpen) {
                            renderScreenshotSubmenuItems();
                        }
                    });
                } else {
                    closeAttachMenu();
                    item.el.click();
                }
            });

            row.append(btn);

            if (item.sideActionEl) {
                const sideBtn = document.createElement('button');
                sideBtn.type = 'button';
                sideBtn.className = 'qq-tg-attach-submenu__side-btn';
                sideBtn.title = item.sideTip;
                sideBtn.setAttribute('aria-label', item.sideTip);
                sideBtn.innerHTML = ATTACH_MENU_ICONS.gear;
                sideBtn.addEventListener('click', (event) => {
                    event.stopPropagation();
                    closeAttachMenu();
                    item.sideActionEl.click();
                });
                row.append(sideBtn);
            }

            frag.append(row);
        }

        attachSubmenu.replaceChildren(frag);
        return true;
    };

    const ensureAttachSubmenuDom = () => {
        if (attachSubmenu && attachSubmenu.isConnected) return;
        attachSubmenu = document.createElement('div');
        attachSubmenu.className = 'qq-tg-attach-submenu';
        attachSubmenu.setAttribute('role', 'menu');
        attachSubmenu.setAttribute('aria-label', '截图与录屏选项');
        attachSubmenu.addEventListener('mouseenter', cancelAttachSubmenuClose);
        attachSubmenu.addEventListener('mouseleave', scheduleCloseAttachSubmenu);
        document.body.append(attachSubmenu);
    };

    const openAttachSubmenu = () => {
        if (!attachMenu || !attachShotRow) return;
        cancelAttachSubmenuClose();
        ensureAttachSubmenuDom();
        if (!renderScreenshotSubmenuItems() || !attachSubmenu) {
            closeAttachSubmenu();
            return;
        }

        attachSubmenu.classList.add('is-open');
        attachShotRow.classList.add('is-submenu-open');
        attachSubmenuOpen = true;

        const menuRect = attachMenu.getBoundingClientRect();
        const subRect = attachSubmenu.getBoundingClientRect();
        const gap = 4;
        let left = Math.round(menuRect.right + gap);
        if (left + subRect.width > window.innerWidth - 8) {
            left = Math.max(8, Math.round(menuRect.left - subRect.width - gap));
        }
        const preferredBottom = Math.round(window.innerHeight - menuRect.bottom);
        const maxBottom = Math.max(8, window.innerHeight - subRect.height - 8);
        const bottom = Math.min(Math.max(8, preferredBottom), maxBottom);

        attachSubmenu.style.left = `${left}px`;
        attachSubmenu.style.bottom = `${bottom}px`;
    };

    const ensureAttachMenuDom = () => {
        if (attachMenu && attachMenu.isConnected) return;
        attachMenu = document.createElement('div');
        attachMenu.className = 'qq-tg-attach-menu';
        attachMenu.setAttribute('role', 'menu');
        attachMenu.setAttribute('aria-label', '发送附件菜单');
        attachShotRow = null;

        const items = [
            { icon: ATTACH_MENU_ICONS.media, label: '图片或视频', keyword: '图片' },
            { icon: ATTACH_MENU_ICONS.doc, label: '文档', keyword: '文件' },
            { icon: ATTACH_MENU_ICONS.shot, label: '截图', keyword: '截图', hasSubmenu: true },
        ];

        for (const item of items) {
            if (item.hasSubmenu) {
                const row = document.createElement('div');
                row.className = 'qq-tg-attach-menu__row qq-tg-attach-menu__row--submenu';

                const mainBtn = document.createElement('button');
                mainBtn.type = 'button';
                mainBtn.className = 'qq-tg-attach-menu__item qq-tg-attach-menu__item--split-main';
                mainBtn.setAttribute('role', 'menuitem');

                const iconSpan = document.createElement('span');
                iconSpan.className = 'qq-tg-attach-menu__icon';
                iconSpan.innerHTML = item.icon;

                const textSpan = document.createElement('span');
                textSpan.textContent = item.label;

                mainBtn.append(iconSpan, textSpan);
                mainBtn.addEventListener('click', () => {
                    closeAttachMenu();
                    clickComposerBarIcon(item.keyword);
                });

                const arrowBtn = document.createElement('button');
                arrowBtn.type = 'button';
                arrowBtn.className = 'qq-tg-attach-menu__submenu-trigger';
                arrowBtn.title = '展开截图原本菜单';
                arrowBtn.setAttribute('aria-label', '展开截图菜单');
                arrowBtn.setAttribute('aria-haspopup', 'menu');
                arrowBtn.innerHTML = ATTACH_MENU_ICONS.chevron;
                arrowBtn.addEventListener('click', (event) => {
                    event.stopPropagation();
                    if (attachSubmenuOpen) closeAttachSubmenu();
                    else openAttachSubmenu();
                });

                row.addEventListener('mouseenter', () => {
                    cancelAttachSubmenuClose();
                    openAttachSubmenu();
                });
                row.addEventListener('mouseleave', scheduleCloseAttachSubmenu);

                row.append(mainBtn, arrowBtn);
                attachShotRow = row;
                attachMenu.append(row);
                continue;
            }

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
            btn.addEventListener('mouseenter', closeAttachSubmenu);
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
        attachSubmenu?.remove();
        attachSubmenu = null;
        attachShotRow = null;
        attachMenu?.remove();
        attachMenu = null;
        if (outsideClickAttached) {
            document.removeEventListener('mousedown', onDocumentMouseDown, true);
            outsideClickAttached = false;
        }
        if (attachHostEl?.dataset?.qqTgAttachMounted) {
            delete attachHostEl.dataset.qqTgAttachMounted;
        }
        document.querySelectorAll('.chat-input-area[data-qq-tg-attach-mounted]').forEach((el) => {
            delete el.dataset.qqTgAttachMounted;
        });
        attachHostEl = null;
        attachBtn?.remove();
        attachBtn = null;
    };

    const cleanupReplyBar = () => {
        if (replyRafToken) {
            cancelAnimationFrame(replyRafToken);
            replyRafToken = 0;
        }
        replyNodeInnerObserver?.disconnect();
        replyNodeInnerObserver = null;
        replyNodeObserved = null;
        if (replyHostArea?.dataset?.qqTgReplyMounted) {
            delete replyHostArea.dataset.qqTgReplyMounted;
        }
        document.querySelectorAll('.chat-input-area[data-qq-tg-reply-mounted]').forEach((el) => {
            delete el.dataset.qqTgReplyMounted;
        });
        if (replyEditorEl?.dataset?.qqTgReplyEmpty) {
            delete replyEditorEl.dataset.qqTgReplyEmpty;
        }
        document.querySelectorAll('.ExEditor-qq-msg-editor[data-qq-tg-reply-empty]').forEach((el) => {
            delete el.dataset.qqTgReplyEmpty;
        });
        replyBarEl?.remove();
        replyBarEl = null;
        replyAuthorEl = null;
        replyTextWrapEl = null;
        replyThumbEl = null;
        replyHostArea = null;
        replyEditorEl = null;
        lastReplySig = '';
    };

    const ensureReplyBarDom = () => {
        if (replyBarEl) return;
        replyBarEl = document.createElement('div');
        replyBarEl.className = 'qq-tg-reply-bar';

        const iconSpan = document.createElement('span');
        iconSpan.className = 'qq-tg-reply-bar__icon';
        iconSpan.setAttribute('aria-hidden', 'true');
        iconSpan.innerHTML = SVG_REPLY;

        replyThumbEl = document.createElement('div');
        replyThumbEl.className = 'qq-tg-reply-bar__thumb';
        replyThumbEl.style.display = 'none';

        const content = document.createElement('div');
        content.className = 'qq-tg-reply-bar__content';

        replyAuthorEl = document.createElement('div');
        replyAuthorEl.className = 'qq-tg-reply-bar__author';

        replyTextWrapEl = document.createElement('div');
        replyTextWrapEl.className = 'qq-tg-reply-bar__text';

        content.append(replyAuthorEl, replyTextWrapEl);

        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.className = 'qq-tg-reply-bar__close';
        closeBtn.title = '取消回复';
        closeBtn.setAttribute('aria-label', '取消回复');
        closeBtn.innerHTML = SVG_CLOSE;
        closeBtn.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation();
            const editorEl = replyEditorEl || document.querySelector('.chat-input-area .ExEditor-qq-msg-editor');
            const delBtn = editorEl?.querySelector('.editor-el__reply .editor-el__reply-delete');
            if (delBtn instanceof HTMLElement) {
                delBtn.click();
            } else {
                const wrap = editorEl?.closest('.qq-msg-editor');
                const ed = globalThis.clovernt?.vue?.getInstance?.(wrap)?.setupState?.editor;
                ed?.editor?.msgReply?.removeReply?.();
            }
            editorEl?.focus();
            scheduleReplySync();
        });

        replyBarEl.addEventListener('click', (event) => {
            if (closeBtn.contains(event.target)) return;
            const editorEl = replyEditorEl || document.querySelector('.chat-input-area .ExEditor-qq-msg-editor');
            editorEl?.focus();
        });

        replyBarEl.append(iconSpan, replyThumbEl, content, closeBtn);
    };

    const syncReplyBar = () => {
        if (!supportsShellEnhance || !currentCfg.enabled || !currentCfg.tgComposerAndShortcuts) {
            cleanupReplyBar();
            return;
        }
        const replyNode = document.querySelector('.chat-input-area .ExEditor-qq-msg-editor .editor-el__reply');
        const editorEl = replyNode?.closest?.('.ExEditor-qq-msg-editor') || null;
        const inputArea = editorEl?.closest?.('.chat-input-area') || null;
        if (!inputArea || !editorEl || !replyNode) {
            cleanupReplyBar();
            return;
        }

        replyHostArea = inputArea;
        replyEditorEl = editorEl;
        if (replyNodeObserved !== replyNode) {
            replyNodeInnerObserver?.disconnect();
            replyNodeObserved = replyNode;
            replyNodeInnerObserver = new MutationObserver(() => scheduleReplySync());
            replyNodeInnerObserver.observe(replyNode, {
                childList: true,
                subtree: true,
                attributes: true,
                attributeFilter: ['src', 'style'],
            });
        }
        setDatasetIfChanged(inputArea, 'qqTgReplyMounted', '1');
        setDatasetIfChanged(editorEl, 'qqTgReplyEmpty', isReplyEditorEmpty(editorEl, replyNode) ? '1' : '');

        ensureReplyBarDom();
        if (replyBarEl && replyBarEl.parentElement !== inputArea) {
            inputArea.prepend(replyBarEl);
        }

        const { authorLabel, snippetText, thumbSrc, faceSrc } = extractNativeReplyInfo(replyNode);
        const nextSig = `${authorLabel}\0${snippetText}\0${thumbSrc}\0${faceSrc}`;
        if (nextSig !== lastReplySig) {
            lastReplySig = nextSig;
            if (replyAuthorEl && replyAuthorEl.textContent !== authorLabel) {
                replyAuthorEl.textContent = authorLabel;
            }
            if (replyThumbEl) {
                if (thumbSrc) {
                    replyThumbEl.style.display = '';
                    const existingImg = replyThumbEl.querySelector('img');
                    if (!existingImg || existingImg.getAttribute('src') !== thumbSrc) {
                        const img = document.createElement('img');
                        img.src = thumbSrc;
                        img.alt = '';
                        replyThumbEl.replaceChildren(img);
                    }
                } else {
                    if (replyThumbEl.style.display !== 'none') {
                        replyThumbEl.style.display = 'none';
                    }
                    if (replyThumbEl.childNodes.length > 0) {
                        replyThumbEl.replaceChildren();
                    }
                }
            }
            if (replyTextWrapEl) {
                const nodes = [];
                if (faceSrc && !thumbSrc) {
                    const faceImg = document.createElement('img');
                    faceImg.className = 'qq-tg-reply-bar__face';
                    faceImg.src = faceSrc;
                    faceImg.alt = '';
                    nodes.push(faceImg);
                }
                const line = document.createElement('span');
                line.className = 'qq-tg-reply-bar__text-line';
                line.textContent = snippetText;
                nodes.push(line);
                replyTextWrapEl.replaceChildren(...nodes);
            }
        }
    };

    const scheduleReplySync = () => {
        if (disposed || replyRafToken) return;
        replyRafToken = requestAnimationFrame(() => {
            replyRafToken = 0;
            if (!disposed) syncReplyBar();
        });
    };

    const onReplyEditorInput = () => {
        if (disposed || !replyBarEl || !replyEditorEl) return;
        const replyNode = replyEditorEl.querySelector('.editor-el__reply');
        if (!replyNode) {
            cleanupReplyBar();
            return;
        }
        setDatasetIfChanged(
            replyEditorEl,
            'qqTgReplyEmpty',
            isReplyEditorEmpty(replyEditorEl, replyNode) ? '1' : '',
        );
    };

    const syncAttachProxy = (targetInputArea = null) => {
        if (!currentCfg.enabled || !currentCfg.tgComposerAndShortcuts || currentCfg.compactComposer === false) {
            cleanupAttachProxy();
            return;
        }
        const activeEditorArea =
            document.querySelector('.chat-input-area .ExEditor-qq-msg-editor')?.closest('.chat-input-area') ||
            null;
        const inputArea = activeEditorArea || targetInputArea || document.querySelector('.chat-input-area');
        if (!inputArea) return;

        attachHostEl = inputArea;
        if (inputArea.dataset.qqTgAttachMounted !== '1') {
            inputArea.dataset.qqTgAttachMounted = '1';
        }

        if (!attachBtn || !attachBtn.isConnected || attachBtn.parentElement !== inputArea) {
            if (!attachBtn) {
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
            }
            inputArea.prepend(attachBtn);
        }
    };

    const clearMessageGrouping = () => {
        rowStateCache = new WeakMap();
        document.querySelectorAll('.message-container[data-qq-tg-group]').forEach((el) => {
            delete el.dataset.qqTgGroup;
        });
        document.querySelectorAll('.message-container[data-qq-tg-avatar]').forEach((el) => {
            delete el.dataset.qqTgAvatar;
        });
        if (disposed || !currentCfg.enabled || !currentCfg.tgInlineBubbleMeta) {
            document.querySelectorAll('[data-qq-tg-inline-time]').forEach((el) => {
                delete el.dataset.qqTgInlineTime;
            });
            document.querySelectorAll('[data-qq-tg-inline-sender-box]').forEach((el) => {
                delete el.dataset.qqTgInlineSenderBox;
            });
            document.querySelectorAll('[data-qq-tg-media-time]').forEach((el) => {
                delete el.dataset.qqTgMediaTime;
            });
            document.querySelectorAll('[data-qq-tg-inline-sender]').forEach((el) => {
                delete el.dataset.qqTgInlineSender;
            });
        }
    };

    const syncMessageGrouping = () => {
        if (document.hidden) return;
        if (!currentCfg.enabled || !currentCfg.tgInlineBubbleMeta) {
            clearMessageGrouping();
            return;
        }
        const vlistEl = document.querySelector('.chat-msg-area__vlist');
        let items = [];
        if (vlistEl) {
            const mlListEl = vlistEl.querySelector('.ml-list');
            items = mlListEl
                ? Array.from(mlListEl.children).filter((el) => el.classList?.contains('ml-item'))
                : Array.from(vlistEl.querySelectorAll('.ml-item'));
        } else {
            const fwdScroll = document.querySelector('#ml-root.list > .q-scroll-view');
            if (fwdScroll) {
                items = Array.from(fwdScroll.children).filter(
                    (el) => el instanceof HTMLElement && el.querySelector('.message-container, .message__timestamp, .gray-tip-message'),
                );
            }
        }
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

        const applyRowState = (container, nextGroup, nextAvatar) => {
            const cached = rowStateCache.get(container);
            const targetGroup = nextGroup || '';
            const targetAvatar = nextAvatar || '';
            if (cached && cached.group === targetGroup && cached.avatar === targetAvatar) {
                if (
                    (container.dataset.qqTgGroup || '') === targetGroup &&
                    (container.dataset.qqTgAvatar || '') === targetAvatar
                ) {
                    return;
                }
            }
            rowStateCache.set(container, { group: targetGroup, avatar: targetAvatar });
            setDatasetIfChanged(container, 'qqTgGroup', targetGroup);
            setDatasetIfChanged(container, 'qqTgAvatar', targetAvatar);
        };

        let i = 0;
        while (i < rows.length) {
            const cur = rows[i];
            if (!cur.container || !cur.key) {
                if (cur.container) {
                    applyRowState(cur.container, '', '');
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
                applyRowState(cur.container, '', '');
            } else {
                // 仅在同组中最后一条拥有真实头像的消息上显示头像，其余隐藏；若全组无头像则不强制隐藏
                let lastAvatarIdx = -1;
                for (let k = i; k <= j; k++) {
                    if (rows[k].hasAvatar) lastAvatarIdx = k;
                }
                for (let k = i; k <= j; k++) {
                    const row = rows[k];
                    const nextGroup = k === i ? 'first' : k === j ? 'last' : 'mid';
                    const nextAvatar = lastAvatarIdx !== -1 && k !== lastAvatarIdx ? 'hide' : '';
                    applyRowState(row.container, nextGroup, nextAvatar);
                }
            }
            i = j + 1;
        }
    };

    const scheduleShellSync = () => {
        if (disposed || shellRafToken) return;
        shellRafToken = requestAnimationFrame(() => {
            shellRafToken = 0;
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
        });
    };

    const scheduleGroupingSync = () => {
        if (disposed || groupingRafToken || document.hidden) return;
        groupingRafToken = requestAnimationFrame(() => {
            groupingRafToken = 0;
            if (disposed || document.hidden) return;
            if (supportsInlineMeta) {
                syncMessageGrouping();
            } else {
                clearMessageGrouping();
            }
        });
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

                scheduleGroupingSync();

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
                    setDatasetIfChanged(bubbleEl, 'qqTgMediaTime', '1');
                    bubbleEl.append(mediaTimeNode);
                    return () => {
                        mediaTimeNode.remove();
                        setDatasetIfChanged(bubbleEl, 'qqTgMediaTime', '');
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
                    setDatasetIfChanged(bubbleEl, 'qqTgInlineSenderBox', '1');
                    setDatasetIfChanged(containerEl, 'qqTgInlineSender', '1');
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
                    setDatasetIfChanged(bubbleEl, 'qqTgInlineTime', '1');
                    bubbleEl.append(timeNode);
                }

                return () => {
                    senderNode?.remove();
                    spacerNode?.remove();
                    timeNode?.remove();
                    if (replyEl) {
                        replyEl.style.removeProperty('--tg-quote-color');
                    }
                    setDatasetIfChanged(bubbleEl, 'qqTgInlineTime', '');
                    setDatasetIfChanged(bubbleEl, 'qqTgInlineSenderBox', '');
                    setDatasetIfChanged(containerEl, 'qqTgInlineSender', '');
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

        // Ctrl+K：Telegram 经典快速聚焦搜索框（若会话列表已收起则自动展开）
        if ((event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === 'k') {
            event.preventDefault();
            const focusSearch = () => {
                const searchInput = document.querySelector('.contact-top-bar input');
                if (searchInput instanceof HTMLInputElement) {
                    searchInput.focus();
                    searchInput.select();
                }
            };
            if (currentWindowKind === 'main' && resolveChatListMode(currentCfg) !== 'expanded') {
                void configStore.patch({ chatListMode: 'expanded' }).then(() => setTimeout(focusSearch, 60));
            } else {
                focusSearch();
            }
            return;
        }

        // Ctrl+\：两截收起会话列表三态循环（展开 -> 迷你头像栏 -> 彻底隐藏）
        if ((event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey && (event.code === 'Backslash' || event.key === '\\')) {
            if (currentWindowKind === 'main' && document.querySelector('.two-col-layout__aside')) {
                event.preventDefault();
                cycleChatListMode();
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

    const onVisibilityChange = () => {
        if (!document.hidden && !disposed && supportsInlineMeta && currentCfg.enabled && currentCfg.tgInlineBubbleMeta) {
            scheduleGroupingSync();
        }
    };

    const teardownShellObservers = () => {
        headerLocalObserver?.disconnect();
        headerLocalObserver = null;
        headerElObserved = null;
        while (shellStopCleanups.length > 0) {
            const stop = shellStopCleanups.pop();
            try {
                stop?.();
            } catch {
                // ignore
            }
        }
        shellMountedSig = '';
    };

    const teardownGroupingObservers = () => {
        vlistLocalObserver?.disconnect();
        vlistLocalObserver = null;
        vlistHostObserved = null;
        while (groupingStopCleanups.length > 0) {
            const stop = groupingStopCleanups.pop();
            try {
                stop?.();
            } catch {
                // ignore
            }
        }
        groupingMounted = false;
    };

    const ensureShellObservers = () => {
        const enableDrawer = Boolean(supportsShellEnhance && currentCfg.enabled && currentCfg.tgSideDrawer);
        const enableHeader = Boolean(supportsShellEnhance && currentCfg.enabled && currentCfg.tgHeaderEnhance);
        const enableAttach = Boolean(
            supportsShellEnhance &&
                currentCfg.enabled &&
                currentCfg.tgComposerAndShortcuts &&
                currentCfg.compactComposer !== false,
        );
        const enableReplyBar = Boolean(
            supportsShellEnhance && currentCfg.enabled && currentCfg.tgComposerAndShortcuts,
        );
        const nextSig = `${enableDrawer ? 1 : 0}:${enableHeader ? 1 : 0}:${enableAttach ? 1 : 0}:${enableReplyBar ? 1 : 0}`;

        if (!enableDrawer) unmountDrawerDom();
        if (!enableHeader) cleanupHeaderEnhancements();
        if (!enableAttach) cleanupAttachProxy();
        if (!enableReplyBar) cleanupReplyBar();

        if (nextSig === shellMountedSig) {
            if (enableDrawer || enableHeader || enableAttach) {
                scheduleShellSync();
            }
            return;
        }

        teardownShellObservers();
        shellMountedSig = nextSig;

        if (enableDrawer) {
            shellStopCleanups.push(
                dom.observe('.sidebar-nav', (sidebarNav) => {
                    if (disposed || !(sidebarNav instanceof HTMLElement)) return;
                    ensureHamburger(sidebarNav);
                    return () => {
                        hamburgerBtn?.remove();
                        hamburgerBtn = null;
                    };
                }),
            );
        }

        if (enableHeader) {
            shellStopCleanups.push(
                dom.observe('.chat-header', (headerEl) => {
                    if (disposed || !(headerEl instanceof HTMLElement)) return;
                    if (headerElObserved !== headerEl) {
                        headerLocalObserver?.disconnect();
                        headerElObserved = headerEl;
                        headerLocalObserver = new MutationObserver((mutations) => {
                            if (isPluginOnlyMutation(mutations)) return;
                            scheduleShellSync();
                        });
                        // 仅监听局部 .chat-header 文本与子节点变化（响应切会话标题刷新），忽略本插件自增节点
                        headerLocalObserver.observe(headerEl, {
                            childList: true,
                            subtree: true,
                            characterData: true,
                        });
                    }
                    syncHeaderEnhancements(headerEl);
                    return () => {
                        if (headerElObserved === headerEl) {
                            headerLocalObserver?.disconnect();
                            headerLocalObserver = null;
                            headerElObserved = null;
                        }
                        cleanupHeaderEnhancements();
                    };
                }),
            );
            shellStopCleanups.push(
                dom.observe('.group-panel .group-box__container .group-box__wrapper', () => {
                    if (disposed) return;
                    scheduleShellSync();
                    return () => {
                        if (!disposed) scheduleShellSync();
                    };
                }),
            );
        }

        if (enableAttach) {
            shellStopCleanups.push(
                dom.observe('.chat-input-area', (inputArea) => {
                    if (disposed || !(inputArea instanceof HTMLElement)) return;
                    syncAttachProxy(inputArea);
                    return () => {
                        if (attachHostEl === inputArea) {
                            cleanupAttachProxy();
                        }
                    };
                }),
            );
        }

        if (enableReplyBar) {
            shellStopCleanups.push(
                dom.observe('.chat-input-area .ExEditor-qq-msg-editor', (editorEl) => {
                    if (disposed || !(editorEl instanceof HTMLElement)) return;
                    const localObserver = new MutationObserver((mutations) => {
                        if (isPluginOnlyMutation(mutations)) return;
                        scheduleReplySync();
                    });
                    localObserver.observe(editorEl, { childList: true });
                    const onReplyEditorDeferred = () => {
                        requestAnimationFrame(onReplyEditorInput);
                    };
                    editorEl.addEventListener('input', onReplyEditorInput);
                    editorEl.addEventListener('paste', onReplyEditorDeferred);
                    editorEl.addEventListener('drop', onReplyEditorDeferred);
                    syncReplyBar();
                    return () => {
                        localObserver.disconnect();
                        editorEl.removeEventListener('input', onReplyEditorInput);
                        editorEl.removeEventListener('paste', onReplyEditorDeferred);
                        editorEl.removeEventListener('drop', onReplyEditorDeferred);
                        if (replyEditorEl === editorEl) {
                            cleanupReplyBar();
                        }
                    };
                }),
            );
        }

        if (enableDrawer || enableHeader || enableAttach || enableReplyBar) {
            scheduleShellSync();
            if (enableReplyBar) scheduleReplySync();
        }
    };

    const ensureGroupingObservers = () => {
        const needMeta = Boolean(supportsInlineMeta && currentCfg.enabled && currentCfg.tgInlineBubbleMeta);
        if (!needMeta) {
            teardownGroupingObservers();
            clearMessageGrouping();
            return;
        }
        if (groupingMounted) {
            scheduleGroupingSync();
            return;
        }
        groupingMounted = true;

        // 优先直接观测虚拟列表行容器 .chat-msg-area__vlist .ml-list 或合并转发列表 #ml-root.list > .q-scroll-view
        groupingStopCleanups.push(
            dom.observe('.chat-msg-area__vlist .ml-list, #ml-root.list > .q-scroll-view', (mlListEl) => {
                if (disposed || !(mlListEl instanceof HTMLElement)) return;
                if (vlistHostObserved !== mlListEl) {
                    vlistLocalObserver?.disconnect();
                    vlistHostObserved = mlListEl;
                    vlistLocalObserver = new MutationObserver((mutations) => {
                        if (isPluginOnlyMutation(mutations)) return;
                        scheduleGroupingSync();
                    });
                    vlistLocalObserver.observe(mlListEl, { childList: true });
                }
                scheduleGroupingSync();
                return () => {
                    if (vlistHostObserved === mlListEl) {
                        vlistLocalObserver?.disconnect();
                        vlistLocalObserver = null;
                        vlistHostObserved = null;
                    }
                };
            }),
        );
        scheduleGroupingSync();
    };

    const ensureObserverAndKeys = () => {
        const anyShell = Boolean(
            supportsShellEnhance &&
                currentCfg.enabled &&
                (currentCfg.tgSideDrawer || currentCfg.tgHeaderEnhance || currentCfg.tgComposerAndShortcuts),
        );
        const anyMeta = Boolean(supportsInlineMeta && currentCfg.enabled && currentCfg.tgInlineBubbleMeta);

        ensureShellObservers();
        ensureGroupingObservers();

        if (anyShell && !keydownAttached) {
            window.addEventListener('keydown', onKeyDown, true);
            keydownAttached = true;
        } else if (!anyShell && keydownAttached) {
            window.removeEventListener('keydown', onKeyDown, true);
            keydownAttached = false;
        }

        if (anyShell && currentWindowKind === 'main' && !compactSearchClickAttached) {
            document.addEventListener('click', onCompactSearchClick, true);
            compactSearchClickAttached = true;
        } else if ((!anyShell || currentWindowKind !== 'main') && compactSearchClickAttached) {
            document.removeEventListener('click', onCompactSearchClick, true);
            compactSearchClickAttached = false;
        }

        if (anyMeta && !visibilityAttached) {
            document.addEventListener('visibilitychange', onVisibilityChange);
            visibilityAttached = true;
        } else if (!anyMeta && visibilityAttached) {
            document.removeEventListener('visibilitychange', onVisibilityChange);
            visibilityAttached = false;
        }
    };

    return {
        update(nextCfg, windowKind = 'main') {
            if (disposed) return;
            currentCfg = nextCfg;
            currentWindowKind = windowKind;
            supportsShellEnhance = windowKind === 'main' || windowKind === 'chat';
            supportsInlineMeta =
                windowKind === 'main' ||
                windowKind === 'chat' ||
                windowKind === 'forward' ||
                windowKind === 'record' ||
                windowKind === 'other';
            syncChatListModeAttr();
            syncInlineBubbleMeta();
            ensureObserverAndKeys();
            if (supportsShellEnhance && currentCfg.enabled && currentCfg.tgHeaderEnhance) {
                syncHeaderEnhancements();
            }
            if (drawerOpen && drawerEl) {
                syncDrawerMeta();
            }
        },
        onRouteChange() {
            if (disposed) return;
            if (supportsShellEnhance) {
                scheduleShellSync();
                scheduleReplySync();
                if (drawerOpen && drawerEl) {
                    syncDrawerMeta();
                }
            }
            if (supportsInlineMeta) {
                scheduleGroupingSync();
            }
        },
        dispose() {
            if (disposed) return;
            disposed = true;
            if (shellRafToken) {
                cancelAnimationFrame(shellRafToken);
                shellRafToken = 0;
            }
            if (groupingRafToken) {
                cancelAnimationFrame(groupingRafToken);
                groupingRafToken = 0;
            }
            clearPendingTransientActions();
            teardownShellObservers();
            teardownGroupingObservers();
            if (keydownAttached) {
                window.removeEventListener('keydown', onKeyDown, true);
                keydownAttached = false;
            }
            if (compactSearchClickAttached) {
                document.removeEventListener('click', onCompactSearchClick, true);
                compactSearchClickAttached = false;
            }
            delete document.documentElement.dataset.qqTgListMode;
            if (visibilityAttached) {
                document.removeEventListener('visibilitychange', onVisibilityChange);
                visibilityAttached = false;
            }
            stopChatMessages?.();
            stopChatMessages = null;
            unmountDrawerDom();
            cleanupHeaderEnhancements();
            cleanupAttachProxy();
            cleanupReplyBar();
            clearMessageGrouping();
        },
    };
}
