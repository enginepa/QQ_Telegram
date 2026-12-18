# QQ_Telegram

适用于桌面端 QQNT 的 **Telegram Desktop (tdesktop)** 风格 CloverNT 主题插件，基于前置底座 **[ThemeCore](https://github.com/enginepa/ThemeCore)** 运行，采用原生 ESM 架构，支持多窗口配置同步、频道 `<webview>` 样式注入与无刷新热卸载。

> **前置依赖**：请先安装并启用 [`ThemeCore`](https://github.com/enginepa/ThemeCore)（`>= 1.0.0`）。

## 主要特性

- **三套官方配色预设**：
  - `Day`：纯白列表 + `#E6EBEF` 聊天背景 + `#EFFDDE` 己方气泡 + `#419FD9` 选中高亮。
  - `Night`：`#17212B` 面板 + `#0E1621` 聊天背景 + `#2B5278` 己方气泡 + `#182533` 对方气泡。
  - `Tinted`：深蓝灰面板（`#1C2733` / `#141D26` / `#2E5880`）。
  - 默认 `Auto` 模式跟随 QQ 亮暗主题自动切换 `Day` / `Night`。
- **界面布局与样式**：
  - 28px 紧凑顶栏（保留拖拽与窗口控制按钮）、72px 左侧导航栏与 54px 等高左右顶栏；
  - 紧凑 / 舒适两档会话列表密度、单行自适应输入栏（多选模式下自动隐藏）、连续消息分组圆角与气泡尾角；
  - 转发/分享选择器、群二维码弹窗与文件/AI 分享弹窗统一适配 Telegram 面板样式；
  - 支持外部群分组插件通过 `data-clover-folders-active="1"`、`[data-clover-folder-item="1"]` 与 `clover:folders:*` 事件联动。
- **交互增强（支持独立开关）**：
  - **气泡内联昵称与时间**（`tgInlineBubbleMeta`）：在对方纯文本气泡内联彩色昵称并在右下角显示 `HH:MM` 时间；
  - **左侧滑出主菜单抽屉**（`tgSideDrawer`）：展示头像、昵称与可编辑签名，提供常用功能入口与夜间模式开关；
  - **双行群聊顶栏与群侧栏切换**（`tgHeaderEnhance`）：群名与成员数双行排布，顶栏右侧提供群侧栏展开/收起按钮；
  - **左置附件菜单与快捷键**（`tgComposerAndShortcuts`）：输入框左侧提供附件菜单（图片或视频 / 文档 / 截图），其中「截图」支持主按钮直接截图及右侧展开原版 QQNT 截图子菜单（截图、录屏、长截图、屏幕识图、翻译、隐藏当前窗口、自动保存与更改存储路径）；支持 `Ctrl+K` 搜索、`Esc` 关闭与 `Alt+]` 切换群侧栏。
- **可选界面去噪**：支持分别隐藏头像挂件/群头衔/等级图标、VIP 标识以及冗余卡片阴影与推广角标。

## 目录结构

```text
QQ_Telegram/
├─ clover.json                    # 插件清单（依赖 ThemeCore）
├─ src/
│  ├─ main.js                     # 主进程入口：配置持久化与 Bridge RPC
│  ├─ renderer.js                 # 渲染进程入口：向 ThemeCore 注册主题与热卸载
│  ├─ shared/
│  │  └─ defaults.js              # 默认配置、枚举与参数校验
│  └─ renderer/
│     ├─ tg-enhancements.js       # 交互增强（气泡元信息/抽屉/顶栏/附件与截图子菜单/快捷键）
│     ├─ settings-page.js         # CloverNT 设置页
│     └─ styles/
│        ├─ tokens.js             # Day / Night / Tinted 语义变量
│        ├─ controls.js           # 通用控件与滚动条
│        ├─ main-shell.js         # 窗口壳层、导航栏与会话列表
│        ├─ chat.js               # 聊天顶栏、气泡、输入栏与抽屉
│        ├─ profile-and-contacts.js # 资料卡、群管理、群二维码弹窗与联系人页
│        ├─ media-and-dialogs.js  # 转发/分享选择器、聊天记录、媒体查看器与弹窗
│        ├─ settings-and-login.js # 设置页、CloverNT 面板与登录页
│        ├─ tg-enhancements-css.js # 交互增强配套样式
│        ├─ guild.js              # 腾讯频道 webview 样式
│        └─ denoise.js            # 界面去噪模块
├─ CHANGELOG.md
├─ LICENSE
└─ README.md
```

## 安装方式

1. 安装并启用前置插件 **[ThemeCore](https://github.com/enginepa/ThemeCore)**。
2. 从 GitHub Releases 下载最新 `QQ_Telegram-v*.zip`，解压得到 `QQ_Telegram` 文件夹并放入 `<CloverNT 安装目录>\plugins\QQ_Telegram\`。
3. 在 QQ 设置 → **CloverNT** → **插件管理** 中扫描或热重载即可生效。
