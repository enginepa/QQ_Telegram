/*
 * Copyright (c) 2026 Engine
 * MIT License
 */

import { WALLPAPER_GRADIENTS } from '../../shared/defaults.js';

const CHAT_PATTERN_LIGHT_SVG =
    'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'96\' height=\'96\' viewBox=\'0 0 96 96\'%3E%3Cg fill=\'none\' stroke=\'%23708599\' stroke-opacity=\'0.11\' stroke-width=\'1.2\'%3E%3Cpath d=\'M16 20l14-5-4 14-4-5-6-4z\'/%3E%3Ccircle cx=\'70\' cy=\'22\' r=\'5\'/%3E%3Cpath d=\'M58 64c0-5 4-9 9-9s9 4 9 9-4 9-9 9h-9v-9z\'/%3E%3Cpath d=\'M18 72l6-10 6 10h-12z\'/%3E%3Ccircle cx=\'44\' cy=\'44\' r=\'2.5\'/%3E%3Cpath d=\'M78 44l4 4-4 4-4-4z\'/%3E%3C/g%3E%3C/svg%3E")';

const CHAT_PATTERN_DARK_SVG =
    'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'96\' height=\'96\' viewBox=\'0 0 96 96\'%3E%3Cg fill=\'none\' stroke=\'%238AA4BD\' stroke-opacity=\'0.07\' stroke-width=\'1.2\'%3E%3Cpath d=\'M16 20l14-5-4 14-4-5-6-4z\'/%3E%3Ccircle cx=\'70\' cy=\'22\' r=\'5\'/%3E%3Cpath d=\'M58 64c0-5 4-9 9-9s9 4 9 9-4 9-9 9h-9v-9z\'/%3E%3Cpath d=\'M18 72l6-10 6 10h-12z\'/%3E%3Ccircle cx=\'44\' cy=\'44\' r=\'2.5\'/%3E%3Cpath d=\'M78 44l4 4-4 4-4-4z\'/%3E%3C/g%3E%3C/svg%3E")';

function hexToRgb(hex) {
    const clean = String(hex || '').replace('#', '');
    if (clean.length !== 6) return null;
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    if ([r, g, b].some(Number.isNaN)) return null;
    return { r, g, b };
}

function mixRgb(a, b, ratio) {
    const t = Math.min(1, Math.max(0, ratio));
    const r = Math.round(a.r * (1 - t) + b.r * t);
    const g = Math.round(a.g * (1 - t) + b.g * t);
    const bl = Math.round(a.b * (1 - t) + b.b * t);
    return `rgb(${r}, ${g}, ${bl})`;
}

