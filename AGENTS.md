# QQ_Telegram 插件开发规范

本插件位于 `D:\Project\CloverNT\QQ_Telegram`，遵守根工作区 `D:\Project\CloverNT\AGENTS.md` 与以下插件专属规范。

## 技术边界
- **运行形态**：CloverNT 纯前端 + 主进程桥接 JS 插件（`type: "js"`, `format: "esm"`），原生 ESM 免打包，零外部 npm 运行时依赖。
- **样式安全红线**：
  - 严禁在运行时样式表中使用 `:deep(...)` 等非法 Vue 伪类；
  - 严禁强行开启虚拟列表原生 `::-webkit-scrollbar`（保持 `.scroll-view--hide-scrollbar` 隐藏并样式化 `.v-scrollbar-thumb`）；
  - 聊天气泡样式必须排除个性化装扮、超级表情、图片、Markdown、Ark 卡片与文件卡片；
  - 所有主题颜色必须通过 `--tg-*` 语义 CSS 变量映射 `day` / `night` / `tinted` 三套预设，禁止在功能样式模块中硬编码单色主题值。

## 校验与部署
- **语法与清单校验**：对 `src/**/*.js` 全量执行 `node --check`，并使用 Node UTF-8 解析 `clover.json`。
- **CSS 合法性校验**：通过 QQNT CDP 调试端口（`http://127.0.0.1:9222`）执行 `CSSStyleSheet.replaceSync()` 验证全部模块 CSS 解析零异常、零空规则丢弃。
- **本地部署**：同步纯净文件至 `D:\AppSuite\CloverLoader-Desktop-windows-x64\plugins\QQ_Telegram\`，禁止查杀或重启 `QQ.exe`。

## 前置依赖与双向联动（`ThemeCore`）
- **直接依赖声明**：本插件在 `clover.json` 中显式声明 `"dependencies": { "ThemeCore": "1.0.0" }`，渲染进程通过 `globalThis.__cloverThemeCore` 消费 `registerTheme`、`createConfigStore`、`isExcludedRendererUrl`、`selectors.WINDOW_KIND_PRESETS` 及 `selectors.PLAIN_BUBBLE_EXCLUSIONS*`。
- **修插件必查前置（禁止在本主题内私自兜底底座问题）**：排查或修复涉及以下共性底座职责的问题时，**必须优先到 `D:\Project\CloverNT\ThemeCore` 修改并验证**，禁止在 `QQ_Telegram` 中复制底座逻辑或打重复补丁：
  1. 窗口排除（截图、托盘、工具/无头子窗口误注入）；
  2. DWM 材质托管与主题切换时的材质/焦点属性清理；
  3. `data-ct-*` 壳层语义标注、`WINDOW_KIND_PRESETS` 分窗口路由与 `clover:theme:*` 事件；
  4. `base-fixes.js` 公共结构性避坑样式、频道 WebView 样式桥、跨窗口配置同步与多主题互斥热切换。
- **联动验证**：仅调整 Telegram 专属 Token、排版与增强控制器时限定在本目录内；若改动了 `ThemeCore`，须同时部署并回归验证 `QQ_Telegram` 及其他依赖 `ThemeCore` 的主题插件，各自仓库分别提交。
