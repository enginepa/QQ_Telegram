# Changelog

All notable changes to `QQ_Telegram` will be documented in this file.

## [1.1.1] - 2026-12-22

### Fixed
- **修复聊天记录独立窗口（合并转发 `ForwardMsgWindow`）标题栏过高、底部内容截断与样式不对齐**：
  - 将 `.forward-title-bar` 恢复为 `36px` 紧凑高度并规范窗口控制按钮尺寸（`30×26px`），同时将 `#app` 改为纵向 Flex 布局、`#ml-root.list` 自适应剩余高度，消除原 `54px` 顶栏导致的底部 22px 截断。
  - 将主界面聊天区的壁纸层（含模糊与夜间压暗）、顶栏毛玻璃/DWM 材质、紧凑消息间距、34px 底对齐头像、连续消息分组圆角与内联元信息，以及去噪规则同步扩展到 `forward` 窗口，使显示效果与主界面对齐。
- **修复聊天输入框直接粘贴内容时「输入消息...」占位符不消失**：
  - 将普通模式占位符触发条件收紧为同时命中 ProseMirror 原生空态占位节点 `.exeditor-placeholder-container` 且不含非分隔图片，避免 QQNT 粘贴文本/图片后 `.is-empty` 未及时移除导致的占位符残留。
  - 为引用回复态编辑器补充 `paste` / `drop` 延迟重检，确保回复模式下直接粘贴也会立即隐藏占位符。

## [1.1.0] - 2026-12-20