function buildAccentOverrideVars(accentHex, isDark) {
    const rgb = hexToRgb(accentHex);
    if (!rgb) return '';
    const white = { r: 255, g: 255, b: 255 };
    const black = { r: 0, g: 0, b: 0 };
    const hover = isDark ? mixRgb(rgb, white, 0.14) : mixRgb(rgb, black, 0.12);
    const pressed = isDark ? mixRgb(rgb, black, 0.14) : mixRgb(rgb, black, 0.22);
    const soft = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${isDark ? 0.18 : 0.12})`;
    const focusRing = `0 0 0 2px rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.28)`;
    const activeRow = isDark ? mixRgb(rgb, { r: 18, g: 28, b: 40 }, 0.52) : accentHex;
    const activeRowHover = isDark ? mixRgb(rgb, { r: 18, g: 28, b: 40 }, 0.42) : hover;
    const selfBubble = isDark ? mixRgb(rgb, { r: 14, g: 22, b: 33 }, 0.56) : mixRgb(rgb, white, 0.84);
    const selfBorder = isDark
        ? `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.32)`
        : `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.22)`;
    const selfMeta = isDark ? mixRgb(rgb, white, 0.52) : mixRgb(rgb, black, 0.24);
    const linkColor = isDark ? mixRgb(rgb, white, 0.32) : mixRgb(rgb, black, 0.16);

    return `
    --tg-accent: ${accentHex};
    --tg-accent-hover: ${hover};
    --tg-accent-pressed: ${pressed};
    --tg-accent-soft: ${soft};
    --tg-focus-ring: ${focusRing};
    --tg-icon-active: ${accentHex};
    --tg-sidebar-icon-active: ${isDark ? mixRgb(rgb, white, 0.28) : mixRgb(rgb, white, 0.36)};
    --tg-link-text: ${linkColor};
    --tg-badge-bg: ${accentHex};
    --tg-bg-active-row: ${activeRow};
    --tg-bg-active-row-hover: ${activeRowHover};
    --tg-bubble-self-bg: ${selfBubble};
    --tg-bubble-self-border: ${selfBorder};
    --tg-bubble-self-meta: ${selfMeta};
    --brand_standard: ${accentHex};
    --brand_light: ${soft};
    --brand_text: ${linkColor};
    --text_link: ${linkColor};
    --text-link: ${linkColor};
    --overlay_active: ${soft};
    --overlay_hover_brand: ${hover};
    --overlay_pressed_brand: ${pressed};
    --overlay_active_brand: ${accentHex};
    --bubble_host: ${selfBubble};
    --bubble_host_1: ${selfBubble};
    --bubble_host_2: ${selfBubble};
    --host_bubble_bg_css_value: ${selfBubble};`;
}

function buildWallpaperOverrideVars(config, isDark, wallpaperDataUrl) {
    const mode = config.wallpaperMode || (config.chatBackground === 'pattern' ? 'pattern' : 'solid');
    const customColor = config.wallpaperColor || '';
    const blurPx = Number.isFinite(Number(config.wallpaperBlur)) ? Math.max(0, Math.min(20, Number(config.wallpaperBlur))) : 0;
    const darkenPct = Number.isFinite(Number(config.wallpaperNightDarken)) ? Math.max(0, Math.min(80, Number(config.wallpaperNightDarken))) : 35;
    const darkenAlpha = isDark && (mode === 'image' || mode === 'gradient') ? (darkenPct / 100).toFixed(2) : '0';

    let bgColorLine = '';
    if (customColor && (mode === 'solid' || mode === 'pattern')) {
        bgColorLine = `\n    --tg-bg-chat: ${customColor};`;
    }

    if (mode === 'image' && wallpaperDataUrl) {
        const safeUrl = wallpaperDataUrl.replace(/"/g, '%22');
        const isTile = config.wallpaperTile === true;
        return `${bgColorLine}
    --tg-wallpaper-image: url("${safeUrl}");
    --tg-wallpaper-size: ${isTile ? 'auto' : 'cover'};
    --tg-wallpaper-repeat: ${isTile ? 'repeat' : 'no-repeat'};
    --tg-wallpaper-position: center center;
    --tg-wallpaper-blur: ${blurPx}px;
    --tg-wallpaper-darken: ${darkenAlpha};`;
    }

    if (mode === 'gradient') {
        const gradDef = WALLPAPER_GRADIENTS[config.wallpaperGradient] || WALLPAPER_GRADIENTS.ocean;
        const gradCss = isDark ? gradDef.night : gradDef.day;
        return `${bgColorLine}
    --tg-wallpaper-image: ${gradCss};
    --tg-wallpaper-size: cover;
    --tg-wallpaper-repeat: no-repeat;
    --tg-wallpaper-position: center center;
    --tg-wallpaper-blur: 0px;
    --tg-wallpaper-darken: 0;`;
    }

    if (mode === 'pattern') {
        return `${bgColorLine}
    --tg-wallpaper-image: ${isDark ? CHAT_PATTERN_DARK_SVG : CHAT_PATTERN_LIGHT_SVG};
    --tg-wallpaper-size: 96px 96px;
    --tg-wallpaper-repeat: repeat;
    --tg-wallpaper-position: top left;
    --tg-wallpaper-blur: 0px;
    --tg-wallpaper-darken: 0;`;
    }

    return `${bgColorLine}
    --tg-wallpaper-image: none;
    --tg-wallpaper-size: auto;
    --tg-wallpaper-repeat: repeat;
    --tg-wallpaper-position: top left;
    --tg-wallpaper-blur: 0px;
    --tg-wallpaper-darken: 0;`;
}

/**
 * 构建单个 Telegram Desktop 官方预设（day / night / tinted）的语义 CSS 变量块。
 * @param {'day' | 'night' | 'tinted'} preset
 * @param {boolean} usePattern
 * @returns {string}
 */
function buildPresetVarBlock(preset, usePattern) {
    if (preset === 'day') {
        return `
    /* Telegram Desktop Day 官方色板 */
    --tg-bg-nav: #293A4C;
    --tg-bg-sidebar: #293A4C;
    --tg-sidebar-icon: #9DB2C6;
    --tg-sidebar-icon-active: #64B5F6;
    --tg-sidebar-hover: rgba(255, 255, 255, 0.08);
    --tg-sidebar-active: rgba(255, 255, 255, 0.14);
    --tg-dwm-shell-tint: rgba(243, 246, 250, 0.14);
    --tg-dwm-shell-icon: #4A5A6B;
    --tg-dwm-shell-icon-active: var(--tg-accent);
    --tg-dwm-shell-hover: rgba(0, 0, 0, 0.05);
    --tg-dwm-shell-active: rgba(0, 0, 0, 0.09);
    --tg-dwm-layer-fill: rgba(255, 255, 255, 0.50);
    --tg-dwm-elevated-fill: rgba(255, 255, 255, 0.68);
    --tg-dwm-canvas-fill: rgba(240, 244, 248, 0.34);
    --tg-dwm-hairline: rgba(0, 0, 0, 0.08);
    --tg-glass-fill: rgba(255, 255, 255, 0.56);
    --tg-glass-fill-strong: rgba(255, 255, 255, 0.68);
    --tg-glass-border: rgba(255, 255, 255, 0.45);
    --tg-sender-color-0: #1D74C6;
    --tg-sender-color-1: #2E8B3D;
    --tg-sender-color-2: #C93D47;
    --tg-sender-color-3: #C86A14;
    --tg-sender-color-4: #7051C8;
    --tg-sender-color-5: #17858A;
    --tg-sender-color-6: #C23C7A;
    --tg-bg-list: #FFFFFF;
    --tg-bg-chat: #E6EBEF;
    --tg-chat-pattern: ${usePattern ? CHAT_PATTERN_LIGHT_SVG : 'none'};
    --tg-bg-panel: #FFFFFF;
    --tg-bg-card: #FFFFFF;
    --tg-bg-elevated: #FFFFFF;
    --tg-bg-recess: #F1F2F4;
    --tg-bg-input: #F1F2F4;
    --tg-bg-hover: #F1F1F1;
    --tg-bg-pressed: #E5E7EB;
    --tg-bg-pinned: #F7F8FA;
    --tg-bg-active-row: #419FD9;
    --tg-bg-active-row-hover: #3A95CE;
    --tg-active-row-text: #FFFFFF;
    --tg-active-row-muted: rgba(255, 255, 255, 0.84);
    --tg-focus-ring: 0 0 0 2px rgba(51, 144, 236, 0.28);

    --tg-accent: #3390EC;
    --tg-accent-hover: #2B7FD4;
    --tg-accent-pressed: #236DB8;
    --tg-accent-soft: rgba(51, 144, 236, 0.12);
    --tg-accent-text: #FFFFFF;
    --tg-link-text: #168ACD;

    --tg-text-primary: #1D2733;
    --tg-text-secondary: #5B6770;
    --tg-text-muted: #8E959B;
    --tg-icon-primary: #5B6770;
    --tg-icon-secondary: #8E959B;
    --tg-icon-active: #3390EC;

    --tg-border: #E7E7E7;
    --tg-border-strong: #DCDFE3;
    --tg-divider: #EBECEF;

    --tg-bubble-self-bg: #EFFDDE;
    --tg-bubble-self-text: #141B22;
    --tg-bubble-self-meta: #5FAE5B;
    --tg-bubble-self-border: rgba(95, 174, 91, 0.18);
    --tg-bubble-other-bg: #FFFFFF;
    --tg-bubble-other-text: #141B22;
    --tg-bubble-other-meta: #999999;
    --tg-bubble-other-border: rgba(16, 35, 47, 0.06);
    --tg-bubble-shadow: 0 1px 2px rgba(16, 35, 47, 0.08);
    --tg-service-pill-bg: rgba(114, 134, 152, 0.36);
    --tg-service-pill-text: #FFFFFF;

    --tg-secondary-bg: #F1F2F4;
    --tg-secondary-hover: #E6E8EC;
    --tg-secondary-pressed: #D9DCE2;
    --tg-secondary-text: #1D2733;

    --tg-danger: #E53935;
    --tg-danger-hover: #D32F2F;
    --tg-danger-pressed: #B71C1C;
    --tg-success: #4FAE4E;
    --tg-warning: #E59E1F;

    --tg-scroll-thumb: rgba(0, 0, 0, 0.20);
    --tg-scroll-thumb-hover: rgba(0, 0, 0, 0.36);
    --tg-disabled-bg: #E9ECEF;
    --tg-disabled-text: #9AA2A9;
    --tg-toast-bg: rgba(29, 39, 51, 0.92);
    --tg-toast-text: #FFFFFF;
    --tg-badge-bg: #3390EC;
    --tg-badge-grey-bg: #C4C9CC;
    --tg-badge-text: #FFFFFF;
    --tg-shadow-menu: 0 4px 16px rgba(16, 35, 47, 0.14);
    --tg-shadow-dialog: 0 8px 28px rgba(16, 35, 47, 0.18);

    /* 覆写 QQNT 原生语义变量 */
    --brand_standard: #3390EC;
    --brand_light: rgba(51, 144, 236, 0.14);
    --brand_text: #168ACD;
    --on_brand_primary: #FFFFFF;
    --on_brand_secondary: #FFFFFF;

    --bg_nav: #F4F5F7;
    --bg_nav_primary: #F4F5F7;
    --bg_nav_secondary: #FFFFFF;
    --bg_bottom_standard: #F4F5F7;
    --bg_bottom_light: #FFFFFF;
    --bg_middle_standard: #F4F5F7;
    --bg_middle_light: #FFFFFF;
    --bg_middle_primary: #FFFFFF;
    --bg_top_standard: #FFFFFF;
    --bg_top_light: #FFFFFF;
    --bg_white: #FFFFFF;
    --bg_grey_standard: #F1F2F4;
    --bg_gray_standard: #F1F2F4;
    --bg_list: #FFFFFF;
    --bg_hover: #F1F1F1;
    --bg_press: #E5E7EB;

    --fill_light_primary: #F1F2F4;
    --fill_light_secondary: #F4F5F7;
    --fill_standard_primary: #C4C9CC;
    --fill_standard_secondary: rgba(29, 39, 51, 0.06);

    --text_primary: #1D2733;
    --text_primary_light: #2E3A46;
    --text_secondary: #5B6770;
    --text_secondary_01: #707579;
    --text_secondary_02: #8E959B;
    --text_tertiary: #8E959B;
    --on_bg_text: #5B6770;
    --text_white: #FFFFFF;
    --text_link: #168ACD;

    --icon_primary: #5B6770;
    --icon_secondary: #707579;
    --icon_secondary_01: #8E959B;
    --icon_tertiary: #9AA2A9;
    --icon_white: #FFFFFF;

    --border_standard: #E7E7E7;
    --border_dark: #DCDFE3;
    --border_primary: 1px solid #E7E7E7;
    --border_secondary: 1px solid #EBECEF;
    --border_light: #F1F2F4;

    --overlay_hover: rgba(29, 39, 51, 0.06);
    --overlay_pressed: rgba(29, 39, 51, 0.12);
    --overlay_active: rgba(51, 144, 236, 0.12);
    --overlay_hover_brand: #2B7FD4;
    --overlay_pressed_brand: #236DB8;
    --overlay_active_brand: #3390EC;

    --bubble_host: #EFFDDE;
    --bubble_host_1: #EFFDDE;
    --bubble_host_2: #EFFDDE;
    --host_bubble_bg_css_value: #EFFDDE;
    --on_bubble_host_text: #141B22;
    --bubble_guest: #FFFFFF;
    --bubble_guest_text: #141B22;

    --feedback_success: #4FAE4E;
    --feedback_warning: #E59E1F;
    --feedback_error: #E53935;

    --shadow_card_rest: 0 1px 2px rgba(16, 35, 47, 0.06);
    --shadow_tooltip: 0 2px 8px rgba(16, 35, 47, 0.14);
    --shadow_flyout: 0 4px 16px rgba(16, 35, 47, 0.14);
    --shadow_bg_top: 0 2px 10px rgba(16, 35, 47, 0.10);
    --shadow_bg_middle_primary: 0 6px 24px rgba(16, 35, 47, 0.14);
    --shadow_bg_middle_secondary: 0 4px 12px rgba(16, 35, 47, 0.10);

    --nt_brand_standard_2_overlay_hover_brand_2_mix: #2B7FD4;
    --nt_brand_standard_2_overlay_pressed_brand_2_mix: #236DB8;
    --nt_feedback_error_2_overlay_hover_brand_2_mix: #D32F2F;
    --nt_feedback_error_2_overlay_pressed_brand_2_mix: #B71C1C;
    --nt_bg_white_2_95_2_alpha: rgba(255, 255, 255, 0.96);
    --nt_bg_bottom_light_2_overlay_hover_2_mix: #F1F1F1;
    --nt_bg_bottom_light_2_overlay_pressed_2_mix: #E5E7EB;
    --nt_bg_top_light_2_overlay_hover_2_mix: #F1F1F1;
    --nt_bg_top_light_2_overlay_pressed_2_mix: #E5E7EB;
    --nt_bg_nav_2_60_2_alpha: rgba(244, 245, 247, 0.96);
    --nt_bg_nav_secondary_2_60_2_alpha: rgba(255, 255, 255, 0.96);
    --nt_bg_bottom_standard_2_50_2_alpha: #F4F5F7;
    --nt_text_primary_2_60_2_alpha: rgba(29, 39, 51, 0.65);

    --tag_gray_bg: #F1F2F4;
    --tag_gray_text: #5B6770;
    --tag_blue_bg: rgba(51, 144, 236, 0.14);
    --tag_blue_text: #168ACD;
    --tag_orange_bg: rgba(229, 158, 31, 0.16);
    --tag_orange_text: #B2760F;

    --text-primary: #1D2733;
    --text-primary-light: #2E3A46;
    --text-secondary-01: #707579;
    --text-secondary-02: #8E959B;
    --text-link: #168ACD;

    /* CloverNT 设置面板覆写变量 */
    --clovernt-radius-card: 10px;
    --clovernt-radius-control: 8px;
    --clovernt-radius-pill: 999px;
    --clovernt-radius-toast: 10px;
    --clovernt-radius-badge: 999px;
    --clovernt-ok-bg: rgba(79, 174, 78, 0.16);
    --clovernt-warn-bg: rgba(229, 158, 31, 0.16);
    --clovernt-error-bg: rgba(229, 57, 53, 0.14);`;
    }

    if (preset === 'tinted') {
        return `
    /* Telegram Desktop Tinted 经典深蓝灰色板 */
    --tg-bg-nav: #131B24;
    --tg-bg-sidebar: #16202B;
    --tg-sidebar-icon: #8397AC;
    --tg-sidebar-icon-active: #5EB5F7;
    --tg-sidebar-hover: rgba(255, 255, 255, 0.06);
    --tg-sidebar-active: rgba(255, 255, 255, 0.10);
    --tg-dwm-shell-tint: rgba(16, 24, 34, 0.12);
    --tg-dwm-shell-icon: #9DB2C6;
    --tg-dwm-shell-icon-active: #5EB5F7;
    --tg-dwm-shell-hover: rgba(255, 255, 255, 0.07);
    --tg-dwm-shell-active: rgba(255, 255, 255, 0.12);
    --tg-dwm-layer-fill: rgba(28, 39, 51, 0.48);
    --tg-dwm-elevated-fill: rgba(28, 39, 51, 0.64);
    --tg-dwm-canvas-fill: rgba(20, 29, 38, 0.32);
    --tg-dwm-hairline: rgba(255, 255, 255, 0.08);
    --tg-glass-fill: rgba(28, 39, 51, 0.54);
    --tg-glass-fill-strong: rgba(28, 39, 51, 0.66);
    --tg-glass-border: rgba(255, 255, 255, 0.09);
    --tg-sender-color-0: #6AB2F2;
    --tg-sender-color-1: #7BC862;
    --tg-sender-color-2: #E17076;
    --tg-sender-color-3: #FAA774;
    --tg-sender-color-4: #A695E7;
    --tg-sender-color-5: #6EC9CB;
    --tg-sender-color-6: #EE7AAE;
    --tg-bg-list: #1C2733;
    --tg-bg-chat: #141D26;
    --tg-chat-pattern: ${usePattern ? CHAT_PATTERN_DARK_SVG : 'none'};
    --tg-bg-panel: #1C2733;
    --tg-bg-card: #212E3C;
    --tg-bg-elevated: #253342;
    --tg-bg-recess: #16202B;
    --tg-bg-input: #273647;
    --tg-bg-hover: #243241;
    --tg-bg-pressed: #1A2531;
    --tg-bg-pinned: rgba(255, 255, 255, 0.03);
    --tg-bg-active-row: #2F5C86;
    --tg-bg-active-row-hover: #356795;
    --tg-active-row-text: #F5F9FC;
    --tg-active-row-muted: rgba(242, 246, 250, 0.80);
    --tg-focus-ring: 0 0 0 2px rgba(94, 181, 247, 0.34);

    --tg-accent: #5EB5F7;
    --tg-accent-hover: #4CA6EB;
    --tg-accent-pressed: #3A93D9;
    --tg-accent-soft: rgba(94, 181, 247, 0.16);
    --tg-accent-text: #FFFFFF;
    --tg-link-text: #6EC1FF;

    --tg-text-primary: #F2F6FA;
    --tg-text-secondary: #A9BACB;
    --tg-text-muted: #7B8FA3;
    --tg-icon-primary: #C4D4E4;
    --tg-icon-secondary: #8397AC;
    --tg-icon-active: #5EB5F7;

    --tg-border: #141C25;
    --tg-border-strong: rgba(255, 255, 255, 0.08);
    --tg-divider: rgba(255, 255, 255, 0.06);

    --tg-bubble-self-bg: #2E5880;
    --tg-bubble-self-text: #F5F9FC;
    --tg-bubble-self-meta: rgba(196, 224, 248, 0.82);
    --tg-bubble-self-border: rgba(255, 255, 255, 0.06);
    --tg-bubble-other-bg: #212E3C;
    --tg-bubble-other-text: #F2F6FA;
    --tg-bubble-other-meta: #7E92A6;
    --tg-bubble-other-border: rgba(255, 255, 255, 0.05);
    --tg-bubble-shadow: 0 1px 2px rgba(0, 0, 0, 0.24);
    --tg-service-pill-bg: rgba(28, 39, 51, 0.78);
    --tg-service-pill-text: #D7E3EF;

    --tg-secondary-bg: #273647;
    --tg-secondary-hover: #304154;
    --tg-secondary-pressed: #22303F;
    --tg-secondary-text: #F2F6FA;

    --tg-danger: #E55353;
    --tg-danger-hover: #D64545;
    --tg-danger-pressed: #BC3636;
    --tg-success: #5BC46E;
    --tg-warning: #F2C94C;

    --tg-scroll-thumb: rgba(174, 204, 232, 0.22);
    --tg-scroll-thumb-hover: rgba(174, 204, 232, 0.38);
    --tg-disabled-bg: #23303E;
    --tg-disabled-text: #6D8094;
    --tg-toast-bg: rgba(19, 27, 36, 0.94);
    --tg-toast-text: #F2F6FA;
    --tg-badge-bg: #3E8DD4;
    --tg-badge-grey-bg: #45596D;
    --tg-badge-text: #FFFFFF;
    --tg-shadow-menu: 0 6px 20px rgba(0, 0, 0, 0.42);
    --tg-shadow-dialog: 0 10px 32px rgba(0, 0, 0, 0.50);

    /* 覆写 QQNT 原生语义变量 */
    --brand_standard: #3E8DD4;
    --brand_light: rgba(94, 181, 247, 0.18);
    --brand_text: #6EC1FF;
    --on_brand_primary: #FFFFFF;
    --on_brand_secondary: #FFFFFF;

    --bg_nav: #131B24;
    --bg_nav_primary: #16202B;
    --bg_nav_secondary: #1C2733;
    --bg_bottom_standard: #141D26;
    --bg_bottom_light: #1C2733;
    --bg_middle_standard: #16202B;
    --bg_middle_light: #1C2733;
    --bg_middle_primary: #1C2733;
    --bg_top_standard: #1C2733;
    --bg_top_light: #253342;
    --bg_white: #1C2733;
    --bg_grey_standard: #16202B;
    --bg_gray_standard: #16202B;
    --bg_list: #1C2733;
    --bg_hover: #243241;
    --bg_press: #1A2531;

    --fill_light_primary: #273647;
    --fill_light_secondary: #212E3C;
    --fill_standard_primary: #45596D;
    --fill_standard_secondary: rgba(255, 255, 255, 0.06);

    --text_primary: #F2F6FA;
    --text_primary_light: #DCE6F0;
    --text_secondary: #A9BACB;
    --text_secondary_01: #8EA3B8;
    --text_secondary_02: #7B8FA3;
    --text_tertiary: #7B8FA3;
    --on_bg_text: #A9BACB;
    --text_white: #FFFFFF;
    --text_link: #6EC1FF;

    --icon_primary: #C4D4E4;
    --icon_secondary: #8397AC;
    --icon_secondary_01: #7B8FA3;
    --icon_tertiary: #64778B;
    --icon_white: #FFFFFF;

    --border_standard: #141C25;
    --border_dark: #101720;
    --border_primary: 1px solid #141C25;
    --border_secondary: 1px solid rgba(255, 255, 255, 0.08);
    --border_light: #243241;

    --overlay_hover: rgba(255, 255, 255, 0.06);
    --overlay_pressed: rgba(0, 0, 0, 0.24);
    --overlay_active: rgba(94, 181, 247, 0.16);
    --overlay_hover_brand: #4CA6EB;
    --overlay_pressed_brand: #3A93D9;
    --overlay_active_brand: #3E8DD4;

    --bubble_host: #2E5880;
    --bubble_host_1: #2E5880;
    --bubble_host_2: #2E5880;
    --host_bubble_bg_css_value: #2E5880;
    --on_bubble_host_text: #F5F9FC;
    --bubble_guest: #212E3C;
    --bubble_guest_text: #F2F6FA;

    --feedback_success: #5BC46E;
    --feedback_warning: #F2C94C;
    --feedback_error: #E55353;

    --shadow_card_rest: 0 1px 2px rgba(0, 0, 0, 0.26);
    --shadow_tooltip: 0 4px 12px rgba(0, 0, 0, 0.36);
    --shadow_flyout: 0 6px 20px rgba(0, 0, 0, 0.42);
    --shadow_bg_top: 0 4px 16px rgba(0, 0, 0, 0.36);
    --shadow_bg_middle_primary: 0 10px 30px rgba(0, 0, 0, 0.48);
    --shadow_bg_middle_secondary: 0 6px 18px rgba(0, 0, 0, 0.38);

    --nt_brand_standard_2_overlay_hover_brand_2_mix: #4CA6EB;
    --nt_brand_standard_2_overlay_pressed_brand_2_mix: #3A93D9;
    --nt_feedback_error_2_overlay_hover_brand_2_mix: #D64545;
    --nt_feedback_error_2_overlay_pressed_brand_2_mix: #BC3636;
    --nt_bg_white_2_95_2_alpha: rgba(28, 39, 51, 0.96);
    --nt_bg_bottom_light_2_overlay_hover_2_mix: #243241;
    --nt_bg_bottom_light_2_overlay_pressed_2_mix: #1A2531;
    --nt_bg_top_light_2_overlay_hover_2_mix: #2C3C4D;
    --nt_bg_top_light_2_overlay_pressed_2_mix: #1C2733;
    --nt_bg_nav_2_60_2_alpha: rgba(19, 27, 36, 0.94);
    --nt_bg_nav_secondary_2_60_2_alpha: rgba(28, 39, 51, 0.96);
    --nt_bg_bottom_standard_2_50_2_alpha: #141D26;
    --nt_text_primary_2_60_2_alpha: rgba(242, 246, 250, 0.68);

    --tag_gray_bg: rgba(255, 255, 255, 0.08);
    --tag_gray_text: #C4D4E4;
    --tag_blue_bg: rgba(94, 181, 247, 0.20);
    --tag_blue_text: #8BCEFF;
    --tag_orange_bg: rgba(242, 201, 76, 0.18);
    --tag_orange_text: #F2C94C;

    --text-primary: #F2F6FA;
    --text-primary-light: #DCE6F0;
    --text-secondary-01: #8EA3B8;
    --text-secondary-02: #7B8FA3;
    --text-link: #6EC1FF;

    /* CloverNT 设置面板覆写变量 */
    --clovernt-radius-card: 10px;
    --clovernt-radius-control: 8px;
    --clovernt-radius-pill: 999px;
    --clovernt-radius-toast: 10px;
    --clovernt-radius-badge: 999px;
    --clovernt-ok-bg: rgba(91, 196, 110, 0.20);
    --clovernt-warn-bg: rgba(242, 201, 76, 0.18);
    --clovernt-error-bg: rgba(229, 83, 83, 0.22);`;
    }

    return `
    /* Telegram Desktop Night 官方深色色板 */
    --tg-bg-nav: #0E1621;
    --tg-bg-sidebar: #0E1621;
    --tg-sidebar-icon: #7F91A4;
    --tg-sidebar-icon-active: #6AB2F2;
    --tg-sidebar-hover: rgba(255, 255, 255, 0.06);
    --tg-sidebar-active: rgba(255, 255, 255, 0.10);
    --tg-dwm-shell-tint: rgba(14, 22, 33, 0.10);
    --tg-dwm-shell-icon: #8FA3B8;
    --tg-dwm-shell-icon-active: #6AB2F2;
    --tg-dwm-shell-hover: rgba(255, 255, 255, 0.07);
    --tg-dwm-shell-active: rgba(255, 255, 255, 0.12);
    --tg-dwm-layer-fill: rgba(23, 33, 43, 0.46);
    --tg-dwm-elevated-fill: rgba(23, 33, 43, 0.64);
    --tg-dwm-canvas-fill: rgba(14, 22, 33, 0.30);
    --tg-dwm-hairline: rgba(255, 255, 255, 0.08);
    --tg-glass-fill: rgba(23, 33, 43, 0.54);
    --tg-glass-fill-strong: rgba(23, 33, 43, 0.66);
    --tg-glass-border: rgba(255, 255, 255, 0.08);
    --tg-sender-color-0: #6AB2F2;
    --tg-sender-color-1: #7BC862;
    --tg-sender-color-2: #E17076;
    --tg-sender-color-3: #FAA774;
    --tg-sender-color-4: #A695E7;
    --tg-sender-color-5: #6EC9CB;
    --tg-sender-color-6: #EE7AAE;
    --tg-bg-list: #17212B;
    --tg-bg-chat: #0E1621;
    --tg-chat-pattern: ${usePattern ? CHAT_PATTERN_DARK_SVG : 'none'};
    --tg-bg-panel: #17212B;
    --tg-bg-card: #1C2733;
    --tg-bg-elevated: #232E3C;
    --tg-bg-recess: #121B24;
    --tg-bg-input: #242F3D;
    --tg-bg-hover: #202B36;
    --tg-bg-pressed: #151E27;
    --tg-bg-pinned: rgba(255, 255, 255, 0.025);
    --tg-bg-active-row: #2B5278;
    --tg-bg-active-row-hover: #325C86;
    --tg-active-row-text: #FFFFFF;
    --tg-active-row-muted: rgba(245, 245, 245, 0.80);
    --tg-focus-ring: 0 0 0 2px rgba(82, 136, 193, 0.36);

    --tg-accent: #5288C1;
    --tg-accent-hover: #4A7EB5;
    --tg-accent-pressed: #3E6E9E;
    --tg-accent-soft: rgba(82, 136, 193, 0.18);
    --tg-accent-text: #FFFFFF;
    --tg-link-text: #6AB2F2;

    --tg-text-primary: #F5F5F5;
    --tg-text-secondary: #A6B5C4;
    --tg-text-muted: #7F91A4;
    --tg-icon-primary: #C4D1DF;
    --tg-icon-secondary: #7F91A4;
    --tg-icon-active: #6AB2F2;

    --tg-border: #101921;
    --tg-border-strong: rgba(255, 255, 255, 0.08);
    --tg-divider: rgba(255, 255, 255, 0.06);

    --tg-bubble-self-bg: #2B5278;
    --tg-bubble-self-text: #F5F5F5;
    --tg-bubble-self-meta: rgba(188, 217, 245, 0.82);
    --tg-bubble-self-border: rgba(255, 255, 255, 0.05);
    --tg-bubble-other-bg: #182533;
    --tg-bubble-other-text: #F5F5F5;
    --tg-bubble-other-meta: #6C7883;
    --tg-bubble-other-border: rgba(255, 255, 255, 0.04);
    --tg-bubble-shadow: 0 1px 2px rgba(0, 0, 0, 0.28);
    --tg-service-pill-bg: rgba(23, 33, 43, 0.78);
    --tg-service-pill-text: #D6E1EC;

    --tg-secondary-bg: #242F3D;
    --tg-secondary-hover: #2C394A;
    --tg-secondary-pressed: #1D2733;
    --tg-secondary-text: #F5F5F5;

    --tg-danger: #E55353;
    --tg-danger-hover: #D64545;
    --tg-danger-pressed: #BC3636;
    --tg-success: #5BC46E;
    --tg-warning: #F2C94C;

    --tg-scroll-thumb: rgba(255, 255, 255, 0.18);
    --tg-scroll-thumb-hover: rgba(255, 255, 255, 0.34);
    --tg-disabled-bg: #1F2B38;
    --tg-disabled-text: #657688;
    --tg-toast-bg: rgba(14, 22, 33, 0.94);
    --tg-toast-text: #F5F5F5;
    --tg-badge-bg: #5288C1;
    --tg-badge-grey-bg: #3E546A;
    --tg-badge-text: #FFFFFF;
    --tg-shadow-menu: 0 6px 20px rgba(0, 0, 0, 0.45);
    --tg-shadow-dialog: 0 10px 32px rgba(0, 0, 0, 0.54);

    /* 覆写 QQNT 原生语义变量 */
    --brand_standard: #5288C1;
    --brand_light: rgba(82, 136, 193, 0.20);
    --brand_text: #6AB2F2;
    --on_brand_primary: #FFFFFF;
    --on_brand_secondary: #FFFFFF;

    --bg_nav: #0E1621;
    --bg_nav_primary: #111A24;
    --bg_nav_secondary: #17212B;
    --bg_bottom_standard: #0E1621;
    --bg_bottom_light: #17212B;
    --bg_middle_standard: #111A24;
    --bg_middle_light: #17212B;
    --bg_middle_primary: #17212B;
    --bg_top_standard: #17212B;
    --bg_top_light: #232E3C;
    --bg_white: #17212B;
    --bg_grey_standard: #121B24;
    --bg_gray_standard: #121B24;
    --bg_list: #17212B;
    --bg_hover: #202B36;
    --bg_press: #151E27;

    --fill_light_primary: #242F3D;
    --fill_light_secondary: #1C2733;
    --fill_standard_primary: #3E546A;
    --fill_standard_secondary: rgba(255, 255, 255, 0.06);

    --text_primary: #F5F5F5;
    --text_primary_light: #E2EAF2;
    --text_secondary: #A6B5C4;
    --text_secondary_01: #8A9BAE;
    --text_secondary_02: #7F91A4;
    --text_tertiary: #6C7883;
    --on_bg_text: #A6B5C4;
    --text_white: #FFFFFF;
    --text_link: #6AB2F2;

    --icon_primary: #C4D1DF;
    --icon_secondary: #7F91A4;
    --icon_secondary_01: #6C7883;
    --icon_tertiary: #5B6B7C;
    --icon_white: #FFFFFF;

    --border_standard: #101921;
    --border_dark: #0B121B;
    --border_primary: 1px solid #101921;
    --border_secondary: 1px solid rgba(255, 255, 255, 0.08);
    --border_light: #202B36;

    --overlay_hover: rgba(255, 255, 255, 0.06);
    --overlay_pressed: rgba(0, 0, 0, 0.26);
    --overlay_active: rgba(82, 136, 193, 0.18);
    --overlay_hover_brand: #4A7EB5;
    --overlay_pressed_brand: #3E6E9E;
    --overlay_active_brand: #5288C1;

    --bubble_host: #2B5278;
    --bubble_host_1: #2B5278;
    --bubble_host_2: #2B5278;
    --host_bubble_bg_css_value: #2B5278;
    --on_bubble_host_text: #F5F5F5;
    --bubble_guest: #182533;
    --bubble_guest_text: #F5F5F5;

    --feedback_success: #5BC46E;
    --feedback_warning: #F2C94C;
    --feedback_error: #E55353;

    --shadow_card_rest: 0 1px 2px rgba(0, 0, 0, 0.30);
    --shadow_tooltip: 0 4px 12px rgba(0, 0, 0, 0.38);
    --shadow_flyout: 0 6px 20px rgba(0, 0, 0, 0.45);
    --shadow_bg_top: 0 4px 16px rgba(0, 0, 0, 0.38);
    --shadow_bg_middle_primary: 0 10px 30px rgba(0, 0, 0, 0.50);
    --shadow_bg_middle_secondary: 0 6px 18px rgba(0, 0, 0, 0.40);

    --nt_brand_standard_2_overlay_hover_brand_2_mix: #4A7EB5;
    --nt_brand_standard_2_overlay_pressed_brand_2_mix: #3E6E9E;
    --nt_feedback_error_2_overlay_hover_brand_2_mix: #D64545;
    --nt_feedback_error_2_overlay_pressed_brand_2_mix: #BC3636;
    --nt_bg_white_2_95_2_alpha: rgba(23, 33, 43, 0.96);
    --nt_bg_bottom_light_2_overlay_hover_2_mix: #202B36;
    --nt_bg_bottom_light_2_overlay_pressed_2_mix: #151E27;
    --nt_bg_top_light_2_overlay_hover_2_mix: #273442;
    --nt_bg_top_light_2_overlay_pressed_2_mix: #17212B;
    --nt_bg_nav_2_60_2_alpha: rgba(14, 22, 33, 0.95);
    --nt_bg_nav_secondary_2_60_2_alpha: rgba(23, 33, 43, 0.96);
    --nt_bg_bottom_standard_2_50_2_alpha: #0E1621;
    --nt_text_primary_2_60_2_alpha: rgba(245, 245, 245, 0.68);

    --tag_gray_bg: rgba(255, 255, 255, 0.08);
    --tag_gray_text: #C4D1DF;
    --tag_blue_bg: rgba(106, 178, 242, 0.18);
    --tag_blue_text: #8AC4F7;
    --tag_orange_bg: rgba(242, 201, 76, 0.18);
    --tag_orange_text: #F2C94C;

    --text-primary: #F5F5F5;
    --text-primary-light: #E2EAF2;
    --text-secondary-01: #8A9BAE;
    --text-secondary-02: #7F91A4;
    --text-link: #6AB2F2;

    /* CloverNT 设置面板覆写变量 */
    --clovernt-radius-card: 10px;
    --clovernt-radius-control: 8px;
    --clovernt-radius-pill: 999px;
    --clovernt-radius-toast: 10px;
    --clovernt-radius-badge: 999px;
    --clovernt-ok-bg: rgba(91, 196, 110, 0.20);
    --clovernt-warn-bg: rgba(242, 201, 76, 0.18);
    --clovernt-error-bg: rgba(229, 83, 83, 0.22);`;
}

/**
 * 生成 Telegram Desktop 全局语义 Token、圆角与排版基础 CSS。
 * @param {import('../../shared/defaults.js').DEFAULT_CONFIG} config
 * @param {{ wallpaperDataUrl?: string }} [runtimeCtx]
 * @returns {string}
 */
export function buildTokensCss(config, runtimeCtx = {}) {
    if (!config.enabled) return '';

    const avatarRadius = config.avatarShape === 'rounded' ? '8px' : '50%';
    const bubbleRadius = Number.isFinite(Number(config.bubbleCornerRadius))
        ? Math.max(0, Math.min(18, Math.round(Number(config.bubbleCornerRadius))))
        : 13;
    const tailRadius = Math.min(4, bubbleRadius);
    const msgFontSize = Number.isFinite(Number(config.messageFontSize))
        ? Math.max(12, Math.min(20, Math.round(Number(config.messageFontSize))))
        : 14;
    const glassBlur = Number.isFinite(Number(config.wallpaperGlassBlur))
        ? Math.max(6, Math.min(32, Math.round(Number(config.wallpaperGlassBlur))))
        : 18;
    const wallpaperMode = config.wallpaperMode || (config.chatBackground === 'pattern' ? 'pattern' : 'solid');
    const usePattern = wallpaperMode === 'pattern';
    const customAccent = config.accentColor && config.accentColor !== 'default' ? config.accentColor : '';
    const wallpaperDataUrl = runtimeCtx?.wallpaperDataUrl || '';
    const fontUi =
        "'Segoe UI', 'PingFang SC', 'Microsoft YaHei UI', 'Microsoft YaHei', system-ui, -apple-system, sans-serif";

    const commonVars = `
