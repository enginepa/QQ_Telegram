/*
 * Copyright (c) 2026 Engine
 * MIT License
 */

import { ui } from 'clover:renderer';
import {
    ACCENT_PRESETS,
    DEFAULT_DRAWER_ORDER,
    DRAWER_ITEM_DEFS,
    PLUGIN_ID,
    PLUGIN_META,
    WALLPAPER_GRADIENTS,
    sanitizeConfigPatch,
} from '../shared/defaults.js';

const DRAWER_DEF_MAP = new Map(DRAWER_ITEM_DEFS.map((item) => [item.id, item]));

const NATIVE_SETTING_SHORTCUTS = Object.freeze([
    { nav: '通用', section: '界面模式', title: '界面模式', desc: '切换效率模式（双栏）与经典模式（单栏）' },
    { nav: '通用', section: '聊天', title: '聊天行为', desc: '发送快捷键、双击打开独立窗口、表情推荐与“/”指令' },
    { nav: '通用', section: '字体大小', title: '系统字体大小', desc: '调整 QQ 全局界面缩放（小 / 标准 / 大）' },
    { nav: '通用', section: '文件', title: '文件与查看器', desc: '闪传悬浮窗、内置本地/在线文档查看器' },
    { nav: '通用', section: '截图和录屏', title: '截图和录屏', desc: '自动保存截图/录屏与更改本地存储路径' },
    { nav: '通用', section: '主面板', title: '主面板与托盘', desc: '贴边自动隐藏、任务栏图标与关闭窗口行为' },
    { nav: '快捷键', section: '', title: '全局快捷键', desc: '提取消息、截图、录屏与快速搜索热键' },
    { nav: '消息通知', section: '', title: '消息通知', desc: '新消息提醒、提示音与托盘闪动' },
    { nav: '存储管理', section: '', title: '存储管理', desc: '聊天记录存储目录与缓存清理' },
]);

function createTgButton(text, variant, onClick) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `qq-tg-btn qq-tg-btn--${variant}`;
    btn.textContent = text;
    btn.addEventListener('click', onClick);
    return btn;
}

function createMetaRow(label, valueNodeOrText) {
    const item = document.createElement('div');
    item.className = 'qq-tg-meta__item';

    const labelEl = document.createElement('span');
    labelEl.className = 'qq-tg-meta__label';
    labelEl.textContent = label;

    const valueEl = document.createElement('span');
    valueEl.className = 'qq-tg-meta__value';
    if (typeof valueNodeOrText === 'string') {
        valueEl.textContent = valueNodeOrText;
    } else {
        valueEl.append(valueNodeOrText);
    }

    item.append(labelEl, valueEl);
    return item;
}

function createPaperPlaneBadge() {
    const badge = document.createElement('div');
    badge.className = 'qq-tg-hero__badge';
    badge.setAttribute('aria-hidden', 'true');
    badge.innerHTML =
        '<svg viewBox="0 0 24 24" width="24" height="24" fill="none">' +
        '<path d="M20.665 3.717L2.935 10.554c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701-.314 4.692c.46 0 .663-.211.921-.46l2.211-2.15 4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.434z" fill="currentColor"/>' +
        '</svg>';
    return badge;
}

function createSliderControl({ min, max, step = 1, value, unit = '', onInput, onCommit }) {
    const wrap = document.createElement('div');
    wrap.className = 'qq-tg-slider-wrap';

    const input = document.createElement('input');
    input.type = 'range';
    input.className = 'qq-tg-slider';
    input.min = String(min);
    input.max = String(max);
    input.step = String(step);
    input.value = String(value);

    const valLabel = document.createElement('span');
    valLabel.className = 'qq-tg-slider-val';
    valLabel.textContent = `${value}${unit}`;

    input.addEventListener('input', () => {
        const num = Number(input.value);
        valLabel.textContent = `${num}${unit}`;
        onInput?.(num);
    });
    input.addEventListener('change', () => {
        onCommit?.(Number(input.value));
    });

    wrap.append(input, valLabel);
    return { wrap, input, valLabel };
}

function jumpToNativeSetting(navText, sectionTitle) {
    const navItems = Array.from(document.querySelectorAll('.setting-tab .nav-bar .nav-item'));
    const targetNav = navItems.find((el) => {
        const name = (el.querySelector('.name')?.textContent || el.textContent || '').trim();
        return name === navText;
    });
    if (!(targetNav instanceof HTMLElement)) {
        ui.toast(`未找到原生设置项「${navText}」`, 'error');
        return;
    }
    targetNav.click();
    if (!sectionTitle) return;

    let tries = 0;
    const scrollToSection = () => {
        const titles = Array.from(document.querySelectorAll('.setting-main .setting-item-title'));
        const hit = titles.find((el) => (el.textContent || '').trim() === sectionTitle);
        if (hit instanceof HTMLElement) {
            hit.scrollIntoView({ behavior: 'smooth', block: 'start' });
            return;
        }
        tries += 1;
        if (tries < 20) {
            requestAnimationFrame(scrollToSection);
        }
    };
    requestAnimationFrame(scrollToSection);
}

function resolvePreviewPalette(cfg, wallpaperDataUrl) {
    const isDark =
        cfg.themePreset === 'night' ||
        cfg.themePreset === 'tinted' ||
        (cfg.themePreset === 'auto' &&
            (document.documentElement?.getAttribute('data-ct-theme') === 'dark' ||
                document.body?.getAttribute('q-theme') === 'dark'));
    const isTinted = cfg.themePreset === 'tinted';
    const accent = cfg.accentColor && cfg.accentColor !== 'default' ? cfg.accentColor : isDark ? '#5EB5F7' : '#3390EC';
    const mode = cfg.wallpaperMode || (cfg.chatBackground === 'pattern' ? 'pattern' : 'solid');

    let bgColor = isTinted ? '#141D26' : isDark ? '#0E1621' : '#E6EBEF';
    if (cfg.wallpaperColor && (mode === 'solid' || mode === 'pattern')) {
        bgColor = cfg.wallpaperColor;
    }

    let bgImage = 'none';
    let bgSize = 'auto';
    let bgRepeat = 'repeat';
    let blurPx = 0;
    let darkenAlpha = 0;

    if (mode === 'image' && wallpaperDataUrl) {
        bgImage = `url("${wallpaperDataUrl.replace(/"/g, '%22')}")`;
        bgSize = cfg.wallpaperTile ? 'auto' : 'cover';
        bgRepeat = cfg.wallpaperTile ? 'repeat' : 'no-repeat';
        blurPx = Number(cfg.wallpaperBlur) || 0;
        darkenAlpha = isDark ? (Number(cfg.wallpaperNightDarken) || 0) / 100 : 0;
    } else if (mode === 'gradient') {
        const grad = WALLPAPER_GRADIENTS[cfg.wallpaperGradient] || WALLPAPER_GRADIENTS.ocean;
        bgImage = isDark ? grad.night : grad.day;
        bgSize = 'cover';
        bgRepeat = 'no-repeat';
    } else if (mode === 'pattern') {
        bgImage = isDark
            ? 'radial-gradient(rgba(138,164,189,0.16) 1.5px, transparent 1.5px)'
            : 'radial-gradient(rgba(112,133,153,0.18) 1.5px, transparent 1.5px)';
        bgSize = '18px 18px';
        bgRepeat = 'repeat';
    }

    return {
        isDark,
        accent,
        bgColor,
        bgImage,
        bgSize,
        bgRepeat,
        blurPx,
        darkenAlpha,
        otherBg: isTinted ? '#1E2C3A' : isDark ? '#182533' : '#FFFFFF',
        otherText: isDark ? '#F5F5F5' : '#141B22',
        otherMeta: isDark ? '#708499' : '#999999',
        selfBg:
            cfg.accentColor && cfg.accentColor !== 'default'
                ? isDark
                    ? `color-mix(in srgb, ${accent} 44%, #0E1621)`
                    : `color-mix(in srgb, ${accent} 16%, #FFFFFF)`
                : isTinted
                  ? '#2E567B'
                  : isDark
                    ? '#2B5278'
                    : '#EFFDDE',
        selfText: isDark ? '#F5F5F5' : '#141B22',
        selfMeta: isDark ? '#98B7D4' : '#5FAE5B',
        pillBg: isDark ? 'rgba(28, 41, 56, 0.78)' : 'rgba(114, 134, 152, 0.42)',
        radius: Number.isFinite(Number(cfg.bubbleCornerRadius)) ? Number(cfg.bubbleCornerRadius) : 13,
        fontSize: Number.isFinite(Number(cfg.messageFontSize)) ? Number(cfg.messageFontSize) : 14,
        avatarRadius: cfg.avatarShape === 'rounded' ? '8px' : '50%',
    };
}

