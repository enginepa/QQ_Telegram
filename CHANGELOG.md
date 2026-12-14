# Changelog

All notable changes to `QQ_Telegram` will be documented in this file.

## [Unreleased]

### Changed
- **Telegram 结构级重做（7 项核心视觉与交互重构）**：
  - **真同行内联时间戳**：用 `position: relative; display: block` + 末尾隐形占位 `.qq-tg-time-spacer` + 绝对定位 `.qq-tg-inline-time` 替代旧 `flex-direction: column`，单行短消息不再被迫折成两行，高度从 `~75px` 收敛至真 TG 的 `~32–52px`。
  - **SVG 弯曲气泡尾角与连续分组圆角**：为独立消息和连续组末条（`data-qq-tg-group="last"`）渲染基于 `mask-image` 的 Telegram 弯曲底角小尾巴（自动继承 Day/Night/Tinted 气泡底色），并按 `first`/`mid`/`last` 收紧连续消息内侧圆角。
  - **纸飞机 `➤` 发送按钮**：在紧凑输入栏隐藏 QQ「发送 | ▾」文字、分隔线与下拉箭头，还原 20px Telegram 纸飞机图标发送键（有内容呈主题蓝，空态柔和弱化，完整保留原生点击热区）。
  - **按发送者着色的彩色引用块**：在 `chat.onMessage` 解析被引用发送者名称并注入 `--tg-quote-color`，搭配 3px 同色左竖条与 `color-mix(..., 14%, transparent)` 柔和同色底纹。
  - **消除双汉堡冲突 + 真实抽屉资料 + 侧栏文件夹标签**：启用 TG 抽屉后零宽视觉隐藏底部重复 `≡`（保留「更多与设置」代理点击），从 `.topbar .user-avatar` / `.profile-nickname__text` / `.profile_signature` 读取真实头像昵称签名，修复底部图标 hover 宽度，并为左侧文件夹轨道补齐 10px 标签。
  - **无缝一体化顶栏**：使用 `linear-gradient` 将 28px 顶栏左侧 72px 无缝衔接 `--tg-bg-sidebar`、右侧衔接 `--tg-bg-panel`，并将隐藏的 `.user-profile-card` / `.no-drag-region` 强制覆写为 `-webkit-app-region: drag` 彻底消除顶部拖动死区。
  - **修复顶栏拖拽全屏拦截、抽屉资料/签名编辑、一级扁平菜单与窄屏重叠**：
    - 修复隐藏态 `.qq-tg-drawer-backdrop` 与 `.qq-tg-drawer` 在关闭时仍声明 `-webkit-app-region: no-drag` 覆盖整窗导致顶栏完全无法拖动的根因，同时用 `app-region: drag !important` 覆盖 QQ 原生 `.profile_longnick.no-drag-region`。
    - 抽屉头部头像与昵称支持点击直接打开 QQ 原生个人资料卡，个性签名支持在抽屉内点击行内编辑并回车直写 QQ 原生签名。
    - 取消抽屉内「更多与设置」二次弹窗套娃，改为静默代理原生菜单实现一级直达：**收藏 / 文件 / 聊天记录管理 / 设置 / 锁定**。
    - 适配 QQ 窄屏/精简模式（`body[is-narrow="true"]`），防止瘦身顶栏把窄屏搜索区与 `+` 按钮压出遮挡首行会话。
  - **修复「更多与设置」弹出失效、抽屉动态去重与松耦合分组协议**：将底部原生 `≡` 保留为左下角 `34×34` 透明几何锚点并修正点击目标为 `.func-menu-more-component .icon-item`（CDP 实测完整弹出「收藏 / 设置 / 退出账号」原生菜单）；抽屉按主界面侧栏实际可见状态动态隐藏重复入口；新增 `clover:folders:*` 与 `[data-clover-folder-item="1"]` 松耦合联动支持（零硬依赖，检测到外部群分组插件时自动适配轨道并在抽屉呈现「管理聊天分组」）。
  - **修复 `☰` 点击热区、侧栏标签裁切与精简开关**：为 `☰` 汉堡按钮与抽屉显式声明 `-webkit-app-region: no-drag`、高度拉齐 `54px` 对齐搜索栏并修正抽屉「更多与设置」原生点击目标；统一 `.nav-item > .nav-item-activator` / `.more-item` 图标高度至 `26px` 消除「空间 / 会员」文字裁切；新增设置项 `compactSidebarFolders`（默认开启）精简隐藏「空间 / 会员 / 编辑」仅保留核心入口。
  - **输入区网格兜底防御**：对 `.chat-input-area` 下任何未点名的动态子面板统一强制 `grid-column: 1 / -1; width: 100%`，杜绝动态子面板被挤入 36px 附件窄列。
