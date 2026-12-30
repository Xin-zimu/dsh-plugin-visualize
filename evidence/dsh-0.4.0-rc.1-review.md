# DSH 0.4.0-rc.1 兼容性审查

2026-12-29，Windows，仓库 ff8bab7，插件 0.1.1。按本机桌面版选定目标。只在临时目录调整测试依赖，未改产品、构建、日用配置或发布版本。

## 宿主和启用状态

- PATH 上的 `dsh --version` 输出 `0.2.1-rc.5`。桌面安装目录的 `resources/runtime/cli/bin/dsh.cmd --version` 输出 `0.4.0-rc.1`。用 Node 读取 app.asar 并校验条目 SHA-256，桌面包及 dsh-desktop-host 均为 0.4.0-rc.1。npm 的 dsh-tools latest 为 0.4.0-rc.2，未测试该版本。查询 dsh-desktop 的 npm dist-tags 返回 E404。
- 桌面 CLI 的 `plugin --profile desktop list --depth 0` 列出本地 file 安装的 @dsh-unified/visualize，解析到 schemastery 3.21.0。desktop 的 package.json 中有依赖，dsh.profile.bundles 中无该包，cordis.yml 为空列表，cordis.patch.yml 未插入它。应用的插件管理器源码中启用组合包会写入 bundles。日用配置缺启用项，未启动应用确认运行态。
- 桌面 CLI 的 `--profile desktop --dump-config` 报 `error: profile "desktop" is managed exclusively by the Electron application`。插件列表查询可用。README 的桌面安装验证步骤需更新。tools/daily-profile-switch.ps1 还要求旧包存在，当前配置会在切换前退出。新版插件管理页面支持本地目录，安装和启用是两步。
- `Get-FileHash` 比较 lib/client.js 与桌面已安装副本，两者均为 B03974D7B7FCF5DDE9DF0CAA0C5039A13245A85E3820202893C27A73A5DBC756。该结果仅说明文件一致。

## 隔离测试

Node 24.22.1，仓库的 TypeScript、Vitest 4.1.10、jsdom。复制源码、测试、资源、规格目录和配置到临时目录。直接下载 npm 包并解压，使用 12 个 DSH 开发依赖 0.4.0-rc.1、Cordis 4.3.0、Schemastery 3.21.0、React 和 React DOM 19.3.1、对应类型 19.3.4 和 19.3.0、zod 4.6.6。保留源码，未生成新锁文件。完整 npm install 耗时较长，主动停止，改用分包下载。个别下载握手失败，重试成功。

首次隔离环境漏装 dsh-client-store，客户端出现 6 个类型错误。补齐后消失。新版对话包依赖 zod，缺失时测试加载报 `zod.z.string is not a function`，补齐后通过。React 19 初次检查因链接回 React 18 类型目录出现 TS2769，改用独立包目录后通过。初次全套运行因缺少 dsh-scope 等传递依赖，8 个测试文件无法加载，841 通过、2 跳过。补齐后 `import('@deepseek-ai/dsh-tools')` 可加载 defineTool。

最终命令和输出

- `node node_modules/typescript/bin/tsc -p tsconfig.json` 与 `node node_modules/typescript/bin/tsc -p tsconfig.client.json` 均退出 0。
- 通过 `DSH_UI_CONVERSATION_BUNDLE` 指向从本机 app.asar 提取的 dsh-client-ui-conversation/lib/client.js，SHA-256 为 91643CE81471C00A53A616CB4820CCBF4A7C8ED804E49F30D80198A828F14AEA。桌面文件与同版本 npm 文件字节不同。两份分别运行 `node node_modules/vitest/vitest.mjs run tests/stream-assembly.spec.ts` 均通过 3/3。
- 使用桌面文件运行 `node node_modules/vitest/vitest.mjs run --reporter=json --outputFile=results-final.json` 退出 0。48 个测试文件，946 个用例，942 通过，0 失败，4 跳过。跳过的是 card-images、images、storage、style-files 各一个符号链接用例。

## 更新顺序

1. package.json 的六项 DSH peer 范围均排除 0.4.0-rc.1，React peer 仅允许 18。按实际支持范围补充新版，保留已支持的旧范围。升级开发依赖并直接声明 zod，更新 pnpm-lock.yaml，核对 pnpm-workspace.yaml 的版本例外。按新版宿主重跑冻结安装、构建和 CI，保留旧版本回归。当前 engines.dsh 的下限已允许目标版本。
2. 更新 README 和日用切换脚本，区分桌面插件管理与 CLI 自定义 profile。先在隔离环境确认启用、重启、回滚和静态资产。桌面版验收需核对当前构建与安装哈希并通过浏览器四道门。
3. 新版 dsh-client-ui-chat 的 ChatView、ChatNodeSeat 和 stores.ts 支持 collapseTiming = next-input。最新一轮在下一次输入前可保持展开。src/client/folding.ts 只看 transcriptView，TurnCards 在折叠模式下会另画一份卡片。用两种折叠时机、手动开合、历史回放以及 run_code 嵌套调用检查卡片数量。若复现，按实际回合展示状态控制尾部副本。
4. 宿主仍声明 tool.call.toolview、conversation.input.dock、conversation.chat.turnTail、settings.section，保留 tool/result、tool/ptc-dispatch 的 meta 与调用标识。继续实机核查草稿、图片、样式、页面模式和同轮修复。宿主 session/prompt 仍仅声明 requestId、sessionId、mode、content、clientTimeZone，user-rpc 未记录已验证的工具来源。维持 ADR-016 对 @ToAssistant 的限制。

## 设置页修复

桌面 app.asar 中的 dsh-settings/lib/index.js 用 entry.options.id 作为设置命名空间。dsh-client-ui-settings/lib/client.js 的 ConfigFormController 按 namespace 查询，找不到时将状态设为 unavailable。插件的 cordis.patch.yml 声明 dsh-visualize-unified，旧设置页请求 dsh-visualize。该状态会禁用风格选项，手动配置示例也指向旧包。

已修正表单查询和 YAML 示例，保留设置页的槽位 ID。测试模拟宿主为未知命名空间返回 unavailable 表单。用 `node node_modules/vitest/vitest.mjs run tests/settings-section.spec.tsx --reporter=dot` 在仓库运行，修复前 11 通过、2 失败，分别是表单对象和 YAML 入口 ID。修复后 13 通过。

将改动复制至上述 React 19 隔离环境，重跑两项 tsc，均退出 0。指定桌面对话包运行 `node node_modules/vitest/vitest.mjs run --reporter=dot`，48 个文件通过，942 通过、4 个符号链接用例跳过、0 失败。openui-interaction 测试出现 React act 环境警告。

首次误用 tsdown 的 dist/cli.mjs，报 MODULE_NOT_FOUND。按包的 bin 声明运行 `node node_modules/tsdown/dist/run.mjs`，退出 0，生成客户端、服务端和声明文件。检查 lib/client.js，确认 forms.get(ENTRY_ID) 使用 dsh-visualize-unified，示例使用 @dsh-unified/visualize。隔离构建 SHA-256 为 2F8B1C6E00E9E52928E563E1F61BBF8F776C570ACCB4F95C71EEBB463511EBC2。

正式安装、桌面设置保存、浏览器交互和发布未执行。日用 profile 仍使用审查开始时的构建。
