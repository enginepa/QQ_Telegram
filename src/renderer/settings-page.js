/*
 * Copyright (c) 2026 Engine
 * MIT License
 */

import { ui } from 'clover:renderer';
import { PLUGIN_ID, PLUGIN_META } from '../shared/defaults.js';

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

/**
 * 向 CloverNT 设置面板注册 QQ_Telegram 设置页。
 * @returns {() => void} 注销清理函数
 */
export function registerTelegramSettingsPage(configStore) {
    const { group, row, select, tag, toggle } = ui.components;

    return ui.registerSettingsPage({
        id: `${PLUGIN_ID}:settings`,
        plugin: PLUGIN_ID,
        title: 'Telegram 主题设置',
        description: 'Telegram Desktop (tdesktop) 风格主题，包含配色预设、界面布局与视觉去噪选项。',
        placement: 'panel',
        async render(container) {
            let disposed = false;
            let isLocalPatch = false;
            let updateBannerFn = null;

            const [initialCfg, meta] = await Promise.all([
                configStore.load(),
                configStore.getMeta().catch(() => ({ ...PLUGIN_META })),
            ]);

            if (disposed) return;

            const buildUI = (cfg) => {
                container.replaceChildren();

                const pageRoot = document.createElement('div');
                pageRoot.className = 'qq-tg-page';

                const hero = document.createElement('div');
                hero.className = 'qq-tg-hero';
                hero.append(createPaperPlaneBadge());

                const heroText = document.createElement('div');
                const titleEl = document.createElement('h3');
                titleEl.className = 'qq-tg-hero__title';
                titleEl.textContent = `QQ_Telegram v${PLUGIN_META.version}`;

                const subEl = document.createElement('p');
                subEl.className = 'qq-tg-hero__sub';
                subEl.textContent = 'Telegram Desktop (tdesktop) Minimalist Theme for QQNT';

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

                const patchAndToast = async (patch, tipText) => {
                    isLocalPatch = true;
                    try {
                        const next = await configStore.patch(patch);
                        syncBanner(next);
                        if (tipText) ui.toast(tipText, 'success');
                    } catch (err) {
                        ui.toast(`保存设置失败: ${err?.message ?? String(err)}`, 'error');
                    } finally {
                        isLocalPatch = false;
                    }
                };

                // 1. 核心配色与视觉风格
                pageRoot.append(
                    group('配色预设与基础风格', [
                        row({
                            title: ['启用 Telegram 主题 ', tag('实时生效', 'ok')],
                            tip: '关闭后立即撤销全部注入样式，恢复 QQ 原生界面',
                            tail: toggle({
                                checked: cfg.enabled,
                                onChange: (enabled) =>
                                    void patchAndToast(
                                        { enabled },
                                        enabled ? '已启用 Telegram 主题' : '已暂停 Telegram 主题',
                                    ),
                            }),
                        }),
                        row({
                            title: 'tdesktop 配色预设',
                            tip: '默认跟随 QQ 亮暗模式自动切换 Day / Night，也可手动锁定 Day、Night 或 Tinted',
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
                            title: '头像形状',
                            tip: 'Telegram Desktop 默认采用经典圆形头像，也可切换为微圆角方形',
                            tail: select({
                                value: cfg.avatarShape,
                                options: [
                                    { value: 'circle', label: '经典圆形 (50%)' },
                                    { value: 'rounded', label: '微圆角方形 (8px)' },
                                ],
                                onChange: (avatarShape) => void patchAndToast({ avatarShape }, '已更新头像形状'),
                            }),
                        }),
                        row({
                            title: '聊天背景样式',
                            tip: '默认纯色极简背景，也可叠加低对比度 Telegram 几何淡纹',
                            tail: select({
                                value: cfg.chatBackground,
                                options: [
                                    { value: 'solid', label: '极简纯色' },
                                    { value: 'pattern', label: 'Telegram 柔和淡纹' },
                                ],
                                onChange: (chatBackground) => void patchAndToast({ chatBackground }, '已更新聊天背景'),
                            }),
                        }),
                        row({
                            title: '会话列表信息密度',
                            tip: '紧凑模式对齐 tdesktop 高信息密度排布，舒适模式保留更宽松行距',
                            tail: select({
                                value: cfg.listDensity,
                                options: [
                                    { value: 'compact', label: '紧凑高密度 (tdesktop)' },
                                    { value: 'comfortable', label: '标准舒适' },
                                ],
                                onChange: (listDensity) => void patchAndToast({ listDensity }, '已更新列表密度'),
                            }),
                        }),
                        row({
                            title: '紧凑顶栏',
                            tip: '将窗口顶栏高度压缩至 28px 并隐藏多余装饰，保留拖拽与窗口控制按钮',
                            tail: toggle({
                                checked: cfg.slimTopbar,
                                onChange: (slimTopbar) =>
                                    void patchAndToast({ slimTopbar }, '已更新顶栏布局'),
                            }),
                        }),
                        row({
                            title: '单行紧凑输入栏',
                            tip: '将附件入口、输入框与发送按钮整合为单行，多行内容自动展开至 224px',
                            tail: toggle({
                                checked: cfg.compactComposer,
                                onChange: (compactComposer) =>
                                    void patchAndToast({ compactComposer }, '已更新输入栏布局'),
                            }),
                        }),
                        row({
                            title: '宽屏消息列居中 (920px)',
                            tip: '宽屏下将消息区域居中并限制最大宽度为 920px，窄屏自动铺满',
                            tail: toggle({
                                checked: cfg.centeredReadingColumn,
                                onChange: (centeredReadingColumn) =>
                                    void patchAndToast({ centeredReadingColumn }, '已更新消息宽度'),
                            }),
                        }),
                        row({
                            title: '隐藏己方右侧头像',
                            tip: '隐藏自己发出消息右侧的头像并移除占位空隙',
                            tail: toggle({
                                checked: cfg.hideSelfAvatar,
                                onChange: (hideSelfAvatar) =>
                                    void patchAndToast({ hideSelfAvatar }, '已更新己方头像显示'),
                            }),
                        }),
                        row({
                            title: '默认隐藏群聊右侧面板',
                            tip: '默认收起群公告与成员栏，可通过顶栏按钮随时展开',
                            tail: toggle({
                                checked: cfg.hideGroupSidePanel,
                                onChange: (hideGroupSidePanel) =>
                                    void patchAndToast({ hideGroupSidePanel }, '已更新右侧群面板显示'),
                            }),
                        }),
                        row({
                            title: '精简左侧导航栏',
                            tip: '隐藏空间、会员与编辑入口，仅保留聊天、联系人与频道（隐藏项仍可在 ☰ 抽屉打开）',
                            tail: toggle({
                                checked: cfg.compactSidebarFolders,
                                onChange: (compactSidebarFolders) =>
                                    void patchAndToast({ compactSidebarFolders }, '已更新左侧导航精简模式'),
                            }),
                        }),
                        row({
                            title: '覆盖 QQ 个性装扮气泡',
                            tip: '将 QQ 个性装扮纯文本气泡统一为 Telegram 样式（默认关闭，保留原生装扮）',
                            tail: toggle({
                                checked: cfg.overridePersonalizationBubble,
                                onChange: (overridePersonalizationBubble) =>
                                    void patchAndToast({ overridePersonalizationBubble }, '已更新个性气泡策略'),
                            }),
                        }),
                    ]),
                );

                // 2. Telegram 交互增强
                pageRoot.append(
                    group(
                        '交互增强',
                        [
                            row({
                                title: '气泡内联昵称与时间戳',
                                tip: '在纯文本气泡顶部显示彩色发送者昵称、右下角显示 HH:MM 时间',
                                tail: toggle({
                                    checked: cfg.tgInlineBubbleMeta,
                                    onChange: (tgInlineBubbleMeta) =>
                                        void patchAndToast({ tgInlineBubbleMeta }, '已更新气泡内联元信息'),
                                }),
                            }),
                            row({
                                title: '左侧滑出主菜单抽屉',
                                tip: '在左侧栏顶部添加 ☰ 按钮，展开个人资料、常用功能入口与夜间模式开关',
                                tail: toggle({
                                    checked: cfg.tgSideDrawer,
                                    onChange: (tgSideDrawer) =>
                                        void patchAndToast({ tgSideDrawer }, '已更新侧滑主菜单开关'),
                                }),
                            }),
                            row({
                                title: '双行群聊顶栏与群侧栏切换',
                                tip: '将群名与成员数拆为双行显示，并在顶栏右侧添加群侧栏展开/收起按钮',
                                tail: toggle({
                                    checked: cfg.tgHeaderEnhance,
                                    onChange: (tgHeaderEnhance) =>
                                        void patchAndToast({ tgHeaderEnhance }, '已更新顶栏增强'),
                                }),
                            }),
                            row({
                                title: '左置附件菜单与快捷键',
                                tip: '在输入框左侧提供附件菜单（含原版截图子菜单），支持 Ctrl+K 搜索、Esc 关闭与 Alt+] 切换群侧栏',
                                tail: toggle({
                                    checked: cfg.tgComposerAndShortcuts,
                                    onChange: (tgComposerAndShortcuts) =>
                                        void patchAndToast({ tgComposerAndShortcuts }, '已更新输入栏与快捷键'),
                                }),
                            }),
                        ],
                        { note: '关闭开关或热卸载插件时会自动清理全部挂载节点。' },
                    ),
                );

                // 2.5 装饰选项
                pageRoot.append(
                    group(
                        '装饰选项',
                        [
                            row({
                                title: '己方气泡勾号',
                                tip: '仅作样式装饰，不代表对方已读状态（默认关闭）',
                                tail: select({
                                    value: cfg.outgoingCheckmarkStyle || 'off',
                                    options: [
                                        { value: 'off', label: '关闭（仅显示时间）' },
                                        { value: 'single', label: '单勾 ✓' },
                                        { value: 'double', label: '双勾 ✓✓' },
                                    ],
                                    onChange: (outgoingCheckmarkStyle) =>
                                        void patchAndToast({ outgoingCheckmarkStyle }, '已更新气泡勾号样式'),
                                }),
                            }),
                        ],
                    ),
                );

                // 3. QQ 视觉去噪
                pageRoot.append(
                    group(
                        '界面去噪',
                        [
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
                                    onChange: (denoiseCardsAndPromos) =>
                                        void patchAndToast({ denoiseCardsAndPromos }),
                                }),
                            }),
                        ],
                        { note: '以上选项默认开启，可按需单独关闭以恢复原生元素。' },
                    ),
                );

                // 3. 分模块渲染开关
                pageRoot.append(
                    group('界面模块适配', [
                        row({
                            title: '通用控件与极细滚动条',
                            tip: '扁平克制的按钮、开关、输入框、右键菜单、弹窗与 6px 圆角半透明滚动条',
                            tail: toggle({
                                checked: cfg.controlsStyle,
                                onChange: (controlsStyle) => void patchAndToast({ controlsStyle }),
                            }),
                        }),
                        row({
                            title: '主窗口与左侧导航栏',
                            tip: '干净扁平的标题栏、极简左侧功能栏与规范化角标热区',
                            tail: toggle({
                                checked: cfg.sidebarStyle,
                                onChange: (sidebarStyle) => void patchAndToast({ sidebarStyle }),
                            }),
                        }),
                        row({
                            title: '会话列表与搜索栏',
                            tip: 'Telegram 风格胶囊搜索框、紧凑会话项与经典选中蓝高亮',
                            tail: toggle({
                                checked: cfg.recentListStyle,
                                onChange: (recentListStyle) => void patchAndToast({ recentListStyle }),
                            }),
                        }),
                        row({
                            title: '聊天消息区与大圆角气泡',
                            tip: '12px–14px 柔和圆角消息气泡、扁平顶栏与底栏、居中胶囊时间轴与抽屉',
                            tail: toggle({
                                checked: cfg.chatBubbleStyle,
                                onChange: (chatBubbleStyle) => void patchAndToast({ chatBubbleStyle }),
                            }),
                        }),
                        row({
                            title: '资料卡、群管理与联系人页',
                            tip: '统一好友/群资料卡、群公告、群文件、好友管理器与新朋友通知页',
                            tail: toggle({
                                checked: cfg.profileAndContactsStyle,
                                onChange: (profileAndContactsStyle) =>
                                    void patchAndToast({ profileAndContactsStyle }),
                            }),
                        }),
                        row({
                            title: '聊天记录、媒体查看器与弹窗',
                            tip: '覆盖合并转发记录窗口、图片/视频查看器及各类业务 q-dialog 弹窗',
                            tail: toggle({
                                checked: cfg.mediaAndDialogsStyle,
                                onChange: (mediaAndDialogsStyle) =>
                                    void patchAndToast({ mediaAndDialogsStyle }),
                            }),
                        }),
                        row({
                            title: 'QQ 设置与 CloverNT 面板',
                            tip: '使 QQ 设置窗口与 CloverNT 插件设置面板保持一致的 Telegram 扁平卡片风格',
                            tail: toggle({
                                checked: cfg.settingsStyle,
                                onChange: (settingsStyle) => void patchAndToast({ settingsStyle }),
                            }),
                        }),
                        row({
                            title: '登录窗口适配',
                            tip: '为桌面端登录界面应用 Telegram 极简背景、圆形头像与主按钮样式',
                            tail: toggle({
                                checked: cfg.loginWindowStyle,
                                onChange: (loginWindowStyle) => void patchAndToast({ loginWindowStyle }),
                            }),
                        }),
                    ]),
                );

                // 4. 快捷重置与关于
                const resetBtnRow = document.createElement('div');
                resetBtnRow.className = 'qq-tg-btn-row';
                resetBtnRow.append(
                    createTgButton('恢复默认设置', 'secondary', async () => {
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
                        .then(() => {
                            ui.toast('已复制 GitHub 仓库地址', 'success');
                        })
                        .catch(() => {
                            ui.toast('复制失败，请手动复制仓库链接', 'error');
                        });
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
                    group('快捷操作与关于', [
                        row({
                            title: '重置所有主题配置',
                            tip: '将配色预设、头像形状、背景与去噪开关恢复为推荐默认值',
                            tail: resetBtnRow,
                        }),
                        metaBox,
                    ]),
                );

                container.append(pageRoot);
            };

            buildUI(initialCfg);

            const unsub = configStore.subscribe((nextCfg) => {
                if (disposed) return;
                if (isLocalPatch) {
                    updateBannerFn?.(nextCfg);
                    return;
                }
                buildUI(nextCfg);
            });

            return () => {
                disposed = true;
                unsub();
            };
        },
    });
}