function createPreviewCanvas(initialCfg, wallpaperState) {
    const root = document.createElement('div');
    root.className = 'qq-tg-preview';

    const bgEl = document.createElement('div');
    bgEl.className = 'qq-tg-preview__bg';

    const scrimEl = document.createElement('div');
    scrimEl.className = 'qq-tg-preview__scrim';

    const dateEl = document.createElement('div');
    dateEl.className = 'qq-tg-preview__date';
    dateEl.textContent = '今天';

    const incomingRow = document.createElement('div');
    incomingRow.className = 'qq-tg-preview__row';

    const avatarEl = document.createElement('div');
    avatarEl.className = 'qq-tg-preview__avatar';
    avatarEl.textContent = 'T';

    const incomingBubble = document.createElement('div');
    incomingBubble.className = 'qq-tg-preview__bubble';

    const senderEl = document.createElement('div');
    senderEl.className = 'qq-tg-preview__sender';
    senderEl.textContent = 'Telegram Desktop';

    const incomingBody = document.createElement('div');
    incomingBody.className = 'qq-tg-preview__body';
    const incomingText = document.createElement('span');
    incomingText.textContent = '单层时间胶囊、壁纸模糊与圆角字号均支持实时预览。';
    const incomingMeta = document.createElement('span');
    incomingMeta.className = 'qq-tg-preview__meta';
    incomingMeta.textContent = '09:41';
    incomingBody.append(incomingText, incomingMeta);
    incomingBubble.append(senderEl, incomingBody);
    incomingRow.append(avatarEl, incomingBubble);

    const outgoingRow = document.createElement('div');
    outgoingRow.className = 'qq-tg-preview__row qq-tg-preview__row--self';

    const outgoingBubble = document.createElement('div');
    outgoingBubble.className = 'qq-tg-preview__bubble';

    const replyBox = document.createElement('div');
    replyBox.className = 'qq-tg-preview__reply';
    const replyAuthor = document.createElement('div');
    replyAuthor.className = 'qq-tg-preview__reply-author';
    replyAuthor.textContent = 'Telegram Desktop';
    const replySnippet = document.createElement('div');
    replySnippet.textContent = '单层时间胶囊、壁纸模糊与圆角字号均支持实时预览。';
    replyBox.append(replyAuthor, replySnippet);

    const outgoingBody = document.createElement('div');
    outgoingBody.className = 'qq-tg-preview__body';
    const outgoingText = document.createElement('span');
    outgoingText.textContent = '收到，强调色与主题配置已同步生效。';
    const outgoingMeta = document.createElement('span');
    outgoingMeta.className = 'qq-tg-preview__meta';
    outgoingBody.append(outgoingText, outgoingMeta);
    outgoingBubble.append(replyBox, outgoingBody);
    outgoingRow.append(outgoingBubble);

    root.append(bgEl, scrimEl, dateEl, incomingRow, outgoingRow);

    const sync = (cfg) => {
        const p = resolvePreviewPalette(cfg, wallpaperState?.blobUrl || wallpaperState?.dataUrl || '');
        const tail = Math.min(4, p.radius);

        root.style.backgroundColor = p.bgColor;
        bgEl.style.backgroundColor = p.bgColor;
        bgEl.style.backgroundImage = p.bgImage;
        bgEl.style.backgroundSize = p.bgSize;
        bgEl.style.backgroundRepeat = p.bgRepeat;
        bgEl.style.filter = p.blurPx > 0 ? `blur(${p.blurPx}px)` : 'none';
        scrimEl.style.backgroundColor = p.darkenAlpha > 0 ? `rgba(8, 13, 20, ${p.darkenAlpha})` : 'transparent';

        dateEl.style.backgroundColor = p.pillBg;
        dateEl.style.color = '#FFFFFF';

        avatarEl.style.backgroundColor = p.accent;
        avatarEl.style.borderRadius = p.avatarRadius;

        incomingBubble.style.backgroundColor = p.otherBg;
        incomingBubble.style.color = p.otherText;
        incomingBubble.style.fontSize = `${p.fontSize}px`;
        incomingBubble.style.borderRadius = `${p.radius}px ${p.radius}px ${p.radius}px ${tail}px`;
        senderEl.style.color = p.accent;
        incomingMeta.style.color = p.otherMeta;

        outgoingBubble.style.backgroundColor = p.selfBg;
        outgoingBubble.style.color = p.selfText;
        outgoingBubble.style.fontSize = `${p.fontSize}px`;
        outgoingBubble.style.borderRadius = `${p.radius}px ${p.radius}px ${tail}px ${p.radius}px`;
        replyBox.style.color = p.accent;
        replyBox.style.backgroundColor = p.isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)';
        replySnippet.style.color = p.selfText;
        replySnippet.style.opacity = '0.82';

        outgoingMeta.style.color = p.selfMeta;
        const checkMark =
            cfg.outgoingCheckmarkStyle === 'double'
                ? ' ✓✓'
                : cfg.outgoingCheckmarkStyle === 'single'
                  ? ' ✓'
                  : '';
        outgoingMeta.textContent = `09:42${checkMark}`;
    };

    sync(initialCfg);
    return { root, sync };
}

