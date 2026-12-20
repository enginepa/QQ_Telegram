/*
 * Copyright (c) 2026 Engine
 * MIT License
 */

export const PLUGIN_ID = 'QQ_Telegram';
export const CONFIG_CHANNEL = 'qq-telegram:config-sync';

export const PLUGIN_META = Object.freeze({
    pluginName: PLUGIN_ID,
    pluginAuthor: 'Engine',
    version: '1.1.0',
    licenseName: 'MIT License',
    repoUrl: 'https://github.com/enginepa/QQ_Telegram',
    designOrigin: 'Telegram Desktop (tdesktop)',
});

export const THEME_PRESETS = ['auto', 'day', 'night', 'tinted'];
export const AVATAR_SHAPES = ['circle', 'rounded'];
export const CHAT_BACKGROUNDS = ['solid', 'pattern'];
export const WALLPAPER_MODES = ['solid', 'gradient', 'pattern', 'image'];
export const LIST_DENSITIES = ['compact', 'comfortable'];
export const CHAT_LIST_MODES = ['expanded', 'compact', 'hidden'];
export const OUTGOING_CHECKMARK_STYLES = ['off', 'single', 'double'];
export const DWM_MATERIALS = ['tabbed', 'mica', 'acrylic'];
export const SURFACE_MODES_ALL = ['solid', 'glass', 'dwm'];
export const SURFACE_MODES_SHELL = ['solid', 'dwm'];
export const SURFACE_MODES_CANVAS = ['solid', 'dwm'];

export const ACCENT_PRESETS = Object.freeze([
    { id: 'default', label: '默认蓝', hex: '#3390EC' },
    { id: '#2AABEE', label: '天蓝', hex: '#2AABEE' },
    { id: '#4FAE4E', label: '森林绿', hex: '#4FAE4E' },
    { id: '#E53935', label: '绯红', hex: '#E53935' },
    { id: '#EA8C1E', label: '琥珀橙', hex: '#EA8C1E' },
    { id: '#8B5CF6', label: '紫罗兰', hex: '#8B5CF6' },
    { id: '#E04E8A', label: '玫红', hex: '#E04E8A' },
    { id: '#16A394', label: '青碧', hex: '#16A394' },
]);

export const WALLPAPER_GRADIENTS = Object.freeze({
    ocean: {
        label: '海风蓝绿',
        day: 'linear-gradient(135deg, #D9EAF7 0%, #CEE5DF 50%, #DDE9F5 100%)',
        night: 'linear-gradient(135deg, #0D1B2A 0%, #162B3A 50%, #0F202E 100%)',
    },
    forest: {
        label: '苔原浅绿',
        day: 'linear-gradient(135deg, #DBECD8 0%, #C7E0C9 50%, #E3EED7 100%)',
        night: 'linear-gradient(135deg, #10201A 0%, #193026 50%, #111F1B 100%)',
    },
    sunset: {
        label: '暮光暖杏',
        day: 'linear-gradient(135deg, #F5E1D3 0%, #ECD7E5 50%, #F3E6D8 100%)',
        night: 'linear-gradient(135deg, #241922 0%, #302029 50%, #1D1824 100%)',
    },
    lavender: {
        label: '雾紫微光',
        day: 'linear-gradient(135deg, #E2E0F6 0%, #D7E5F5 50%, #EBE3F5 100%)',
        night: 'linear-gradient(135deg, #171628 0%, #23213B 50%, #161B2E 100%)',
    },
    slate: {
        label: '冷灰石板',
        day: 'linear-gradient(135deg, #E4E8EE 0%, #D8E0E8 50%, #EAECEF 100%)',
        night: 'linear-gradient(135deg, #12171E 0%, #1D2530 50%, #141B24 100%)',
    },
});

export const WALLPAPER_GRADIENT_IDS = Object.freeze(Object.keys(WALLPAPER_GRADIENTS));