html body,
html body.q-theme-tokens-light,
html body.q-theme-tokens-dark {
    --tg-font-ui: ${fontUi};
    --tg-avatar-radius: ${avatarRadius};
    --tg-bubble-radius: ${bubbleRadius}px;
    --tg-bubble-tail-radius: ${tailRadius}px;
    --tg-msg-font-size: ${msgFontSize}px;
    --tg-glass-blur: ${glassBlur}px;
    --tg-card-radius: 10px;
    --tg-control-radius: 8px;
    --tg-pill-radius: 999px;
    --tg-list-item-radius: 10px;
    --tg-topbar-height: 28px;
    --tg-header-height: 54px;
    --tg-sidebar-width: 72px;
    --tg-reading-max-width: 920px;
    --tg-transition-fast: 120ms ease;
    --tg-transition-normal: 140ms ease;
    /* 桥接 ChatFolders 公开覆写变量，统一侧栏分组轨与筛选列表圆角、边距与透明底壳 */
    --clover-cf-rail-bg: transparent;
    --clover-cf-row-radius: 10px;
    --clover-cf-row-margin: 2px 6px;
    --clover-cf-control-radius: 8px;
    --clover-cf-modal-radius: 12px;
}`;

    const buildFullPresetBlock = (preset) => {
        const isDark = preset !== 'day';
        return (
            buildPresetVarBlock(preset, usePattern) +
            (customAccent ? buildAccentOverrideVars(customAccent, isDark) : '') +
            buildWallpaperOverrideVars(config, isDark, wallpaperDataUrl)
        );
    };

    let themeRules = '';
    if (config.themePreset === 'day') {
        themeRules = `
html body,
html body[q-theme],
html body.q-theme-tokens-light,
html body.q-theme-tokens-dark {
${buildFullPresetBlock('day')}
}`;
    } else if (config.themePreset === 'night') {
        themeRules = `
html body,
html body[q-theme],
html body.q-theme-tokens-light,
html body.q-theme-tokens-dark {
${buildFullPresetBlock('night')}
}`;
    } else if (config.themePreset === 'tinted') {
        themeRules = `
html body,
html body[q-theme],
html body.q-theme-tokens-light,
html body.q-theme-tokens-dark {
${buildFullPresetBlock('tinted')}
}`;
    } else {
        themeRules = `
html body:not([q-theme="dark"]):not(.q-theme-tokens-dark),
html body[q-theme="light"],
html body.q-theme-tokens-light {
${buildFullPresetBlock('day')}
}
html body[q-theme="dark"],
html body.q-theme-tokens-dark {
${buildFullPresetBlock('night')}
}`;
    }

    const baseTypography = `
html body {
    font-family: var(--tg-font-ui);
    -webkit-font-smoothing: antialiased;
}
::selection {
    background-color: var(--tg-accent-soft);
}
`;

    return `${commonVars}\n${themeRules}\n${baseTypography}`;
}
