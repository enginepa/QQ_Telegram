# Changelog

All notable changes to `QQ_Telegram` will be documented in this file.

## [Unreleased]

### Changed
- **壳层与分区骨架强对齐**：移除 `.container-content` 外层留边与圆角卡片壳，统一 `.topbar` 无痕平铺；侧边导航栏规范至 `60px`（`40×40` 图标热区），左右顶栏（`.contact-top-bar` 与 `.chat-header` / `ForwardMsgWindow`）严格等高 `54px` 底线对齐。
- **会话列表实心蓝选中态与密度校准**：切换为边缘贴合（`0px` 圆角）会话行与 Telegram 经典实心主题蓝选中行（`Day #419FD9` / `Night #2B5278` / `Tinted #2F5C86`）+ 纯白字阶 + 选中行反色白底蓝字角标；校准紧凑（`42px` 头像）/ 舒适（`46px` 头像）两档密度与置顶项底色。
- **消息排版与控件状态体系**：收紧连续消息纵向节奏（`4px 20px`）与气泡内边距（`7px 11px`），统一按钮/输入框 `:focus-visible` / `:focus-within` 聚焦环、禁用态对比度与 `120ms/140ms` 过渡时长 Token。

### Added
- 设置页新增 **极简 TG 紧凑输入栏** 开关（`compactComposer`，默认开启）：压缩输入区总高并将发送区贴合右下角，同时保留完整编辑器点击热区与多行滚动。
- 设置页新增 **宽屏消息阅读列居中 (920px)** 开关（`centeredReadingColumn`，默认开启）：宽屏下将消息列居中限制在 `920px`，窄屏自动铺满。
- 设置页新增 **强制覆盖 QQ 个性装扮气泡** 开关（`overridePersonalizationBubble`，默认关闭）：默认保留 QQ 原生装扮气泡，开启后可将纯文本个性气泡统一渲染为 Telegram 风格。

## [0.1.0] - 2026-12-13

### Added
- 初始发布：原生 ESM 免打包架构、`Day` / `Night` / `Tinted` / `Auto` 预设、全窗口 `kinds` 注入、`BroadcastChannel` 多窗口配置同步、频道 `<webview>` 注入、三项 QQ 视觉去噪独立开关与无刷新干净热卸载。