export const DRAWER_ITEM_DEFS = Object.freeze([
    { id: 'chat', label: '所有消息', note: '左侧栏显示时自动去重' },
    { id: 'contacts', label: '联系人', note: '左侧栏显示时自动去重' },
    { id: 'guild', label: '腾讯频道', note: '左侧栏显示时自动去重' },
    { id: 'saved', label: '收藏' },
    { id: 'files', label: '文件' },
    { id: 'history', label: '聊天记录管理' },
    { id: 'folders', label: '管理聊天分组', note: '安装分组插件时显示' },
    { id: 'qzone', label: 'QQ 空间', note: '左侧栏显示时自动去重' },
    { id: 'settings', label: '设置' },
    { id: 'lock', label: '锁定' },
    { id: 'night', label: '夜间模式开关' },
]);

export const DEFAULT_DRAWER_ORDER = Object.freeze(DRAWER_ITEM_DEFS.map((item) => item.id));
const DRAWER_ID_SET = new Set(DEFAULT_DRAWER_ORDER);

const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;

export const DEFAULT_CONFIG = Object.freeze({
    enabled: true,
    themePreset: 'auto',
    accentColor: 'default',
    avatarShape: 'circle',
    chatBackground: 'solid',
    wallpaperMode: 'solid',
    wallpaperColor: '',
    wallpaperGradient: 'ocean',
    wallpaperImagePath: '',
    wallpaperTile: false,
    wallpaperBlur: 0,
    wallpaperNightDarken: 35,
    bubbleCornerRadius: 13,
    messageFontSize: 14,
    listDensity: 'compact',
    chatListMode: 'expanded',
    slimTopbar: true,
    compactComposer: true,
    centeredReadingColumn: false,
    hideSelfAvatar: true,
    hideGroupSidePanel: true,
    compactSidebarFolders: true,
    overridePersonalizationBubble: false,
    hideNativeConflictingSettings: true,
    tgInlineBubbleMeta: true,
    outgoingCheckmarkStyle: 'off',
    tgSideDrawer: true,
    drawerOrder: DEFAULT_DRAWER_ORDER,
    drawerHidden: Object.freeze([]),
    tgHeaderEnhance: true,
    tgComposerAndShortcuts: true,
    controlsStyle: true,
    sidebarStyle: true,
    recentListStyle: true,
    chatBubbleStyle: true,
    profileAndContactsStyle: true,
    mediaAndDialogsStyle: true,
    settingsStyle: true,
    loginWindowStyle: true,
    denoisePendantsAndTitles: true,
    denoiseVipBadges: true,
    denoiseCardsAndPromos: true,
    experimentalBackdropEnabled: false,
    experimentalDwmMaterial: 'tabbed',
    wallpaperGlassBlur: 18,
    surfaceShell: 'dwm',
    surfaceSearch: 'dwm',
    surfaceList: 'dwm',
    surfaceChatHeader: 'solid',
    surfaceChatCanvas: 'solid',
    surfaceComposer: 'solid',
});

const BOOLEAN_KEYS = [
    'enabled',
    'wallpaperTile',
    'slimTopbar',
    'compactComposer',
    'centeredReadingColumn',
    'hideSelfAvatar',
    'hideGroupSidePanel',
    'compactSidebarFolders',
    'overridePersonalizationBubble',
    'hideNativeConflictingSettings',
    'tgInlineBubbleMeta',
    'tgSideDrawer',
    'tgHeaderEnhance',
    'tgComposerAndShortcuts',
    'controlsStyle',
    'sidebarStyle',
    'recentListStyle',
    'chatBubbleStyle',
    'profileAndContactsStyle',
    'mediaAndDialogsStyle',
    'settingsStyle',
    'loginWindowStyle',
    'denoisePendantsAndTitles',
    'denoiseVipBadges',
    'denoiseCardsAndPromos',
    'experimentalBackdropEnabled',
];

function clampNumber(value, min, max) {
    const num = Number(value);
    if (!Number.isFinite(num)) return null;
    return Math.min(max, Math.max(min, Math.round(num)));
}