### Added
- **会话列表两截收起（三态循环）**：在聊天顶栏群名/昵称左侧新增侧栏折叠按钮，并支持 `Ctrl+\` 快捷键在三种形态间平滑循环切换（持久化记忆，设置页亦可直接选择）：
  - **完整展开**（默认）；
  - **一截收起（迷你头像栏，68px）**：仅保留 40px 圆形头像、右上角悬浮未读角标与激活高亮，搜索栏收缩为单个圆形搜索图标（点击或按 `Ctrl+K` 自动展开并聚焦搜索框），同步适配 `ChatFolders` 分组列表；
  - **二截收起（彻底隐藏，0px）**：折叠整个会话列表进入沉浸单栏聊天画布，开启系统 DWM 时自动将 WinUI 3 左上角 `10px` 内圆角衔接至聊天主区。

## [1.0.6] - 2026-12-20

### Fixed
- **修复大图本地壁纸在热重载后丢失**：`dataUrlToBlobUrl` 原先对整段 base64 使用正则 `match(/^data:([^;]+);base64,(.+)$/)`，遇到数 MB 级 PNG/JPG 壁纸时会触发 V8 正则栈溢出（`RangeError: Maximum call stack size exceeded`），导致热重载后壁纸样式表未注入。现改为零回溯的字符串切片解析（`indexOf(';base64,')` + `slice`），并在卸载时按实例引用安全回收样式节点与 Blob URL。
- **修复聊天区左键按住拖动导致消息列表被整体推走、无法框选/选中聊天记录**：`body .chat-msg-area > *` 的 `position: relative; z-index: 1` 选择器权重高于原生 `.fixed-box`（多选拖拽框），将其从 `position: absolute` 覆盖为普通文档流，导致拖拽框撑高时把下方 `.chat-msg-area__vlist` 整片向下推走。现将 `.fixed-box`、`.texture-background-wrapper` 与提示横幅排除出该规则，并显式保持 `.fixed-box` 的 `position: absolute`。

## [1.0.5] - 2026-12-20

### Fixed
- **修复聊天顶栏毛玻璃模式下「群应用 / 群文件」浮层被遮挡无法点击**：开启顶栏毛玻璃后 `backdrop-filter` 会在 `.chat-header` 上创建独立的 `z-index: auto` 层叠上下文，导致挂载在顶栏内的 `.bar-more-menu`（群文件、群相册、群精华等入口）被后续同级 `.group-panel` / `.chat-msg-area` 压在底层。现将 `.chat-header` 提升至 `z-index: 30`（高于聊天内容区且安全低于原生遮罩 `.mask` `1001`），并显式声明浮层 `no-drag` 与 `pointer-events: auto`。
- **预防搜索栏与输入栏毛玻璃层叠遮挡**：同步为 `.contact-top` 与毛玻璃态 `.chat-input-area` 补齐 `position: relative; z-index: 20`，防止搜索下拉菜单与表情面板被相邻图层压住。

## [1.0.4] - 2026-12-19

### Fixed
- **恢复聊天顶栏全部功能图标**：移除去噪样式中对聊天顶栏 `.chat-header .bar-icon` 的隐藏规则，恢复群应用（含群文件、群相册、群精华）、文档、邀请加群、发起群聊、视频通话、屏幕共享与远程协助等原生顶栏功能入口。

## [1.0.3] - 2026-12-19

### Added
- **合并统一的界面材质与毛玻璃系统**：将 Windows DWM 材质透传与常规聊天背景毛玻璃合并至同一「实验性功能（界面材质与毛玻璃）」面板，支持 6 个界面区域（顶栏与左侧导航栏、搜索栏、左侧会话列表、聊天顶栏、聊天消息背景、底部输入栏）各自独立选择「实色 / 聊天背景毛玻璃 / 系统 DWM 材质」，支持 `6–32px` 毛玻璃模糊强度调节，并提供「WinUI 3 分层预设」「聊天背景毛玻璃预设」「全部实色」快捷切换。
- **按需申请 DWM**：仅当至少一个区域选择了「系统 DWM 材质」时才向 `ThemeCore` 申请系统透明材质；纯毛玻璃组合下不激活 DWM。

### Fixed
- **深度适配 ChatFolders 聊天分组插件**：通过 `--clover-cf-*` 公开桥接变量与显式样式覆写，统一 `.cf-rail` 透明底壳、`.cf-folder-item` 与 `.cf-filtered-list` 行项圆角（`10px`）及内缩间距（`2px 6px`），使侧栏分组轨与分组筛选列表完整支持 DWM 透传与聊天背景毛玻璃，消除割裂感。
- **全局圆角体系收敛与去色块命名**：将 `--tg-list-item-radius` 与 WinUI 3 内圆角统一收敛至 `10px`（与侧栏胶囊、会话行、设置导航项对齐），并移除设置界面中所有临时色块代号命名。

## [1.0.2] - 2026-12-19

### Added
- **实验性功能：Windows DWM 材质透传与六区分层控制**：在独立设置页底部新增默认折叠的「实验性功能」分区，接入 `ThemeCore` 托管的 Windows 11 DWM 系统材质（支持 Mica Alt / Mica / Acrylic，全局总开关默认关闭）。
- **WinUI 3 分区预设**：内置 6 个独立区域开关（红区：顶栏+左导航栏、橙区：搜索栏、绿区：会话列表、灰区：聊天顶栏、黑区：消息画布、蓝区：底栏输入框），按 WinUI 3 规范预设红/橙/绿区开启、灰/黑/蓝区关闭，支持亮/暗模式自适应图标对比度与内圆角细描边，并提供一键恢复默认分区按钮。

### Changed
- **左侧导航栏与会话列表视觉精修**：将左侧导航项、汉堡按钮与近期会话行的满宽直角块重构为内缩圆角胶囊/卡片（`10px` 圆角 + `6px` 水平留白），为激活导航项增加 3px 圆角左侧指示条，并在搜索栏底部增加细分隔线与 4px 顶部留白，消除首条选中会话紧贴搜索框的视觉挤压感。

## [1.0.1] - 2026-12-19

### Fixed
- **彻底屏蔽 QQ 原生超级调色盘/多彩主题（`is-colorful-theme`）渗色**：隐藏原生 `.q-miracle-background`、`.texture-background` 与 `.panel-header .background-mask` 图层，补全 `body.is-colorful-theme` 下的顶栏、侧栏、输入栏、己方气泡与设置页背景覆写，修复开启过超级调色盘时窗口顶部残留深紫灰横条（`rgb(70, 65, 83)`）的问题。
- **大图本地壁纸在聊天窗口不生效与样式表膨胀**：将本地壁纸 Data URL 转换为轻量 `Blob URL`（`URL.createObjectURL`，约 50 字节）写入 `--tg-wallpaper-image`，解决 Chromium 截断超长 base64 CSS 自定义属性导致大图壁纸在主窗口显示为 `none` 的问题，并在切换与热卸载时自动 `revokeObjectURL`。
- **独立设置页紧凑度优化**：将「抽屉菜单顺序与显隐编辑器」和「高级分模块渲染开关」折叠为可展开面板，减少设置页纵向滚动长度。

## [1.0.0] - 2026-12-18

### Added
- **独立 QQ 设置一级入口（`placement: 'sidebar'`）**：在 QQ 设置左侧导航栏新增独立「Telegram 主题」入口，内置**实时聊天预览画布**（同步呈现配色预设、强调色、壁纸与模糊/夜间压暗、单层时间胶囊、气泡圆角、字号与装饰勾号）。
- **完整 tdesktop 聊天外观定制**：
  - 强调色预设色板与自定义 HEX 取色器（联动按钮、选中会话、链接与己方气泡色调）；
  - 聊天壁纸系统：支持纯色（含自定义底色）、5 套亮暗自适应柔和渐变、Telegram 几何淡纹与本地图片壁纸（经 `ThemeCore` 1.1.0 `pickLocalImage` / `readLocalImage` 读取），提供平铺模式、独立背景模糊（`0–20px`）与夜间模式壁纸压暗（`0–80%`）；
  - 气泡圆角滑块（`0–18px`）与消息正文独立字号滑块（`12–20px`）；
  - 主题配置 JSON 导出（一键复制）与导入。
- **侧滑主菜单 (`☰`) 排序与显隐设置**：在设置页支持按需调整抽屉菜单项顺序、单独隐藏/显示任意项及一键恢复默认；抽屉顶部新增「在线状态」快捷入口（代理打开 QQ 在线状态选择）。
- **原生设置整合与冲突屏蔽**：新增「原生设置」分组，支持通过 `ThemeCore` 声明式隐藏冲突的 QQ 原生外观设置（`超级调色盘`、`外观设置`、`顶栏工具`、`个性化`、`透明效果`，停用/卸载自动恢复），并提供 9 项实用原生设置分区一键直达（界面模式、聊天行为、系统字体大小、文件与查看器、截图和录屏、主面板与托盘、全局快捷键、消息通知、存储管理）。

### Fixed
- **时间轴双层气泡嵌套**：移除外层 `.message__timestamp` 的背景色与内边距，仅保留内层 `.babble` 单层胶囊样式（无 `.babble` 时保留 `:not(:has(.babble))` 回退）。
- **经典模式顶栏大额头与无法拖拽**：修复 `body[is-narrow="true"]` 经典模式下 `.qq-logo` / `.topbar-profile` 与 `padding-top` 叠加造成的双倍空白额头，在顶部保留避开右侧 140px 窗口控制区的 28px 拖拽条；同时修复关闭紧凑顶栏时顶栏空白区无法拖拽的问题。
- **第三方侧栏入口兼容**：宽侧栏样式同步适配 `ThemeCore` 1.1.0 约定的 `[data-ct-sidebar-entry="1"]` / `[data-ct-sidebar-active="true"]` 与旧版 `[data-clover-folder-item="1"]`。

## [0.2.1] - 2026-12-18

### Added
- **附件菜单「截图」原生子菜单**：在 `📎` 回形针浮层菜单的「截图」行增加右侧展开触发器，悬停或点击箭头可打开 `.qq-tg-attach-submenu` 实时映射原版 QQNT 截图菜单（截图 / 录屏 / 长截图 / 屏幕识图 / 翻译 / 截图时隐藏当前窗口 / 自动保存与「更改存储路径」齿轮按钮），保留主按钮一键直接截图、同步真实勾选状态并在关闭/热卸载时完整清理。

### Fixed
- **转发/分享选择器弹窗（`.selector-dialog`）显示异常**：清理内层 `.selector`、`.list-item`、`.selector-layout__left-area`、`.relation-list` 与折叠头部的双色硬编码底色，修复 `.with-msgs__text` 误引用 `--border_primary` 复合边框值导致的文字颜色异常，以及 `.friend-select-container .selector-dialog.q-dialog-main` 多余边框与重阴影。
- **群/二维码分享弹窗（`.qrcode-viewer-dialog` / `.group-qrcode-card`）显示异常**：修正 `.group-qrcode-viewer__buttons .btn-item` 因被强制 `border-radius: 50%` 导致图标+文字竖排按钮变形为椭圆的问题（改为卡片圆角，仅保留 `.circle-button` 为圆形），区分弹窗外框与内层二维码卡片的层级底色及阴影，并补齐 `.share-dialog`、`.flash-transfer-file-set-share-dialog`、`.ai-assistant-share-dialog` 的统一面板样式。
- **顶栏窗口控制按钮可点击区域**：将主壳层 `.topbar` 与 `.topbar-content` 全宽 `app-region` 设为 `none`，修复透明覆盖层遮挡右侧窗口控制区的问题。

### Changed
- 同步 `README.md` 与 `AGENTS.md`，补全 `ThemeCore` 前置依赖说明、当前精简目录结构与发布包安装方式。

## [0.2.0] - 2026-12-14

### Added
- **Telegram 交互增强模块**（`src/renderer/tg-enhancements.js` + `src/renderer/styles/tg-enhancements-css.js`），提供四项独立开关并支持无残留热卸载：
  - `tgInlineBubbleMeta`：基于 `chat.onMessage` 在纯文本气泡内联按发送者语义着色的昵称与同行 `HH:MM` 时间戳，支持彩色引用块（`--tg-quote-color`）与连续消息分组圆角/SVG 弯曲气泡尾角。
  - `tgSideDrawer`：左侧栏顶部 `☰` 汉堡按钮与滑出主菜单抽屉，支持真实头像/昵称/签名展示、点击打开个人资料卡、行内编辑个性签名、夜间模式即时切换及一级直达原生功能（收藏 / 文件 / 聊天记录管理 / 设置 / 锁定）。
  - `tgHeaderEnhance`：双行群聊顶栏（群名 + 成员数）、聊天记录搜索 `🔍` 按钮与群公告/成员侧栏一键切换按钮，对齐顶栏四图标排布。
  - `tgComposerAndShortcuts`：输入栏左置 `📎` 回形针与附件浮层菜单（图片或视频 / 文档 / 截图）、顶部独立回复预览栏（`.qq-tg-reply-bar`，保留原生引用链路并支持取消与缩略图预览）、20px 纸飞机 `➤` 发送按钮及快捷键（`Ctrl+K`、`Esc`、`Alt+]`）。
- **新增布局与减法开关**：`slimTopbar`（28px 无缝一体顶栏）、`compactComposer`（单行紧凑输入栏）、`centeredReadingColumn`（宽屏居中阅读列，默认关闭）、`hideSelfAvatar`（隐藏己方右侧头像）、`hideGroupSidePanel`（默认收起群聊右侧面板）、`compactSidebarFolders`（精简左侧栏入口）与 `overridePersonalizationBubble`（可选覆盖个性装扮气泡，默认关闭保留原生装扮）。
- **松耦合群分组联动协议**：支持 `[data-clover-folder-item="1"]` / `[data-folder-active="true"]` 侧栏样式适配与 `clover:folders:*` 事件总线，检测到外部群分组插件宣告 `data-clover-folders-active="1"` 时自动在抽屉展示「管理聊天分组」入口。

### Changed
- **深度对齐 Telegram Desktop 视觉骨架与交互细节**：
  - 72px 深底文件夹化侧边栏（图标 + 10px 标签）、54px 等高左右顶栏、实心主题蓝会话选中行（Day `#419FD9` / Night `#2B5278` / Tinted `#2F5C86`）与紧凑/舒适两档密度。
  - 完善三主题语义 Token 体系：在 `Day` / `Night` / `Tinted` 三套预设间保持 100% 键对齐，新增 `--tg-sidebar-active` 与 `--tg-sender-color-0..6` 消除 Day 模式对比度问题。
  - 重塑悬浮资料卡（`.q-popover`）并适配窄屏/精简模式（`body[is-narrow="true"]`）。
  - 频道 `<webview>` 注入改用 CloverNT 共享 `dom.observe` 并按窗口 `kind` 隔离 `guildStylist` 与 `tgEnhancements`，消除非聊天窗口的冗余 DOM 观测与路由切换重注闪烁。

