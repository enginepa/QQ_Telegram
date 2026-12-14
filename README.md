# QQ_Telegram

将桌面端 QQNT 彻底改造为 **Telegram Desktop (tdesktop)** 极简高效风格的独立 CloverNT 主题插件，采用原生 ESM 免打包架构，支持多窗口配置实时同步、频道 `<webview>` 注入与无刷新干净热卸载。

## 核心特性

- **三套官方经典预设**：
  - `Day`：纯白会话列表 + `#E6EBEF` 浅灰蓝聊天底 + `#EFFDDE` 柔和浅绿己方气泡 + `#419FD9` 选中会话高亮。
  - `Night`：`#17212B` 列表与顶底栏 + `#0E1621` 聊天底 + `#2B5278` 己方气泡 + `#182533` 对方气泡。
  - `Tinted`：经典深蓝灰（`#1C2733` 列表 + `#141D26` 聊天底 + `#2E5880` 己方气泡）。
  - 默认 `Auto` 模式跟随 QQ 亮暗主题自动在 `Day` / `Night` 间切换。
- **Telegram Desktop 标志性细节与结构对齐（对照官方 `window.style` / `dialogs.style` / `chat.style` / `chat_helpers.style`）**：
  - 顶栏瘦身去存在感（`slimTopbar`，压缩 `.topbar` 至 `28px` 并保留窗口拖拽与最小化/最大化/关闭按钮），由 `54px` 严格等高的左搜索栏与右聊天顶栏承接顶部视觉；
  - `72px` 深底文件夹化侧边栏（整格微亮底色 + 强调色激活图标，角标去红转 TG 蓝）；
  - 边缘贴合的实心主题蓝会话选中行配纯白字阶与反色未读角标，支持紧凑（`62px` / `46px` 头像）/ 舒适两档密度；
  - 单行 TG 紧凑输入栏（`compactComposer`，默认开启）：三列 Grid 左置 `📎` 附件浮层菜单与自适应输入区（`47px` 单行起步，多行自动展开至 `224px`）、中右精简工具栏、最右 20px 纸飞机 `➤` 发送键，并在多选模式下自动隐藏；
  - 深度 TG 化消息流（对方 `34px` 头像底端对齐、连续消息分组圆角与 SVG 弯曲气泡尾角、彩色引用块、居中半透明日期胶囊、可选覆盖 QQ 个性装扮气泡 `overridePersonalizationBubble` 且默认保留原生装扮）、默认收起群聊右侧公告/成员栏（`hideGroupSidePanel`）、可选隐藏己方右侧头像（`hideSelfAvatar`）、宽屏居中阅读列（`centeredReadingColumn`）及窄屏模式适配；
  - 松耦合群分组联动协议：零硬依赖支持外部群分组插件通过 `data-clover-folders-active="1"`、`[data-clover-folder-item="1"]` 与 `clover:folders:*` 事件联动。
- **Telegram 交互增强（内置于同一插件，四项独立开关，热卸载自动回收）**：
  - **气泡内昵称与右下角时间戳**（`tgInlineBubbleMeta`）：基于 `chat.onMessage` 在对方纯文本气泡顶部内联彩色发送者昵称，并在气泡右下角追加 `HH:MM` 内联时间；
  - **左侧滑出主菜单抽屉**（`tgSideDrawer`）：在左侧栏顶部挂载 `☰` 按钮，滑出展示真实头像/昵称/签名（支持点击资料卡与行内编辑签名）、一级直达原生菜单（收藏/文件/聊天记录管理/设置/锁定）及夜间模式即时开关的 Telegram 风格抽屉；
  - **双行聊天顶栏与右侧群栏一键切换**（`tgHeaderEnhance`）：将 `群名 (99)` 拆为上下双行标题/成员数，并在顶栏右侧添加一键展开/收起群侧栏按钮；
  - **左置回形针代理与 TG 快捷键**（`tgComposerAndShortcuts`）：在输入框最左侧挂载回形针按钮代理原生文件入口，并支持 `Ctrl+K` 搜索、`Esc` 关闭抽屉/搜索与 `Alt+]` 切换群侧栏。
- **QQ 视觉去噪减法（默认开启，设置页可独立开关）**：
  - 隐藏头像挂件、群头衔与等级铭牌；
  - 隐藏/弱化 VIP / 超级会员彩色标识与装扮角标；
  - 压平冗余卡片边框、重阴影与推广装饰入口。

## 目录结构

```text
QQ_Telegram/
├─ clover.json                    # CloverNT 插件清单
├─ src/
│  ├─ main.js                     # 主进程入口：配置持久化与 Bridge RPC
│  ├─ renderer.js                 # 渲染进程入口：分窗口 kinds 注入与热卸载
│  ├─ shared/
│  │  └─ defaults.js              # 默认配置、枚举与参数清洗
│  └─ renderer/
│     ├─ state.js                 # BroadcastChannel 跨窗口实时同步
│     ├─ guild-bridge.js          # 腾讯频道 <webview> 样式注入与回收
│     ├─ tg-enhancements.js       # Telegram 交互增强（气泡元信息/抽屉/顶栏/回形针/快捷键）
│     ├─ settings-page.js         # CloverNT 设置页（实时生效）
│     └─ styles/
│        ├─ tokens.js             # Day / Night / Tinted 三套语义 Token
│        ├─ controls.js           # 通用控件与极细圆角滚动条
│        ├─ main-shell.js         # 窗口壳层、导航栏与高密度会话列表
│        ├─ chat.js               # 聊天顶栏、气泡、底栏与抽屉
│        ├─ profile-and-contacts.js # 资料卡、群管理与联系人页
│        ├─ media-and-dialogs.js  # 聊天记录、媒体查看器与弹窗
│        ├─ settings-and-login.js # 设置页、CloverNT 面板与登录页
│        ├─ tg-enhancements-css.js # Telegram 交互增强配套样式
│        ├─ guild.js              # 腾讯频道 webview 样式
│        └─ denoise.js            # QQ 视觉去噪减法模块
├─ AGENTS.md
├─ CHANGELOG.md
├─ LICENSE
└─ README.md
```

## 本地部署与生效

1. 将插件源码（排除 `.git/`、`_ref/`、`dist/` 与临时脚本）同步至 `<CloverLoader>\plugins\QQ_Telegram\`。
2. 在 QQ 设置 → **CloverNT** → **插件管理** 中点击「热重载」或「加载」即可无刷新生效（无需重启 `QQ.exe`）。