function sanitizeDrawerOrder(rawOrder) {
    if (!Array.isArray(rawOrder)) return null;
    const seen = new Set();
    const out = [];
    for (const id of rawOrder) {
        if (typeof id === 'string' && DRAWER_ID_SET.has(id) && !seen.has(id)) {
            seen.add(id);
            out.push(id);
        }
    }
    for (const id of DEFAULT_DRAWER_ORDER) {
        if (!seen.has(id)) out.push(id);
    }
    return out;
}

function sanitizeDrawerHidden(rawHidden) {
    if (!Array.isArray(rawHidden)) return null;
    const seen = new Set();
    const out = [];
    for (const id of rawHidden) {
        if (typeof id === 'string' && DRAWER_ID_SET.has(id) && !seen.has(id)) {
            seen.add(id);
            out.push(id);
        }
    }
    return out;
}

/**
 * 规范化并校验局部配置补丁，过滤非法字段与越界值。
 * @param {unknown} rawPatch
 * @returns {Partial<typeof DEFAULT_CONFIG>}
 */
export function sanitizeConfigPatch(rawPatch) {
    if (!rawPatch || typeof rawPatch !== 'object') {
        return {};
    }

    const patch = {};

    for (const key of BOOLEAN_KEYS) {
        if (typeof rawPatch[key] === 'boolean') {
            patch[key] = rawPatch[key];
        }
    }

    // 兼容 v1.0.2 旧字段平滑迁移
    if (patch.experimentalBackdropEnabled === undefined && typeof rawPatch.experimentalDwmEnabled === 'boolean') {
        patch.experimentalBackdropEnabled = rawPatch.experimentalDwmEnabled;
    }

    if (THEME_PRESETS.includes(rawPatch.themePreset)) {
        patch.themePreset = rawPatch.themePreset;
    }

    if (rawPatch.accentColor === 'default' || (typeof rawPatch.accentColor === 'string' && HEX_COLOR_RE.test(rawPatch.accentColor.trim()))) {
        patch.accentColor = rawPatch.accentColor === 'default' ? 'default' : rawPatch.accentColor.trim().toUpperCase();
    }

    if (AVATAR_SHAPES.includes(rawPatch.avatarShape)) {
        patch.avatarShape = rawPatch.avatarShape;
    }

    if (CHAT_BACKGROUNDS.includes(rawPatch.chatBackground)) {
        patch.chatBackground = rawPatch.chatBackground;
    }

    if (WALLPAPER_MODES.includes(rawPatch.wallpaperMode)) {
        patch.wallpaperMode = rawPatch.wallpaperMode;
    } else if (patch.chatBackground && rawPatch.wallpaperMode === undefined) {
        patch.wallpaperMode = patch.chatBackground;
    }

    if (typeof rawPatch.wallpaperColor === 'string') {
        const trimmed = rawPatch.wallpaperColor.trim();
        if (trimmed === '' || HEX_COLOR_RE.test(trimmed)) {
            patch.wallpaperColor = trimmed ? trimmed.toUpperCase() : '';
        }
    }

    if (WALLPAPER_GRADIENT_IDS.includes(rawPatch.wallpaperGradient)) {
        patch.wallpaperGradient = rawPatch.wallpaperGradient;
    }

    if (typeof rawPatch.wallpaperImagePath === 'string') {
        patch.wallpaperImagePath = rawPatch.wallpaperImagePath.trim().slice(0, 1024);
    }

    const blurVal = clampNumber(rawPatch.wallpaperBlur, 0, 20);
    if (blurVal !== null) patch.wallpaperBlur = blurVal;

    const darkenVal = clampNumber(rawPatch.wallpaperNightDarken, 0, 80);
    if (darkenVal !== null) patch.wallpaperNightDarken = darkenVal;

    const glassBlurVal = clampNumber(rawPatch.wallpaperGlassBlur, 6, 32);
    if (glassBlurVal !== null) patch.wallpaperGlassBlur = glassBlurVal;

    const radiusVal = clampNumber(rawPatch.bubbleCornerRadius, 0, 18);
    if (radiusVal !== null) patch.bubbleCornerRadius = radiusVal;

    const fontVal = clampNumber(rawPatch.messageFontSize, 12, 20);
    if (fontVal !== null) patch.messageFontSize = fontVal;

    if (LIST_DENSITIES.includes(rawPatch.listDensity)) {
        patch.listDensity = rawPatch.listDensity;
    }

    if (CHAT_LIST_MODES.includes(rawPatch.chatListMode)) {
        patch.chatListMode = rawPatch.chatListMode;
    }

    if (OUTGOING_CHECKMARK_STYLES.includes(rawPatch.outgoingCheckmarkStyle)) {
        patch.outgoingCheckmarkStyle = rawPatch.outgoingCheckmarkStyle;
    }

    if (DWM_MATERIALS.includes(rawPatch.experimentalDwmMaterial)) {
        patch.experimentalDwmMaterial = rawPatch.experimentalDwmMaterial;
    }

    if (SURFACE_MODES_SHELL.includes(rawPatch.surfaceShell)) {
        patch.surfaceShell = rawPatch.surfaceShell;
    } else if (typeof rawPatch.dwmZoneShell === 'boolean') {
        patch.surfaceShell = rawPatch.dwmZoneShell ? 'dwm' : 'solid';
    }

    if (SURFACE_MODES_ALL.includes(rawPatch.surfaceSearch)) {
        patch.surfaceSearch = rawPatch.surfaceSearch;
    } else if (typeof rawPatch.dwmZoneSearch === 'boolean') {
        patch.surfaceSearch = rawPatch.dwmZoneSearch ? 'dwm' : 'solid';
    }

    if (SURFACE_MODES_ALL.includes(rawPatch.surfaceList)) {
        patch.surfaceList = rawPatch.surfaceList;
    } else if (typeof rawPatch.dwmZoneList === 'boolean') {
        patch.surfaceList = rawPatch.dwmZoneList ? 'dwm' : 'solid';
    }

    if (SURFACE_MODES_ALL.includes(rawPatch.surfaceChatHeader)) {
        patch.surfaceChatHeader = rawPatch.surfaceChatHeader;
    } else if (typeof rawPatch.dwmZoneChatHeader === 'boolean') {
        patch.surfaceChatHeader = rawPatch.dwmZoneChatHeader ? 'dwm' : 'solid';
    }

    if (SURFACE_MODES_CANVAS.includes(rawPatch.surfaceChatCanvas)) {
        patch.surfaceChatCanvas = rawPatch.surfaceChatCanvas;
    } else if (typeof rawPatch.dwmZoneChatCanvas === 'boolean') {
        patch.surfaceChatCanvas = rawPatch.dwmZoneChatCanvas ? 'dwm' : 'solid';
    }

    if (SURFACE_MODES_ALL.includes(rawPatch.surfaceComposer)) {
        patch.surfaceComposer = rawPatch.surfaceComposer;
    } else if (typeof rawPatch.dwmZoneComposer === 'boolean') {
        patch.surfaceComposer = rawPatch.dwmZoneComposer ? 'dwm' : 'solid';
    }

    const order = sanitizeDrawerOrder(rawPatch.drawerOrder);
    if (order) patch.drawerOrder = order;

    const hidden = sanitizeDrawerHidden(rawPatch.drawerHidden);
    if (hidden) patch.drawerHidden = hidden;

    return patch;
}

/**
 * 合并原始配置对象与默认值，保证所有键类型合法。
 * @param {unknown} rawConfig
 * @returns {typeof DEFAULT_CONFIG}
 */
export function normalizeConfig(rawConfig) {
    const merged = {
        ...DEFAULT_CONFIG,
        ...sanitizeConfigPatch(rawConfig),
    };
    return {
        ...merged,
        drawerOrder: [...(merged.drawerOrder || DEFAULT_DRAWER_ORDER)],
        drawerHidden: [...(merged.drawerHidden || [])],
    };
}