### Fixed
- 修复侧边栏未读圆点引用未定义 `--tg-unread-bg` 导致透明不可见的问题（改用 `--tg-badge-bg`），并修复邮件未读圆点在 `72px` 侧栏右边缘被裁切的问题（以图标中心锚点定位）。
- 修复 Day 模式下侧栏激活项、外部群分组激活项及好友管理器左侧栏对比度破损问题。
- 修复多选消息操作栏 `.forward-ops` 展开时左置回形针按钮未隐藏导致出现整行白色按钮条的问题。
- 修复顶栏隐藏抽屉/原生区域导致窗口无法拖动、底部「更多与设置」菜单弹出失效、表情面板/语音录制面板被挤入窄列、截屏窗口判断短路及设置页重置双渲染等问题。
- 移除主进程 `getMeta` 中未使用的本地 `configPath` 暴露，强化 `isPlainBubbleContainer` 对结构化 Markdown 卡片的排除。
- 修复渲染进程 `tg-enhancements.js` 因 `syncDrawerMeta()` 无条件赋值文本与 `document.body` 全树 `MutationObserver` 导致的 `requestAnimationFrame` 每帧死循环及 CPU 100% 占用问题：改为严格增量 diff 更新、抽屉打开时按需懒加载元数据、使用 `dom.observe` 与局部容器观测并过滤 `.qq-tg-*`/`data-qq-tg-*` 自触发变更，以及在 `tg-enhancements-css.js` 收窄根节点 `:has()` 作用域并改用直连 `dataset` 属性规则。
- 修复私聊窗口下因 QQNT 保留空的 `.group-panel .group-box__container` 注释壳导致顶栏误显「切换群侧栏（▯）」按钮的问题，改为限定当前 `.aio` 内真实 `.group-box__wrapper` 存在时显示。

## [0.1.0] - 2026-12-13

### Added
- 初始发布：原生 ESM 免打包架构、`Day` / `Night` / `Tinted` / `Auto` 预设、全窗口 `kinds` 注入、`BroadcastChannel` 多窗口配置同步、频道 `<webview>` 注入、三项 QQ 视觉去噪独立开关与无刷新干净热卸载。