- **对照 Telegram Desktop 7.5.3 实拍精修交互与布局**：
  - **极简底栏与 `📎` 附件浮层菜单**：将底栏冗余的「图片 / 文件 / 截图」收纳进左侧回形针 `📎` 浮层菜单（「图片或视频 / 文档 / 截图」，支持点击外部与 `Esc` 关闭），将「聊天记录」上移至聊天顶栏最左侧 `🔍` 按钮，底栏仅保留 `📎` + `输入消息...` + `😀 🎤 发送`。
  - **聊天顶栏四图标对齐**：增强 `denoise.js` 对顶栏冗余入口（视频通话、屏幕共享、远程协助、群应用、邀请/发起等）的隐藏覆盖，对齐 Telegram 7.5.3 顶栏 `🔍 · 📞 · ▯ · ⋮` 四图标排布。
  - **消息流全宽贴边与资料卡重塑**：在 `centeredReadingColumn: false` 时显式强制消息容器 `max-width: none; margin: 0` 消除左右大留白；将 `.q-popover` 悬浮资料卡重塑为 Telegram 风格 `#17212B` 无封面圆角卡片与 `#1F2C39` 扁平圆角操作按钮。
  - **全元素联调修复（表情/语音/装扮气泡/截屏/抖动）**：将 `.expression-panel` 与悬浮快捷表情对齐右侧表情按钮上方；将 `.audio-msg-input` 语音录制面板跨全列铺满（`grid-column: 1 / -1`）修复 36px 窄列挤压；隐藏底栏冗余「窗口抖动」；改用零宽视觉隐藏保留原生截图按钮点击链路并跳过 `screenshot.html` 注入；修复未覆盖个性装扮气泡时内联时间与贴图冲突。

### Added
- 内置 **Telegram 交互增强模块**（`src/renderer/tg-enhancements.js` + `src/renderer/styles/tg-enhancements-css.js`），在设置页提供四项独立开关，支持实时切换与无残留热卸载：
  - `tgInlineBubbleMeta`：通过 `chat.onMessage` 在对方纯文本气泡内联彩色发送者昵称，并在气泡右下角展示 `HH:MM` 内联时间戳。
  - `tgSideDrawer`：在左侧栏顶部挂载 `☰` 汉堡按钮，滑出带夜间模式即时开关的 Telegram 风格主菜单抽屉。
  - `tgHeaderEnhance`：将群聊顶栏 `群名 (99)` 拆为 TG 上下双行排版（群名 + `99 位成员`），并在顶栏右侧添加一键切换群公告/成员栏按钮。
  - `tgComposerAndShortcuts`：在输入框最左侧挂载回形针按钮代理原生文件入口，并支持 `Ctrl+K` 搜索、`Esc` 关闭抽屉/搜索、`Alt+]` 切换群侧栏。
- 设置页新增 **隐藏群聊右侧公告 / 成员栏** 开关（`hideGroupSidePanel`，默认开启）：隐藏 `.group-panel > .group-box__container`，让聊天画布像 Telegram Desktop 一样占满右侧空间，可随时在设置页恢复显示。