/**
 * 向 QQ 设置左侧一级导航注册 QQ_Telegram 独立设置页。
 * @returns {() => void} 注销清理函数
 */
export function registerTelegramSettingsPage(configStore, core, wallpaperState) {
    const { group, row, select, tag, toggle } = ui.components;

    return ui.registerSettingsPage({
        id: `${PLUGIN_ID}:settings`,
        plugin: PLUGIN_ID,
        title: 'Telegram 主题',
        description: 'Telegram Desktop (tdesktop) 风格主题、聊天壁纸、主菜单定制与原生设置入口。',
        placement: 'sidebar',
        order: 50,
        async render(container) {
            let disposed = false;
            let isLocalPatch = false;
            let updateBannerFn = null;
            let updatePreviewFn = null;
            let currentRenderCfg = null;

            const [initialCfg, meta] = await Promise.all([
                configStore.load(),
                configStore.getMeta().catch(() => ({ ...PLUGIN_META })),
            ]);

            if (disposed) return;

            const onWallpaperLoaded = () => {
                if (!disposed && currentRenderCfg) {
                    updatePreviewFn?.(currentRenderCfg);
                }
            };
            wallpaperState?.listeners?.add(onWallpaperLoaded);

            const buildUI = (cfg) => {
                currentRenderCfg = cfg;
                container.replaceChildren();

                const pageRoot = document.createElement('div');
                pageRoot.className = 'qq-tg-page';

                // 顶部横幅
                const hero = document.createElement('div');
                hero.className = 'qq-tg-hero';
                hero.append(createPaperPlaneBadge());

                const heroText = document.createElement('div');
                const titleEl = document.createElement('h3');
                titleEl.className = 'qq-tg-hero__title';
                titleEl.textContent = `QQ_Telegram v${PLUGIN_META.version}`;

                const subEl = document.createElement('p');
                subEl.className = 'qq-tg-hero__sub';
                subEl.textContent = 'Telegram Desktop (tdesktop) 风格主题与聊天外观配置';

                heroText.append(titleEl, subEl);
                hero.append(heroText);
                pageRoot.append(hero);

                const banner = document.createElement('div');
                const syncBanner = (stateCfg) => {
                    banner.className = `qq-tg-banner ${stateCfg.enabled ? 'qq-tg-banner--active' : 'qq-tg-banner--paused'}`;
                    banner.textContent = stateCfg.enabled
                        ? '主题已启用，修改会实时同步到主窗口、独立聊天窗与频道。'
                        : '主题已停用，当前显示原生 QQNT 外观。';
                };
                updateBannerFn = syncBanner;
                syncBanner(cfg);
                pageRoot.append(banner);

                // 实时聊天预览画布
                const preview = createPreviewCanvas(cfg, wallpaperState);
                updatePreviewFn = preview.sync;
                pageRoot.append(preview.root);

                const patchAndToast = async (patch, tipText, { rebuild = false } = {}) => {
                    isLocalPatch = true;
                    try {
                        const next = await configStore.patch(patch);
                        currentRenderCfg = next;
                        if (rebuild) {
                            buildUI(next);
                        } else {
                            syncBanner(next);
                            preview.sync(next);
                        }
                        if (tipText) ui.toast(tipText, 'success');
                    } catch (err) {
                        ui.toast(`保存设置失败: ${err?.message ?? String(err)}`, 'error');
                    } finally {
                        isLocalPatch = false;
                    }
                };

                // 1. 聊天主题与配色（复刻 tdesktop Chat Settings）
                const swatchesWrap = document.createElement('div');
                swatchesWrap.className = 'qq-tg-swatches';
                for (const preset of ACCENT_PRESETS) {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = 'qq-tg-swatch';
                    if (cfg.accentColor === preset.id) btn.classList.add('is-active');
                    btn.style.backgroundColor = preset.hex;
                    btn.title = preset.label;
                    btn.addEventListener('click', () =>
                        void patchAndToast({ accentColor: preset.id }, `已切换强调色：${preset.label}`, {
                            rebuild: true,
                        }),
                    );
                    swatchesWrap.append(btn);
                }

                const customAccentInput = document.createElement('input');
                customAccentInput.type = 'color';
                customAccentInput.className = 'qq-tg-color-input';
                customAccentInput.title = '自定义强调色 (HEX)';
                customAccentInput.value =
                    cfg.accentColor && cfg.accentColor !== 'default' ? cfg.accentColor : '#3390EC';
                customAccentInput.addEventListener('input', () => {
                    preview.sync({ ...currentRenderCfg, accentColor: customAccentInput.value.toUpperCase() });
                });
                customAccentInput.addEventListener('change', () =>
                    void patchAndToast(
                        { accentColor: customAccentInput.value.toUpperCase() },
                        '已应用自定义强调色',
                        { rebuild: true },
                    ),
                );
                swatchesWrap.append(customAccentInput);

                const radiusSlider = createSliderControl({
                    min: 0,
                    max: 18,
                    value: cfg.bubbleCornerRadius ?? 13,
                    unit: 'px',
                    onInput: (val) => preview.sync({ ...currentRenderCfg, bubbleCornerRadius: val }),
                    onCommit: (val) => void patchAndToast({ bubbleCornerRadius: val }),
                });

                const fontSlider = createSliderControl({
                    min: 12,
                    max: 20,
                    value: cfg.messageFontSize ?? 14,
                    unit: 'px',
                    onInput: (val) => preview.sync({ ...currentRenderCfg, messageFontSize: val }),
                    onCommit: (val) => void patchAndToast({ messageFontSize: val }),
                });

                pageRoot.append(
                    group('聊天主题与配色', [
                        row({
                            title: ['启用 Telegram 主题 ', tag('实时生效', 'ok')],
                            tip: '关闭后立即撤销全部注入样式并恢复原生 QQ 设置项',
                            tail: toggle({
                                checked: cfg.enabled,
                                onChange: (enabled) =>
                                    void patchAndToast(
                                        { enabled },
                                        enabled ? '已启用 Telegram 主题' : '已停用 Telegram 主题',
                                    ),
                            }),
                        }),
                        row({
                            title: 'tdesktop 配色预设',
                            tip: '跟随 QQ 亮暗模式自动切换，或手动锁定 Day / Night / Tinted',
                            tail: select({
                                value: cfg.themePreset,
                                options: [
                                    { value: 'auto', label: '跟随 QQ 亮暗 (Day / Night)' },
                                    { value: 'day', label: 'Day（经典白 + 浅绿气泡）' },
                                    { value: 'night', label: 'Night（#17212B / #0E1621）' },
                                    { value: 'tinted', label: 'Tinted（经典深蓝灰）' },
                                ],
                                onChange: (themePreset) => void patchAndToast({ themePreset }, '已切换配色预设'),
                            }),
                        }),
                        row({
                            title: '强调色',
                            tip: '同时作用于按钮、选中会话、链接与己方气泡色调',
                            tail: swatchesWrap,
                        }),
                        row({
                            title: '气泡圆角',
                            tip: '调节纯文本消息气泡圆角半径（0px 直角至 18px 大圆角）',
                            tail: radiusSlider.wrap,
                        }),
                        row({
                            title: '消息字号',
                            tip: '独立调整聊天消息正文显示字号（12px–20px）',
                            tail: fontSlider.wrap,
                        }),
                        row({
                            title: '头像形状',
                            tip: '默认经典圆形头像，也可切换为 8px 圆角方形',
                            tail: select({
                                value: cfg.avatarShape,
                                options: [
                                    { value: 'circle', label: '经典圆形 (50%)' },
                                    { value: 'rounded', label: '圆角方形 (8px)' },
                                ],
                                onChange: (avatarShape) => void patchAndToast({ avatarShape }),
                            }),
                        }),
                        row({
                            title: '己方气泡勾号',
                            tip: '样式装饰，不代表对方已读状态（默认关闭）',
                            tail: select({
                                value: cfg.outgoingCheckmarkStyle || 'off',
                                options: [
                                    { value: 'off', label: '关闭（仅显示时间）' },
                                    { value: 'single', label: '单勾 ✓' },
                                    { value: 'double', label: '双勾 ✓✓' },
                                ],
                                onChange: (outgoingCheckmarkStyle) =>
                                    void patchAndToast({ outgoingCheckmarkStyle }),
                            }),
                        }),
                    ]),
                );

                // 2. 聊天壁纸（纯色 / 渐变 / 淡纹 / 本地图片）
                const wallpaperRows = [
                    row({
                        title: '壁纸类型',
                        tip: '支持纯色、预设渐变、Telegram 几何淡纹或本地图片',
                        tail: select({
                            value: cfg.wallpaperMode || 'solid',
                            options: [
                                { value: 'solid', label: '纯色背景' },
                                { value: 'gradient', label: '柔和渐变' },
                                { value: 'pattern', label: 'Telegram 几何淡纹' },
                                { value: 'image', label: '本地图片壁纸' },
                            ],
                            onChange: (wallpaperMode) =>
                                void patchAndToast(
                                    {
                                        wallpaperMode,
                                        chatBackground: wallpaperMode === 'pattern' ? 'pattern' : 'solid',
                                    },
                                    '已切换壁纸类型',
                                    { rebuild: true },
                                ),
                        }),
                    }),
                ];

                if (cfg.wallpaperMode === 'solid' || cfg.wallpaperMode === 'pattern') {
                    const colorRowWrap = document.createElement('div');
                    colorRowWrap.className = 'qq-tg-btn-row';
                    const wpColorInput = document.createElement('input');
                    wpColorInput.type = 'color';
                    wpColorInput.className = 'qq-tg-color-input';
                    wpColorInput.value = cfg.wallpaperColor || '#E6EBEF';
                    wpColorInput.addEventListener('input', () => {
                        preview.sync({ ...currentRenderCfg, wallpaperColor: wpColorInput.value.toUpperCase() });
                    });
                    wpColorInput.addEventListener('change', () =>
                        void patchAndToast({ wallpaperColor: wpColorInput.value.toUpperCase() }),
                    );
                    colorRowWrap.append(
                        wpColorInput,
                        createTgButton('跟随预设', 'secondary', () =>
                            void patchAndToast({ wallpaperColor: '' }, '已恢复预设背景色', { rebuild: true }),
                        ),
                    );
                    wallpaperRows.push(
                        row({
                            title: '自定义背景底色',
                            tip: '留空时自动跟随当前 Day / Night / Tinted 预设底色',
                            tail: colorRowWrap,
                        }),
                    );
                }

                if (cfg.wallpaperMode === 'gradient') {
                    wallpaperRows.push(
                        row({
                            title: '渐变配色方案',
                            tip: '亮暗模式下自动匹配对应对比度渐变',
                            tail: select({
                                value: cfg.wallpaperGradient || 'ocean',
                                options: Object.entries(WALLPAPER_GRADIENTS).map(([value, def]) => ({
                                    value,
                                    label: def.label,
                                })),
                                onChange: (wallpaperGradient) => void patchAndToast({ wallpaperGradient }),
                            }),
                        }),
                    );
                }

                if (cfg.wallpaperMode === 'image') {
                    const imgControls = document.createElement('div');
                    imgControls.className = 'qq-tg-btn-row';
                    if (cfg.wallpaperImagePath) {
                        const pathTip = document.createElement('span');
                        pathTip.className = 'qq-tg-path-tip';
                        pathTip.title = cfg.wallpaperImagePath;
                        pathTip.textContent = cfg.wallpaperImagePath.split(/[\\/]/).pop() || cfg.wallpaperImagePath;
                        imgControls.append(pathTip);
                    }
                    imgControls.append(
                        createTgButton('选择图片', 'secondary', async () => {
                            if (typeof core?.pickLocalImage !== 'function') {
                                ui.toast('当前 ThemeCore 版本不支持本地图片选择，请先重载 ThemeCore', 'error');
                                return;
                            }
                            const res = await core.pickLocalImage();
                            if (res?.canceled) return;
                            if (!res?.ok || !res.filePath) {
                                ui.toast(res?.error || '读取图片失败', 'error');
                                return;
                            }
                            if (wallpaperState && res.dataUrl) {
                                wallpaperState.loadedPath = '';
                                wallpaperState.dataUrl = res.dataUrl;
                            }
                            await patchAndToast(
                                { wallpaperMode: 'image', wallpaperImagePath: res.filePath },
                                '已应用本地壁纸',
                                { rebuild: true },
                            );
                        }),
                    );
                    if (cfg.wallpaperImagePath) {
                        imgControls.append(
                            createTgButton('清除', 'secondary', () =>
                                void patchAndToast({ wallpaperImagePath: '' }, '已清除壁纸图片', { rebuild: true }),
                            ),
                        );
                    }
                    wallpaperRows.push(
                        row({
                            title: '本地壁纸图片',
                            tip: '支持 PNG / JPG / WebP / GIF（单张不超过 12MB）',
                            tail: imgControls,
                        }),
                        row({
                            title: '平铺模式',
                            tip: '开启后按原图尺寸平铺，关闭时自适应铺满聊天区',
                            tail: toggle({
                                checked: cfg.wallpaperTile === true,
                                onChange: (wallpaperTile) => void patchAndToast({ wallpaperTile }),
                            }),
                        }),
                        row({
                            title: '背景模糊强度',
                            tip: '仅模糊壁纸背景层，保持消息气泡与文字清晰',
                            tail: createSliderControl({
                                min: 0,
                                max: 20,
                                value: cfg.wallpaperBlur ?? 0,
                                unit: 'px',
                                onInput: (val) => preview.sync({ ...currentRenderCfg, wallpaperBlur: val }),
                                onCommit: (val) => void patchAndToast({ wallpaperBlur: val }),
                            }).wrap,
                        }),
                        row({
                            title: '夜间模式壁纸压暗',
                            tip: '在 Night / Tinted 或系统深色模式下叠加暗色遮罩，避免壁纸刺眼',
                            tail: createSliderControl({
                                min: 0,
                                max: 80,
                                value: cfg.wallpaperNightDarken ?? 35,
                                unit: '%',
                                onInput: (val) => preview.sync({ ...currentRenderCfg, wallpaperNightDarken: val }),
                                onCommit: (val) => void patchAndToast({ wallpaperNightDarken: val }),
                            }).wrap,
                        }),
                    );
                }

                pageRoot.append(group('聊天壁纸', wallpaperRows));

                // 3. 侧滑主菜单 (☰) 排序与显隐
                const order = Array.isArray(cfg.drawerOrder) && cfg.drawerOrder.length
                    ? [...cfg.drawerOrder]
                    : [...DEFAULT_DRAWER_ORDER];
                const hiddenSet = new Set(Array.isArray(cfg.drawerHidden) ? cfg.drawerHidden : []);

                const drawerEditor = document.createElement('div');
                drawerEditor.className = 'qq-tg-drawer-editor';

                order.forEach((id, idx) => {
                    const def = DRAWER_DEF_MAP.get(id);
                    if (!def) return;
                    const itemRow = document.createElement('div');
                    itemRow.className = 'qq-tg-drawer-editor__row';

                    const info = document.createElement('div');
                    info.className = 'qq-tg-drawer-editor__info';
                    const titleSpan = document.createElement('span');
                    titleSpan.className = 'qq-tg-drawer-editor__title';
                    titleSpan.textContent = def.label;
                    info.append(titleSpan);
                    if (def.note) {
                        const noteSpan = document.createElement('span');
                        noteSpan.className = 'qq-tg-drawer-editor__note';
                        noteSpan.textContent = def.note;
                        info.append(noteSpan);
                    }

                    const actions = document.createElement('div');
                    actions.className = 'qq-tg-drawer-editor__actions';

                    const upBtn = document.createElement('button');
                    upBtn.type = 'button';
                    upBtn.className = 'qq-tg-icon-btn';
                    upBtn.textContent = '↑';
                    upBtn.title = '上移';
                    upBtn.disabled = idx === 0;
                    upBtn.addEventListener('click', () => {
                        const nextOrder = [...order];
                        [nextOrder[idx - 1], nextOrder[idx]] = [nextOrder[idx], nextOrder[idx - 1]];
                        void patchAndToast({ drawerOrder: nextOrder }, '', { rebuild: true });
                    });

                    const downBtn = document.createElement('button');
                    downBtn.type = 'button';
                    downBtn.className = 'qq-tg-icon-btn';
                    downBtn.textContent = '↓';
                    downBtn.title = '下移';
                    downBtn.disabled = idx === order.length - 1;
                    downBtn.addEventListener('click', () => {
                        const nextOrder = [...order];
                        [nextOrder[idx], nextOrder[idx + 1]] = [nextOrder[idx + 1], nextOrder[idx]];
                        void patchAndToast({ drawerOrder: nextOrder }, '', { rebuild: true });
                    });

                    const visToggle = toggle({
                        checked: !hiddenSet.has(id),
                        onChange: (visible) => {
                            const nextHidden = new Set(hiddenSet);
                            if (visible) nextHidden.delete(id);
                            else nextHidden.add(id);
                            void patchAndToast({ drawerHidden: Array.from(nextHidden) }, '', { rebuild: true });
                        },
                    });

                    actions.append(upBtn, downBtn, visToggle);
                    itemRow.append(info, actions);
                    drawerEditor.append(itemRow);
                });

                const drawerDetails = document.createElement('details');
                drawerDetails.className = 'qq-tg-details';
                const drawerSummary = document.createElement('summary');
                drawerSummary.className = 'qq-tg-details__summary';
                drawerSummary.textContent = `调整抽屉菜单顺序与显隐（${order.length} 项）`;
                const drawerBody = document.createElement('div');
                drawerBody.className = 'qq-tg-details__body';
                drawerBody.append(drawerEditor);
                drawerDetails.append(drawerSummary, drawerBody);

                pageRoot.append(
                    group(
                        '侧滑主菜单 (☰) 定制',
                        [
                            row({
                                title: '启用左侧滑出主菜单抽屉',
                                tip: '在左侧栏顶部添加 ☰ 按钮，支持查看资料、切换在线状态、编辑签名与快捷功能入口',
                                tail: toggle({
                                    checked: cfg.tgSideDrawer,
                                    onChange: (tgSideDrawer) =>
                                        void patchAndToast({ tgSideDrawer }, '已更新侧滑主菜单开关'),
                                }),
                            }),
                            row({
                                title: '恢复抽屉默认顺序',
                                tip: '重置所有菜单项排列顺序并取消隐藏',
                                tail: createTgButton('恢复默认', 'secondary', () =>
                                    void patchAndToast(
                                        { drawerOrder: [...DEFAULT_DRAWER_ORDER], drawerHidden: [] },
                                        '已恢复抽屉默认顺序',
                                        { rebuild: true },
                                    ),
                                ),
                            }),
                            drawerDetails,
                        ],
                    ),
                );

                // 4. 原生设置（整合可用原生 QQ 设置 + 屏蔽冲突项）
                const nativeGrid = document.createElement('div');
                nativeGrid.className = 'qq-tg-native-grid';
                for (const item of NATIVE_SETTING_SHORTCUTS) {
                    const card = document.createElement('button');
                    card.type = 'button';
                    card.className = 'qq-tg-native-card';
                    const t = document.createElement('span');
                    t.className = 'qq-tg-native-card__title';
                    t.textContent = item.title;
                    const d = document.createElement('span');
                    d.className = 'qq-tg-native-card__desc';
                    d.textContent = item.desc;
                    card.append(t, d);
                    card.addEventListener('click', () => jumpToNativeSetting(item.nav, item.section));
                    nativeGrid.append(card);
                }

                pageRoot.append(
                    group(
                        '原生设置',
                        [
                            row({
                                title: '屏蔽冲突的 QQ 原生外观设置',
                                tip: '在主题启用时隐藏「超级调色盘」「外观设置」「顶栏工具」「个性化」与「透明效果」，停用或卸载时自动恢复',
                                tail: toggle({
                                    checked: cfg.hideNativeConflictingSettings !== false,
                                    onChange: (hideNativeConflictingSettings) =>
                                        void patchAndToast(
                                            { hideNativeConflictingSettings },
                                            hideNativeConflictingSettings
                                                ? '已隐藏冲突原生设置项'
                                                : '已恢复显示原生设置项',
                                        ),
                                }),
                            }),
                            nativeGrid,
                        ],
                        { note: '点击上方卡片可直接跳转至对应 QQ 原生设置分区。' },
                    ),
                );

                // 5. 布局与交互增强
                pageRoot.append(
                    group('布局与交互增强', [
                        row({
                            title: '会话列表信息密度',
                            tip: '紧凑模式对齐 tdesktop 排布，舒适模式保留更宽松行距',
                            tail: select({
                                value: cfg.listDensity,
                                options: [
                                    { value: 'compact', label: '紧凑高密度 (tdesktop)' },
                                    { value: 'comfortable', label: '标准舒适' },
                                ],
                                onChange: (listDensity) => void patchAndToast({ listDensity }),
                            }),
                        }),
                        row({
                            title: '会话列表收起形态',
                            tip: '也可点击聊天顶栏左侧按钮或按 Ctrl+\\ 在三态间循环切换',
                            tail: select({
                                value: cfg.chatListMode || 'expanded',
                                options: [
                                    { value: 'expanded', label: '完整展开' },
                                    { value: 'compact', label: '一截收起（迷你头像栏）' },
                                    { value: 'hidden', label: '二截收起（彻底隐藏）' },
                                ],
                                onChange: (chatListMode) => void patchAndToast({ chatListMode }),
                            }),
                        }),
                        row({
                            title: '紧凑顶栏',
                            tip: '将窗口顶栏压缩至 28px，经典模式下自动消除重复额头并保留拖拽区',
                            tail: toggle({
                                checked: cfg.slimTopbar,
                                onChange: (slimTopbar) => void patchAndToast({ slimTopbar }),
                            }),
                        }),
                        row({
                            title: '单行紧凑输入栏',
                            tip: '整合附件入口、输入框与发送按钮为单行，多行内容自动展开至 224px',
                            tail: toggle({
                                checked: cfg.compactComposer,
                                onChange: (compactComposer) => void patchAndToast({ compactComposer }),
                            }),
                        }),
                        row({
                            title: '宽屏消息列居中 (920px)',
                            tip: '宽屏下将消息区域居中并限制最大宽度为 920px，窄屏自动铺满',
                            tail: toggle({
                                checked: cfg.centeredReadingColumn,
                                onChange: (centeredReadingColumn) => void patchAndToast({ centeredReadingColumn }),
                            }),
                        }),
                        row({
                            title: '隐藏己方右侧头像',
                            tip: '隐藏自己发出消息右侧的头像并移除占位空隙',
                            tail: toggle({
                                checked: cfg.hideSelfAvatar,
                                onChange: (hideSelfAvatar) => void patchAndToast({ hideSelfAvatar }),
                            }),
                        }),
                        row({
                            title: '默认隐藏群聊右侧面板',
                            tip: '默认收起群公告与成员栏，可通过顶栏按钮或 Alt+] 随时展开',
                            tail: toggle({
                                checked: cfg.hideGroupSidePanel,
                                onChange: (hideGroupSidePanel) => void patchAndToast({ hideGroupSidePanel }),
                            }),
                        }),
                        row({
                            title: '精简左侧导航栏',
                            tip: '隐藏空间、会员与编辑入口，仅保留聊天、联系人与频道',
                            tail: toggle({
                                checked: cfg.compactSidebarFolders,
                                onChange: (compactSidebarFolders) => void patchAndToast({ compactSidebarFolders }),
                            }),
                        }),
                        row({
                            title: '覆盖 QQ 个性装扮气泡',
                            tip: '将 QQ 个性装扮纯文本气泡统一为 Telegram 样式（默认关闭）',
                            tail: toggle({
                                checked: cfg.overridePersonalizationBubble,
                                onChange: (overridePersonalizationBubble) =>
                                    void patchAndToast({ overridePersonalizationBubble }),
                            }),
                        }),
                        row({
                            title: '气泡内联昵称与时间戳',
                            tip: '在纯文本气泡顶部显示彩色发送者昵称、右下角显示 HH:MM 时间',
                            tail: toggle({
                                checked: cfg.tgInlineBubbleMeta,
                                onChange: (tgInlineBubbleMeta) => void patchAndToast({ tgInlineBubbleMeta }),
                            }),
                        }),
                        row({
                            title: '双行群聊顶栏与群侧栏切换',
                            tip: '将群名与成员数拆为双行显示，并在顶栏右侧添加群侧栏切换按钮',
                            tail: toggle({
                                checked: cfg.tgHeaderEnhance,
                                onChange: (tgHeaderEnhance) => void patchAndToast({ tgHeaderEnhance }),
                            }),
                        }),
                        row({
                            title: '左置附件菜单与快捷键',
                            tip: '在输入框左侧提供附件菜单（含原版截图子菜单），支持 Ctrl+K 搜索与 Esc 关闭',
                            tail: toggle({
                                checked: cfg.tgComposerAndShortcuts,
                                onChange: (tgComposerAndShortcuts) => void patchAndToast({ tgComposerAndShortcuts }),
                            }),
                        }),
                    ]),
                );

                // 6. 界面去噪与分模块开关
                pageRoot.append(
                    group('界面去噪', [
                        row({
                            title: '隐藏头像挂件与群头衔 / 等级铭牌',
                            tip: '隐藏聊天区与资料页中的头像挂件、群头衔和等级图标',
                            tail: toggle({
                                checked: cfg.denoisePendantsAndTitles,
                                onChange: (denoisePendantsAndTitles) =>
                                    void patchAndToast({ denoisePendantsAndTitles }),
                            }),
                        }),
                        row({
                            title: '隐藏 VIP 与会员标识',
                            tip: '隐藏昵称旁的 VIP / SVIP / 靓号 / 大会员图标与彩色昵称样式',
                            tail: toggle({
                                checked: cfg.denoiseVipBadges,
                                onChange: (denoiseVipBadges) => void patchAndToast({ denoiseVipBadges }),
                            }),
                        }),
                        row({
                            title: '精简卡片阴影与推广角标',
                            tip: '减弱卡片重阴影，隐藏侧栏和顶栏的推广角标及无关小组件',
                            tail: toggle({
                                checked: cfg.denoiseCardsAndPromos,
                                onChange: (denoiseCardsAndPromos) => void patchAndToast({ denoiseCardsAndPromos }),
                            }),
                        }),
                    ]),
                );

                pageRoot.append(
                    group('界面模块适配', [
                        row({
                            title: '通用控件与极细滚动条',
                            tip: '扁平按钮、开关、输入框、右键菜单、弹窗与 6px 圆角滚动条',
                            tail: toggle({
                                checked: cfg.controlsStyle,
                                onChange: (controlsStyle) => void patchAndToast({ controlsStyle }),
                            }),
                        }),
                        row({
                            title: '主窗口与左侧导航栏',
                            tip: '扁平标题栏、极简左侧功能栏与规范化角标热区',
                            tail: toggle({
                                checked: cfg.sidebarStyle,
                                onChange: (sidebarStyle) => void patchAndToast({ sidebarStyle }),
                            }),
                        }),
                        row({
                            title: '会话列表与搜索栏',
                            tip: '胶囊搜索框、紧凑会话项与选中态高亮',
                            tail: toggle({
                                checked: cfg.recentListStyle,
                                onChange: (recentListStyle) => void patchAndToast({ recentListStyle }),
                            }),
                        }),
                        row({
                            title: '聊天消息区与气泡',
                            tip: '圆角气泡、单层时间轴胶囊、独立壁纸层与扁平顶栏',
                            tail: toggle({
                                checked: cfg.chatBubbleStyle,
                                onChange: (chatBubbleStyle) => void patchAndToast({ chatBubbleStyle }),
                            }),
                        }),
                        row({
                            title: '资料卡、群管理与联系人页',
                            tip: '好友/群资料卡、群公告、群文件与好友管理器',
                            tail: toggle({
                                checked: cfg.profileAndContactsStyle,
                                onChange: (profileAndContactsStyle) =>
                                    void patchAndToast({ profileAndContactsStyle }),
                            }),
                        }),
                        row({
                            title: '聊天记录、媒体查看器与弹窗',
                            tip: '合并转发记录窗口、图片/视频查看器与业务弹窗',
                            tail: toggle({
                                checked: cfg.mediaAndDialogsStyle,
                                onChange: (mediaAndDialogsStyle) => void patchAndToast({ mediaAndDialogsStyle }),
                            }),
                        }),
                        row({
                            title: 'QQ 设置与 CloverNT 面板',
                            tip: '保持 QQ 设置窗口与 CloverNT 面板视觉一致',
                            tail: toggle({
                                checked: cfg.settingsStyle,
                                onChange: (settingsStyle) => void patchAndToast({ settingsStyle }),
                            }),
                        }),
                        row({
                            title: '登录窗口适配',
                            tip: '桌面端登录界面极简背景、圆形头像与主按钮样式',
                            tail: toggle({
                                checked: cfg.loginWindowStyle,
                                onChange: (loginWindowStyle) => void patchAndToast({ loginWindowStyle }),
                            }),
                        }),
                    ]),
                );

                // 7. 实验性功能（合并 DWM 系统材质与聊天背景毛玻璃，按界面区域独立配置）
                const expDetails = document.createElement('details');
                expDetails.className = 'qq-tg-details';
                if (cfg.experimentalBackdropEnabled) {
                    expDetails.open = true;
                }
                const expSummary = document.createElement('summary');
                expSummary.className = 'qq-tg-details__summary';
                expSummary.textContent = '实验性功能（界面材质与毛玻璃）';
                const expBody = document.createElement('div');
                expBody.className = 'qq-tg-details__body';

                const expNote = document.createElement('div');
                expNote.className = 'qq-tg-exp-note';
                expNote.textContent =
                    '统一控制各界面区域的表面效果：可按区域分别选择「实色」、「聊天背景毛玻璃」或「系统 DWM 材质」。仅当至少一个区域选择 DWM 时才会向 ThemeCore 申请系统透明材质。';

                const allModeOptions = [
                    { value: 'solid', label: '实色' },
                    { value: 'glass', label: '聊天背景毛玻璃' },
                    { value: 'dwm', label: '系统 DWM 材质' },
                ];
                const shellModeOptions = [
                    { value: 'solid', label: '实色' },
                    { value: 'dwm', label: '系统 DWM 材质' },
                ];
                const canvasModeOptions = [
                    { value: 'solid', label: '主题壁纸' },
                    { value: 'dwm', label: '系统 DWM 材质' },
                ];

                const surfaceDefs = [
                    {
                        key: 'surfaceShell',
                        title: '顶栏与左侧导航栏',
                        tip: '包含窗口顶部条、左侧导航按钮与聊天分组轨',
                        options: shellModeOptions,
                    },
                    {
                        key: 'surfaceSearch',
                        title: '搜索栏',
                        tip: '会话列表顶部的搜索框区域',
                        options: allModeOptions,
                    },
                    {
                        key: 'surfaceList',
                        title: '左侧会话列表',
                        tip: '近期会话列表及 ChatFolders 分组筛选列表',
                        options: allModeOptions,
                    },
                    {
                        key: 'surfaceChatHeader',
                        title: '聊天顶栏',
                        tip: '右侧对话窗口顶部标题栏与操作按钮区',
                        options: allModeOptions,
                    },
                    {
                        key: 'surfaceChatCanvas',
                        title: '聊天消息背景',
                        tip: '选择系统 DWM 材质时将覆盖不透明壁纸以透出系统背景',
                        options: canvasModeOptions,
                    },
                    {
                        key: 'surfaceComposer',
                        title: '底部输入栏',
                        tip: '右侧聊天窗口底部的消息输入与发送区域',
                        options: allModeOptions,
                    },
                ];

                const zoneWrap = document.createElement('div');
                zoneWrap.className = `qq-tg-dwm-zones${cfg.experimentalBackdropEnabled ? '' : ' qq-tg-dwm-zones--inactive'}`;

                for (const item of surfaceDefs) {
                    zoneWrap.append(
                        row({
                            title: item.title,
                            tip: item.tip,
                            tail: select({
                                value: cfg[item.key] || 'solid',
                                options: item.options,
                                onChange: (val) => void patchAndToast({ [item.key]: val }),
                            }),
                        }),
                    );
                }

                const glassBlurSlider = createSliderControl({
                    min: 6,
                    max: 32,
                    step: 1,
                    value: Number.isFinite(Number(cfg.wallpaperGlassBlur)) ? Number(cfg.wallpaperGlassBlur) : 18,
                    unit: 'px',
                    onCommit: (wallpaperGlassBlur) => void patchAndToast({ wallpaperGlassBlur }),
                });

                const presetBtnRow = document.createElement('div');
                presetBtnRow.className = 'qq-tg-btn-row';
                presetBtnRow.append(
                    createTgButton('WinUI 3 分层预设', 'secondary', () =>
                        void patchAndToast(
                            {
                                experimentalDwmMaterial: 'tabbed',
                                surfaceShell: 'dwm',
                                surfaceSearch: 'dwm',
                                surfaceList: 'dwm',
                                surfaceChatHeader: 'solid',
                                surfaceChatCanvas: 'solid',
                                surfaceComposer: 'solid',
                            },
                            '已应用 WinUI 3 分层预设',
                            { rebuild: true },
                        ),
                    ),
                    createTgButton('聊天背景毛玻璃预设', 'secondary', () =>
                        void patchAndToast(
                            {
                                surfaceShell: 'solid',
                                surfaceSearch: 'glass',
                                surfaceList: 'glass',
                                surfaceChatHeader: 'glass',
                                surfaceChatCanvas: 'solid',
                                surfaceComposer: 'glass',
                            },
                            '已应用聊天背景毛玻璃预设',
                            { rebuild: true },
                        ),
                    ),
                    createTgButton('全部实色', 'secondary', () =>
                        void patchAndToast(
                            {
                                surfaceShell: 'solid',
                                surfaceSearch: 'solid',
                                surfaceList: 'solid',
                                surfaceChatHeader: 'solid',
                                surfaceChatCanvas: 'solid',
                                surfaceComposer: 'solid',
                            },
                            '已将所有区域恢复为实色',
                            { rebuild: true },
                        ),
                    ),
                );

                expBody.append(
                    expNote,
                    row({
                        title: '启用自定义界面材质与毛玻璃',
                        tip: '默认关闭；关闭时不申请系统 DWM 透明材质且不产生额外渲染开销',
                        tail: toggle({
                            checked: cfg.experimentalBackdropEnabled === true,
                            onChange: (experimentalBackdropEnabled) =>
                                void patchAndToast(
                                    { experimentalBackdropEnabled },
                                    experimentalBackdropEnabled ? '已启用界面材质与毛玻璃' : '已关闭界面材质与毛玻璃',
                                    { rebuild: true },
                                ),
                        }),
                    }),
                    row({
                        title: '系统 DWM 材质类型',
                        tip: '仅在任意区域设为「系统 DWM 材质」时生效，推荐 Mica Alt',
                        tail: select({
                            value: cfg.experimentalDwmMaterial || 'tabbed',
                            options: [
                                { value: 'tabbed', label: 'Mica Alt (推荐)' },
                                { value: 'mica', label: 'Mica 云母' },
                                { value: 'acrylic', label: 'Acrylic 亚克力' },
                            ],
                            onChange: (experimentalDwmMaterial) =>
                                void patchAndToast({ experimentalDwmMaterial }),
                        }),
                    }),
                    row({
                        title: '毛玻璃模糊强度',
                        tip: '控制设为「聊天背景毛玻璃」区域的背景模糊半径（6–32px）',
                        tail: glassBlurSlider.wrap,
                    }),
                    zoneWrap,
                    row({
                        title: '快捷材质预设',
                        tip: '一键切换 WinUI 3 分层、纯聊天背景毛玻璃或全部实色',
                        tail: presetBtnRow,
                    }),
                );

                expDetails.append(expSummary, expBody);
                pageRoot.append(group('实验性功能', [expDetails]));

                // 8. 配置导入 / 导出、重置与关于
                const jsonBox = document.createElement('div');
                jsonBox.className = 'qq-tg-json-box';
                jsonBox.style.display = 'none';
                const jsonTextarea = document.createElement('textarea');
                jsonTextarea.className = 'qq-tg-json-textarea';
                jsonTextarea.placeholder = '粘贴导出的 QQ_Telegram 配置 JSON...';
                const jsonActions = document.createElement('div');
                jsonActions.className = 'qq-tg-btn-row';
                jsonActions.append(
                    createTgButton('应用导入配置', 'secondary', async () => {
                        try {
                            const parsed = JSON.parse(jsonTextarea.value);
                            const sanitized = sanitizeConfigPatch(parsed);
                            if (Object.keys(sanitized).length === 0) {
                                ui.toast('未识别到有效的配置字段', 'error');
                                return;
                            }
                            jsonBox.style.display = 'none';
                            await patchAndToast(sanitized, '已导入主题配置', { rebuild: true });
                        } catch (err) {
                            ui.toast(`JSON 解析失败: ${err?.message ?? String(err)}`, 'error');
                        }
                    }),
                    createTgButton('取消', 'secondary', () => {
                        jsonBox.style.display = 'none';
                    }),
                );
                jsonBox.append(jsonTextarea, jsonActions);

                const ioBtnRow = document.createElement('div');
                ioBtnRow.className = 'qq-tg-btn-row';
                ioBtnRow.append(
                    createTgButton('导出 JSON', 'secondary', () => {
                        const text = JSON.stringify(currentRenderCfg, null, 2);
                        void navigator.clipboard
                            .writeText(text)
                            .then(() => ui.toast('已复制配置 JSON 到剪贴板', 'success'))
                            .catch(() => {
                                jsonTextarea.value = text;
                                jsonBox.style.display = 'flex';
                                ui.toast('剪贴板写入失败，已在下方展示配置 JSON', 'info');
                            });
                    }),
                    createTgButton('导入 JSON', 'secondary', () => {
                        jsonBox.style.display = jsonBox.style.display === 'none' ? 'flex' : 'none';
                        if (jsonBox.style.display === 'flex') {
                            jsonTextarea.value = '';
                            jsonTextarea.focus();
                        }
                    }),
                    createTgButton('恢复默认', 'secondary', async () => {
                        isLocalPatch = true;
                        try {
                            const nextCfg = await configStore.reset();
                            if (disposed) return;
                            buildUI(nextCfg);
                            ui.toast('已恢复默认设置', 'success');
                        } catch (err) {
                            if (!disposed) {
                                ui.toast(`重置失败: ${err?.message ?? String(err)}`, 'error');
                            }
                        } finally {
                            isLocalPatch = false;
                        }
                    }),
                );

                const repoLinkBtn = document.createElement('span');
                repoLinkBtn.className = 'qq-tg-meta__link';
                repoLinkBtn.title = '点击复制 GitHub 仓库地址';
                repoLinkBtn.textContent = PLUGIN_META.repoUrl;
                repoLinkBtn.addEventListener('click', () => {
                    void navigator.clipboard
                        .writeText(PLUGIN_META.repoUrl)
                        .then(() => ui.toast('已复制 GitHub 仓库地址', 'success'))
                        .catch(() => ui.toast('复制失败，请手动复制仓库链接', 'error'));
                });

                const metaBox = document.createElement('div');
                metaBox.className = 'qq-tg-meta';
                metaBox.append(
                    createMetaRow('插件作者', PLUGIN_META.pluginAuthor),
                    createMetaRow('GitHub 仓库', repoLinkBtn),
                    createMetaRow('设计风格参考', PLUGIN_META.designOrigin),
                    createMetaRow('开源许可协议', PLUGIN_META.licenseName),
                    createMetaRow(
                        '运行环境',
                        `QQ ${meta.qqVersion || '-'} · ${meta.platform || '-'} (${meta.mode || 'desktop'})`,
                    ),
                );

                pageRoot.append(
                    group('配置管理与关于', [
                        row({
                            title: '备份、恢复与重置',
                            tip: '支持通过 JSON 分享或备份当前配色、壁纸与抽屉布局',
                            tail: ioBtnRow,
                        }),
                        jsonBox,
                        metaBox,
                    ]),
                );

                container.append(pageRoot);
            };

            buildUI(initialCfg);

            const unsub = configStore.subscribe((nextCfg) => {
                if (disposed) return;
                currentRenderCfg = nextCfg;
                if (isLocalPatch) {
                    updateBannerFn?.(nextCfg);
                    updatePreviewFn?.(nextCfg);
                    return;
                }
                buildUI(nextCfg);
            });

            return () => {
                disposed = true;
                wallpaperState?.listeners?.delete(onWallpaperLoaded);
                unsub();
            };
        },
    });
}
