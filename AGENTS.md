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