### Changed
- **深度对齐 Telegram Desktop 7.2.5 实拍与官方规范**：
  - **消息流与气泡重构**：对方头像改为 Telegram 标志性的底端对齐（`align-self: end`）并校准至 `34px`；默认开启 `overridePersonalizationBubble` 以解决 QQ 个性装扮消息背景透明问题；默认关闭 `centeredReadingColumn` 让对话贴合左右边缘；优化 `.message__timestamp` 为居中半透明胶囊。
  - **输入栏与顶栏精简**：将单行输入栏翻转为左输入（带 `"输入消息..."` 占位）+ 中右精简图标 + 最右透明扁平发送区（单行总高 `47px`）；在去噪模式下隐藏输入栏与聊天顶栏 QQ 专属冗余入口（红包、语音转文字、机器人指令、屏幕共享、群应用、邀请加群）以及群成员动态标签。
  - **侧栏与列表去红精修**：侧栏激活态改为整格 `#202B36` 柔和底色 + 强调色图标，侧栏红点转为 TG 蓝；搜索框 `+` 按钮去圆底框弱化，列表行高与头像对齐 `dialogsRowHeight: 62px` / `46px`。
- **对照官方 tdesktop `.style` 四项结构级精修**：
  - **顶栏瘦身去存在感（`window.style`）**：新增 `slimTopbar` 开关（默认开启），将 `.topbar` 压缩至 `28px` 并隐藏 QQ Logo 与资料装饰条（保留窗口拖拽及最小化/最大化/关闭按钮），由 `54px` 左右顶栏直接承接顶部视觉。
  - **单行 TG 紧凑输入栏（`chat_helpers.style`）**：升级 `compactComposer` 为 3 列 CSS Grid 单行左右排布（工具栏左置、`.ExEditor-qq-msg-editor` 居中自适应 `48px–224px`、发送按钮右置），完整保留点击热区与多行滚动。
  - **消息流紧凑化与隐藏己方头像（`ui/chat/chat.style`）**：校准消息行距（`2px 16px`）、气泡内边距（`8px 11px`）与最大宽度（`min(460px, 72vw)`），新增 `hideSelfAvatar` 开关（默认开启）隐藏己方右侧头像并折叠占位网格列。
  - **侧边栏文件夹化（`window.style` / `dialogs.style`）**：对齐 `windowFiltersWidth: 72px`，移除 QQ 圆角高亮底块，改为深底纯图标 + 强调色激活态与左侧 3px 指示条。
- **壳层与分区骨架强对齐**：移除 `.container-content` 外层留边与圆角卡片壳，左右顶栏（`.contact-top-bar` 与 `.chat-header` / `ForwardMsgWindow`）严格等高 `54px` 底线对齐。
- **会话列表实心蓝选中态与密度校准**：切换为边缘贴合（`0px` 圆角）会话行与 Telegram 经典实心主题蓝选中行（`Day #419FD9` / `Night #2B5278` / `Tinted #2F5C86`）+ 纯白字阶 + 选中行反色白底蓝字角标；校准紧凑（`42px` 头像）/ 舒适（`46px` 头像）两档密度与置顶项底色。
- **消息排版与控件状态体系**：收紧连续消息纵向节奏（`4px 20px`）与气泡内边距（`7px 11px`），统一按钮/输入框 `:focus-visible` / `:focus-within` 聚焦环、禁用态对比度与 `120ms/140ms` 过渡时长 Token。

### Added
- 设置页新增 **极简 TG 紧凑输入栏** 开关（`compactComposer`，默认开启）：压缩输入区总高并将发送区贴合右下角，同时保留完整编辑器点击热区与多行滚动。
- 设置页新增 **宽屏消息阅读列居中 (920px)** 开关（`centeredReadingColumn`，默认开启）：宽屏下将消息列居中限制在 `920px`，窄屏自动铺满。
- 设置页新增 **强制覆盖 QQ 个性装扮气泡** 开关（`overridePersonalizationBubble`，默认关闭）：默认保留 QQ 原生装扮气泡，开启后可将纯文本个性气泡统一渲染为 Telegram 风格。

## [0.1.0] - 2026-12-13

### Added
- 初始发布：原生 ESM 免打包架构、`Day` / `Night` / `Tinted` / `Auto` 预设、全窗口 `kinds` 注入、`BroadcastChannel` 多窗口配置同步、频道 `<webview>` 注入、三项 QQ 视觉去噪独立开关与无刷新干净热卸载。
