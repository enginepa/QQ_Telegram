/*
 * Copyright (c) 2026 Engine
 * MIT License
 */

export const PLUGIN_ID = 'QQ_Telegram';
export const CONFIG_CHANNEL = 'qq-telegram:config-sync';

export const PLUGIN_META = Object.freeze({
    pluginName: PLUGIN_ID,
    pluginAuthor: 'Engine',
    version: '0.2.1',
    licenseName: 'MIT License',
    repoUrl: 'https://github.com/enginepa/QQ_Telegram',
    designOrigin: 'Telegram Desktop (tdesktop)',
});

export const THEME_PRESETS = ['auto', 'day', 'night', 'tinted'];
export const AVATAR_SHAPES = ['circle', 'rounded'];
export const CHAT_BACKGROUNDS = ['solid', 'pattern'];
export const LIST_DENSITIES = ['compact', 'comfortable'];
export const OUTGOING_CHECKMARK_STYLES = ['off', 'single', 'double'];

export const DEFAULT_CONFIG = Object.freeze({
    enabled: true,
    themePreset: 'auto',
    avatarShape: 'circle',
    chatBackground: 'solid',
    listDensity: 'compact',
    slimTopbar: true,
    compactComposer: true,
    centeredReadingColumn: false,
    hideSelfAvatar: true,
    hideGroupSidePanel: true,
    compactSidebarFolders: true,
    overridePersonalizationBubble: false,
    tgInlineBubbleMeta: true,
    outgoingCheckmarkStyle: 'off',
    tgSideDrawer: true,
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
});

const BOOLEAN_KEYS = [
    'enabled',
    'slimTopbar',
    'compactComposer',
    'centeredReadingColumn',
    'hideSelfAvatar',
    'hideGroupSidePanel',
    'compactSidebarFolders',
    'overridePersonalizationBubble',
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
];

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

    if (THEME_PRESETS.includes(rawPatch.themePreset)) {
        patch.themePreset = rawPatch.themePreset;
    }

    if (AVATAR_SHAPES.includes(rawPatch.avatarShape)) {
        patch.avatarShape = rawPatch.avatarShape;
    }

    if (CHAT_BACKGROUNDS.includes(rawPatch.chatBackground)) {
        patch.chatBackground = rawPatch.chatBackground;
    }

    if (LIST_DENSITIES.includes(rawPatch.listDensity)) {
        patch.listDensity = rawPatch.listDensity;
    }

    if (OUTGOING_CHECKMARK_STYLES.includes(rawPatch.outgoingCheckmarkStyle)) {
        patch.outgoingCheckmarkStyle = rawPatch.outgoingCheckmarkStyle;
    }

    return patch;
}

/**
 * 合并原始配置对象与默认值，保证所有键类型合法。
 * @param {unknown} rawConfig
 * @returns {typeof DEFAULT_CONFIG}
 */
export function normalizeConfig(rawConfig) {
    return {
        ...DEFAULT_CONFIG,
        ...sanitizeConfigPatch(rawConfig),
    };
}
