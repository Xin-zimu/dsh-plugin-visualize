# DSH Desktop 0.4 实测

## 三项 P0 重启复测，2027-01-01

用 Node 的 zstdDecompressSync 读取六份 session.v4.jsonl.zstd，按相同问题
配对。耗时取 turn/start 到 turn/end，跨度取第一次开始到最后结束，含取消
和重试间隔。[记录摘要](retest-sessions.log)仅保留题目、模型、时间、工具与用量。

| 问题 | 上次含卡片（秒） | 本次取消次数 | 本次最后一轮纯文本（秒） | 本次总跨度（秒） |
| --- | ---: | ---: | ---: | ---: |
| 时移 | 67.572 | 2 | 13.838 | 162.480 |
| RC | 51.180 | 1 | 5.733 | 140.503 |
| 反向传播 | 39.009 | 2 | 7.507 | 162.346 |

旧会话用 qoder-cn/dfmodel，每题都有 visualize。新会话的首次请求记录为
qoder-cn/dfmodel，最终均为 deepseek-flash。六个新请求头均无 visualize，
三题均无卡片。五次中止均记录为用户取消，日志不足以判断等待原因。
时移题仍有两次 grep 并引用旧记录。正文给出了负相移，RC 的开头把
电压与电压变化率混淆，反传题忽略了激活重算。无法据此验收插件提速、
布局或卡片数学表达。

单独用 Electron 的 Node 模式导入桌面 app.asar 内的 Cordis、dsh-tools
0.4.0-rc.2 和已安装插件。使用真实 ToolsService、最小 systemPrompt、
skills 和 fs 替身，在选择 agent 工具注册表之前调用 apply。
初次[模拟 skill 的输出模式不完整](retest-desktop-red.log)，补齐
additionalProperties 后分别测试有无 skill。两者在[修复前](retest-desktop-before.log)
都抛 ToolRegistryUnavailableError。改用 getRegistration 后，
[本地构建](retest-desktop-build.log)和[安装副本](retest-desktop-after.log)
均能注册并提供指引。此实验可复现启动故障，未取得用户进程的异常栈。
[安装校验](retest-install.log)后，[桌面自动化](retest-smoke.log)在 G0 受阻。
未重启应用，未提交新问题。

## 三项 P0 复核，2026-12-31

[四个原会话](quality-four-trials.log)中时移题有三次文件读取，反传题的同一
VZ101 出现两次，模型随后只修改了边框。新工具在注册时能找到 skill 时
不提供磁盘路径，精简宿主保留文件入口。[定向检查](p0-targeted.log)覆盖
两个分支和成功回复的警告计数。新模型调用次数和端到端等待时间尚未测量。

[独立 Edge 布局](p0-edge-final.log)使用原会话最后一份 HTML，buildFrameDoc
开启 inlinePlots，在隔离的 sandbox iframe 中测试。测试页按父组件的相同
尺寸规则接收消息，React 父组件另由 frame-state.spec.tsx 测试。首次
--dump-dom 尚未收到报告。改用现有 plot-check 的有界本地 Edge 测量方法，
等实际计时器回报后读取结果。输入列宽 2200、720、320 像素，720 使用暗色。
日志的 dims 是各图宽、高和父容器高度，overflow 是文档横向溢出量。

| 卡片 | 宽屏下的宽 × 高 | 720 下的高度 | 320 下的高度 |
| --- | --- | --- | --- |
| 时移 | 1320 × 968 | 836 | 1008 |
| RC | 840 × 545 | 545 | 495 |
| 反向传播 | 840 × 515 | 515 | 432 |

9 项文档横向溢出量均为 0，内容高度均在 iframe 内。原卡 126 个滑块位置及
末值回放见[复核输出](p0-original-replay.log)。旧卡里的 4.6τ 近似值和
相位文案保留。新写法使用精确表达式、显式近似标记并区分带符号变化和
绝对值。实际 DSH 自动检查在 [G0](p0-smoke.log) 受阻。

## 主动调用测试，2026-12-30

### 公式位置

用户截图截至滑块和读数。用原卡片 visualization-03153501.whale.html、构建产物中的公式脚本和框架样式做 Edge --headless --dump-dom 独立测试。1250 px 宽时正文高 531 px，分式位于 499 至 527 px。测试副本把公式移到图前后，分式位于 4 至 32 px，见 compact-formula-position-edge.log。更新工具和技能提示，要求新卡片先显示公式、控件和读数。三项工具及技能 spec 通过 26 项，pnpm run typecheck 退出 0，pnpm run test --reporter=dot 通过 951 项，跳过 4 项，pnpm run build 成功。备份 ~/.dsh/visualize-backup-0.4-20261230-1735，校验桌面端 index.js 和技能文件一致。

### 本地公式渲染

用户确认上次重启后底部空白消失。pnpm add -D --save-exact katex@0.16.29 首次离线缺少元数据，联网安装成功。新增公式测试先失败，预期一个分式，实际为零。tsdown 初次构建未识别 ?raw，给两端配置文本加载后 pnpm run build 成功。客户端 747.61 kB，gzip 198.79 kB。pnpm run typecheck 退出 0。node node_modules/vitest/vitest.mjs run tests/frame-helpers.spec.ts tests/shell.spec.ts tests/tool.spec.ts tests/style.spec.ts tests/skill-actions-consistency.spec.ts --reporter=dot 通过 46 项。pnpm run test --reporter=dot 通过 951 项，跳过 4 项。

从构建产物提取公式脚本，用 Edge --headless --dump-dom 检测独立页面。首次测试脚本用字符串替换破坏了库源码，改为回调插入后测到 2 个 math 元素、2 个分式，块公式高度 37.8125 px，无效命令保留原文。桌面备份在 ~/.dsh/visualize-backup-0.4-20261230-1730。Get-FileHash 校验 6 个安装文件一致。见 compact-math- 日志。待同题实测。

重启后内置 deepseek-flash 高推理同题复测，2 轮共 48 秒，输入 20449、缓存读取 33664、输出 13034、总计 67147 token。直接调用 visualize 一次，无技能和资料读取，工具无错误。保存的 4510 字符 HTML 包含一个 data-viz-tex 块，无 CDN 引用。模型选择连续时间矩形窗，主瓣宽度 2/T。桌面实际显示待用户确认。

### 卡片底部空白

用户截图显示矩形窗图下方有大段空白。用 node --experimental-strip-types 调用 buildFrameDoc，把原卡片放进独立的 sandbox iframe，Edge --headless --dump-dom 读取父页面收到的高度。1250 px 宽时，从 48 px 起步旧版报告 485 px，从 800 px 起步旧版报告 800、800、800。改为测量和观察 body 后，800 px 起步报告 490、490、490。650 px 宽、48 px 起步报告 300、300、300。独立测试未加载 DSH 聊天布局，桌面回放待确认。

node node_modules/vitest/vitest.mjs run tests/frame-helpers.spec.ts tests/shell.spec.ts --reporter=dot 首次 18 通过、1 失败，预期 485 实际 800。修复后 19 通过。pnpm run typecheck 退出 0，pnpm run test --reporter=dot 950 通过、4 跳过，pnpm run build 退出 0。备份 ~/.dsh/visualize-backup-0.4-20261230-1723，Get-FileHash 校验桌面客户端一致。见 height- 日志。

### 简短图解与用量

重启后高推理同题实测 3 轮，日志 40 秒，界面 39 秒。输入 28218、缓存读取 68736、输出 10188、总计 107142 token。模型加载一次技能，未读额外参考文件，调用一次 visualize，生成 3115 字符 HTML，公式为纯文本。

从会话日志按 assistant/message 汇总 usage，按 turn/start 到 turn/end 计算耗时。内置 deepseek-flash 高推理回答矩形窗问题，5 轮合计 164 秒，输入 40442、缓存读取 172288、输出 46816、总计 259546 token。生成 HTML 的一轮耗时约 149 秒，输出 44741 token。前三次 read 读取 charts.md、design.md 和 quadratic-explorer.html。模型推理和工具参数均计入输出。

修改工具说明和技能，简单图解直接生成，按需查阅复杂内容。新增断言在修复前触发 1 个失败，修复后重复上方三项 spec 的命令，26 项通过。pnpm run typecheck 退出 0，pnpm run test --reporter=dot 通过 949 项、跳过 4 项，pnpm run build 退出 0。备份在 ~/.dsh/visualize-backup-0.4-20261230-1713。复制成功后 PowerShell 的日志管道报错，重新执行 Get-FileHash 确认四个文件一致。见 compact- 日志。待重启后同题对照。

首轮修改了工具说明、参数说明和技能，保留显式示例入口。用户在四个新会话中手动发送普通问题。通过本地会话记录中的 request/header、tool/call 和 turn/end 查验，四次都收到新版 visualize 描述，均未调用工具。矩形窗、时移和反向传播三题返回文字，要求一句话的定义题也返回文字。首轮备份位于 `~/.dsh/visualize-backup-0.4-20261230-1651`。

第二轮使用宿主支持的工具 guidance，在工具可用时加入图解判断规则。备份在 `~/.dsh/visualize-backup-0.4-20261230-1655`。两轮均运行 `pnpm run typecheck`、`node node_modules/vitest/vitest.mjs run tests/tool.spec.ts tests/style.spec.ts tests/skill-actions-consistency.spec.ts --reporter=dot`、`pnpm run test --reporter=dot` 和 `pnpm run build`。前后端类型检查和构建退出 0，26 项相关测试通过。全套 949 通过、四个符号链接用例跳过、零失败。见 proactive 和 proactive-guidance 日志。第二轮安装后 `Get-FileHash` 确认客户端、服务端和技能文件均与仓库一致，服务端 SHA-256 为 335A843DA2CC2D84559371F28C6E6DB7611EB28E2417B77F0C6AF49EED09F56F。

首次从命令行直接启动桌面应用后，更新器写日志报 EPIPE。启动命令已退出，主进程仍在运行。用户退出后通过 `Invoke-Item` 打开桌面快捷方式，`Get-Process *Harness*` 显示主窗口响应正常。

第二轮用 Node 的 zstd 解压读取两次矩形窗问题的会话记录。两次均有新版工具说明和系统引导，均已结束。默认推理直接回答文字，未调用工具。高推理先加载技能，再调用一次 visualize，提交 19129 字符的 HTML 源码，未使用 example:dtft，工具未报错。用 PowerShell 检查保存的 visualization-ec205d43.whale.html，找到一个 range 输入、两个 SVG 和 KaTeX。新卡片的显示和交互待用户确认。

2026-12-30，Windows，仓库 ff8bab7 加本次工作区改动，插件 0.1.1。桌面版使用本地 file 安装。

## 构建和启用

- pnpm 11.28.0 执行 `pnpm install --lockfile-only`、`pnpm install --frozen-lockfile`、`pnpm run typecheck`，均退出 0。锁文件生成时报告 28 个已弃用的间接依赖。12 个 DSH 开发依赖固定为 0.4.0-rc.1，Cordis 4.3.0，Schemastery 3.21.0，React 和 React DOM 19.3.1，zod 4.6.6。保留原有 peer 范围并增加新版。
- `pnpm run build` 和 `pnpm run test --reporter=dot` 均退出 0，详见 build.log 和 test.log。48 个文件通过，942 通过、4 个符号链接用例跳过。openui-interaction 有 React act 环境警告。
- 备份到 `~/.dsh/visualize-backup-0.4-20261230-1348`，包含插件目录、package.json、pnpm-lock.yaml、cordis.patch.yml。旧客户端哈希 B03974D7B7FCF5DDE9DF0CAA0C5039A13245A85E3820202893C27A73A5DBC756。
- 桌面 profile 已安装本地包。首次用 File.Replace 传空备份路径失败，改用 File.Move 覆盖暂存文件。更新已安装的 package.json 和 lib 三个文件，将 @dsh-unified/visualize 加到 dsh.profile.bundles。桌面进程重新加载，设置页出现「可视化」。桌面 profile 的 pnpm 锁文件沿用已有本地包记录。
- `Get-FileHash` 比较仓库和桌面安装副本，两边的 client.js 均为 2F8B1C6E00E9E52928E563E1F61BBF8F776C570ACCB4F95C71EEBB463511EBC2，index.js 均为 D1FD5F84ECEB4F30005182B9E972BEED80143AE5974583CED1AA1D9CAD1628F9。

## 桌面窗口观察

`node evidence/lib/probe.mjs --what=smoke --installed=<desktop插件lib> --out=evidence/dsh-0.4-desktop/smoke.json` 在 G0 报 BLOCKED，CLI 0.6.0/2.0 与扩展 0.7.1/2.1 不匹配，缺少 BSK_SESSION 和 agent tab。该次进程退出 1，按输出中的 BLOCKED 归为环境问题。随后使用 Windows 桌面窗口进行独立验证，以下为人工读屏记录。

1. 在项目工作区开启新会话，界面可用且无历史加载错误。一次输入「仅回复 DSH-SMOKE-043 中文 ASCII-1234 结尾」，完整显示。Enter 提交后输入框清空，用户消息出现，助手回复包含 DSH-SMOKE-043。
2. 设置 → 可视化 → 论文，配置写入 dsh-visualize-unified 的 style: paper。关闭重开设置仍选中论文。单次 visualize 调用生成 viz-a043-32274492.paper.html，卡片 VIZ-A043 显示在回答末尾。恢复默认后下一张生成 viz-b043-b0a3525d.whale.html。
3. 标准显示模式下，回答结束后折叠时，VIZ-A043 默认可见一张。切到「下次有新消息时」，确认配置写入 collapseTiming: next-input。VIZ-B043 完成后外层展开，内部「已调用工具」收起，回答末尾可见一张。展开内部工具列表后，回答前后各一张。发送一条纯文本消息后，上一轮折叠，恢复一张。
4. 恢复默认折叠时机后，手动展开上一轮和「已调用工具」，VIZ-B043 再次显示两张。收起后恢复一张。每次生成只有一个对应文件。TurnCards.tsx 的尾部副本与工具调用记录可以同时显示。延迟折叠本身未触发双卡。
5. 恢复后 cordis.patch.yml 的 SHA-256 与备份完全一致，均为 F5925743B85E472ADCE51B04CCE60221BB24439DB3F64C65618DA93C908CBF57。插件保持启用，测试会话保留。未保存全屏截图。

## 14:05 重复显示修复复测

DSH 0.4.0-rc.1 的折叠容器可以保留已挂载的工具行并设置 `hidden="until-found"`。工具卡片根据祖先的 hidden、data-turn-process-hidden 和 data-chat-motion 状态报告可见性。TurnCards 按会话和调用 ID 隐藏对应的尾部副本。

- `node node_modules/vitest/vitest.mjs run tests/turn-cards.spec.tsx --reporter=dot` 在修复前 26 通过、2 失败。HTML 和 OpenUI 的展开断言都预期尾部 0 张，实际 1 张。修复后 28 通过，涵盖隐藏、展开、折叠动画、卸载和跨会话隔离。
- `pnpm run typecheck`、`pnpm run build`、`pnpm run test --reporter=dot` 均退出 0。48 个文件，944 通过、4 个符号链接用例跳过、0 失败。见 dedup-build.log 和 dedup-test.log。
- 更新前备份到 `~/.dsh/visualize-backup-0.4-20261230-1402`。更新已安装的插件并重新加载桌面配置。`Get-FileHash` 验证仓库和桌面 client.js 均为 CD116C87D441C2218E7BE4ACA93E9686BE5120FD47CEF910E528187DBF4A8C76，index.js 均为 D1FD5F84ECEB4F30005182B9E972BEED80143AE5974583CED1AA1D9CAD1628F9。
- 再次运行 `node evidence/lib/probe.mjs --what=smoke --installed=<desktop插件lib> --out=evidence/dsh-0.4-desktop/dedup-smoke.json`，G0 因同一协议差异与缺少 agent tab 阻塞，进程退出 1。用 Windows 桌面窗口独立测试。新会话正常加载，整段输入、Enter 提交、消息和回复渲染均通过。按可见卡片整体计数，卡片标题和正文使用相同标记。

| 标准模式的折叠时机 | 卡片 | 工具收起 | 展开已调用工具 | 再次收起 |
| --- | --- | --- | --- | --- |
| 回答结束后 | OpenUI VIZ-C043 | 1 | 1 | 1 |
| 下次有新消息时 | HTML VIZ-D043 | 1 | 1 | 1 |
| 回答结束后，历史回合 | HTML VIZ-D043 | 1 | 1 | 1 |

展开时唯一的卡片在工具记录中，收起时在回答末尾。延迟折叠模式下对 VIZ-D043 重复展开两次，随后发送纯文本消息，上一轮自动收起后仍为一张。两张卡分别只生成一个文件。测试结束后恢复原设置，配置文件哈希与本轮备份相同，插件保持启用。

## 14:01 DTFT 请求的跨行数组

用 Node 的 zstdDecompressSync 读取对应本地会话，筛选该轮的 tool/call、tool/result 和 assistant/message。一次 visualize 调用，backend 为 openui，36 行源码只有一个 root 赋值。首个错误为 VZO125，随后模型明确回复失败。src/self-repair.ts 的 admitsFailure 会阻止再次提醒。截图里的两个文件是此前卡片去重测试和组件目录的改动。

用原始参数在临时目录验证。旧解析器拒绝原文，合成一行后通过。修复后按词法标记的括号深度切分赋值。原文通过 visualizeTool.execute 并保留 36 行。首次模拟缺少 session.id，触发工作区 fs.resolve，补上会话 ID 后成功。通过 unrun 加载 renderProgram，React 静态渲染输出 5212 字符，无错误。

- `node node_modules/vitest/vitest.mjs run tests/core.spec.ts --reporter=dot` 从 24 通过、1 失败变为 25 通过。初次全套测试中 openui-card 的旧断言仍要求合法跨行表达式失败，见 dtft-test.log。改为比较单双行输出并保留未闭合数组的失败断言，单独运行 openui-card 16 项通过。
- `pnpm run typecheck` 和 `pnpm run build` 退出 0。最终 `pnpm run test --reporter=dot` 退出 0，48 个文件，946 通过、4 个符号链接用例跳过、0 失败。见 dtft-build.log 和 dtft-test-final.log。
- 更新桌面安装前备份到 `~/.dsh/visualize-backup-0.4-20261230-1413`。Get-FileHash 核对两边 client.js 均为 A9A1F5651A0569043EECFCBEF8076E65351845D48EA89156CFBA460CCBB294ED，index.js 均为 2AB901DFB425CEAE12E9FBB8488D8E5DBE94C99814215D3C34D66BEA6D4CACF0。
- 用 Node 加载桌面安装的 index.js 和 jsdom 中的 client.js，模拟插件注册及会话存储。初次缺少 addEventListener，改用 jsdom 后补上 fetch。原始调用的输出为 `openui true 36 1 true`，表示原文一致、36 行、一个 OpenUI 卡片根节点、含 DTFT 文本。未向原会话发送消息。未保存对话或原始参数。

## DTFT 交互讲解，2026-12-30

桌面版 0.4.0-rc.1。用临时目录中的 KaTeX 0.16.29 将三个 LaTeX 公式转换为 MathML，保留原始公式注释。HTML 示例使用 dshViz.bind，直接对加窗余弦的有限样本求和。用 721 个频率点绘图，游标单独求值。`visualize` 的 HTML 创建请求 `source: "example:dtft"` 展开完整片段后再校验、保存。新会话使用 `/visualize 给我讲解一下DTFT`。

- 初次测试中 jsdom 的 URL 读取失败，改用仓库相对路径。关闭测试窗口前等待异步更新后，`node node_modules/vitest/vitest.mjs run tests/frame-helpers.spec.ts tests/lint.spec.ts tests/tool.spec.ts --reporter=dot` 通过 69 项。示例 lint 返回空数组。两次 `pnpm run typecheck` 和 `pnpm run build` 退出 0。初次和调整后分别运行 `pnpm run test --reporter=dot`，各 948 通过、4 个符号链接用例跳过、0 失败。见 lesson-build.log、lesson-test.log、lesson-recheck-test.log。日志中的本机路径已替换。
- 初次更新备份在 `~/.dsh/visualize-backup-0.4-20261230-1438`。第一次桌面调用只显示 12 字节的示例名。退出并重新启动 DSH 后重试，完整片段成功渲染。实测发现公式区多余的滚动条，调整排版、纵轴与游标交互。第二次更新的示例备份在 `~/.dsh/visualize-backup-0.4-20261230-1639`。
- 两次 `node evidence/lib/probe.mjs --what=smoke --installed=<desktop插件lib>` 均在 G0 因 CLI 与扩展协议差异、缺少 agent tab 阻塞，见 lesson-smoke.json 和 lesson-recheck-smoke.json。用桌面窗口独立验证输入、提交、渲染和交互。最终仓库和安装副本的 client.js 哈希均为 A9A1F5651A0569043EECFCBEF8076E65351845D48EA89156CFBA460CCBB294ED，index.js 均为 0FD8B4BCF119BB6B003EE3B58FD6D86DEABE685221E456D83E77AB2D9052A4BE。新会话卡片、仓库和安装副本的 HTML 哈希均为 B0C9CEE83F79213BE7304F54EB2AB0B45ADB8952D174162D9DDED0663010EA12。
- 16:40 新会话中，求和上下限、指数、信号模型和逆变换分式、积分上下限均可读，公式区无独立滚动条。点击频谱定位 0.5π，幅度 1.488，相位 −0.17π。延迟从 0 增到 1，时域右移一格，幅度仍为 1.488，相位变成 −0.67π。拖到 −0.5π，幅度 1.488，相位 0.67π。汉宁窗使两端样本衰减，旁瓣降低。N 从 16 调到 32 后主瓣变窄，频率从 0.35π 调至 0.62π 后双峰向外移动。重置恢复 16 点、0.35π、零延迟、矩形窗和幅度谱。

## 通用函数绘图与参数联动

2026-12-30，以 8121be9 为基线。用 `pnpm exec vitest run tests/frame-helpers.spec.ts -t dshViz.plot` 检查新增回归。缺少绘图接口时 [失败两项](plot-red.log)，实现连续图后 [通过两项](plot-continuous.log)。T 为 2、4、8 秒时，曲线包含峰值 1 和两侧零点，阴影边缘与零点一致，宽度依次是 1、0.5、0.25 Hz。保存值恢复后路径一致。另查极点和非有限值断线。

加入联动测试后，缺少离散绘制时 [失败一项](plot-linked-red.log)。补上样本后 [frame-helpers 通过 17 项](plot-linked.log)。核对五根样本茎线、固定曲线、联动读数、同帧合并和移除清理。`pnpm exec vitest run tests/lint.spec.ts tests/tool.spec.ts tests/frame-helpers.spec.ts` [通过 75 项](plot-targeted.log)。

独立 Edge 用 `node tmp/plot-check.mjs` 从技能读取示例，组装实际 frame 文档。第一次因 CRLF 读取失败，改为统一换行后直接 dump DOM 得到 pending。改用独立 headless 实例等待动画帧后读取 [结果](plot-edge.log)。宽度 280、720、360 px 时分别有 11、21、11 个标签，未见相交或越界。深色切换改变曲线颜色。越界直线在绘图区外的命中测试为空，外层 SVG 数量为一。

`pnpm run check` [退出 0](plot-check.log)，两个类型检查、954 项测试和构建通过，4 项跳过。桌面更新前备份到 `~/.dsh/visualize-backup-plot-20261230-220135`，仓库与安装 [8 个文件哈希相同](plot-install.log)。`node evidence/lib/probe.mjs --what=smoke --installed=<desktop插件lib> --out=evidence/dsh-0.4-desktop/plot-smoke.json` [G0 BLOCKED](plot-smoke.json)，CLI 与扩展协议不匹配，未设置 BSK_SESSION，缺少 agent tab。进程退出 1，未进入产品检查。桌面新会话待用户手动验证。

## 四题桌面实测

2026-12-30 22:06 至 22:11，用户手动提问并提供四张截图。四个会话的
请求头均含 `dshViz.plot`，模型标识为 `qoder-cn/dfmodel`。截图显示
DeepSeek-Flash · Qoder CN。推理档位未从记录确认。用 Node 的
`zstdDecompressSync` 读取会话，按 `assistant/message` 汇总用量，
从 `turn/start` 计时。工具结果时间代表返回确认，首图和首次可操作
时间需要录屏。见[汇总](plot-trial.jsonl)。

| 题目 | 首次绘图结果 (秒) | 整轮 (秒) | 输入 | 缓存读取 | 输出 | 总量 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 矩形窗 | 63.642 | 73.558 | 20356 | 94464 | 12101 | 126921 |
| 时移 | 31.865 | 35.999 | 14895 | 73984 | 5372 | 94251 |
| 反向传播 | 97.278 | 101.001 | 16287 | 116608 | 17636 | 150531 |
| 一句话 DTFT | — | 1.935 | 19941 | 未报告 | 358 | 20299 |

- 矩形窗直接生成双 SVG，随后两次修改滑块颜色，第一次缺少标题，
  第二次成功。截图中 T=3，第一零点 0.33，主瓣宽度 0.67。底部将
  幅度谱面积写为 1。这里应为带符号的频谱积分等于 w(0)，绝对值
  的全频积分发散。时域和频域横轴缺少单位。
- 时移先读技能，再用三个 `dshViz.plot` 和一个 `bind` 联动时域、
  幅度谱与相位谱。反向传播读技能与 design.md 后用自写 SVG 展示
  分支梯度相加。DTFT 只有一句文字。
- `node tmp/desktop-trial.mjs` 在 jsdom 中重放三个实际片段并派发
  input 事件。核对 T=1、3、6 的零点与宽度，时移 −1、0、1 秒的幅度
  重合与相位斜率，输入 −3、0、3 的损失和梯度。用各自保存的状态
  重建帧，滑块、路径与文本一致。见[回放结果](plot-replay.log)。
  桌面折叠时机、实际回放和首次交互时刻待测。

根据上述问题修订模型指引。再次运行 `pnpm run check` [退出 0](plot-guidance-check.log)，
954 项通过，4 项跳过。备份并安装后[核对五个文件](plot-guidance-install.log)。
本轮四题使用修订前的指引。

## 矩形窗复测

2026-12-30 22:18，用户手动发送相同问题。请求头含修订后的指引。
模型 `qoder-cn/dfmodel` 读取一次技能，调用一次 visualize，无更新。
工具在 33.786 秒返回，整轮 36.687 秒，输入 28702、缓存读取 58240、
输出 5315，总计 92257 token。首次可见与可操作时刻未知。
[会话汇总](plot-rect-retest.jsonl)

卡片使用一个 `dshViz.plot`，时域矩形宽度与频域阴影由同一滑块控制。
截图为 T=2，第一零点 0.50，主瓣宽度 1.00，峰值为 1。未再声称幅度谱
面积守恒。横轴仍写成归一化频率，补充指引以区分幅度归一化与频率单位。

保存的 HTML 只指定 `keyPoints: [0]`。用 `node tmp/rect-check.mjs`
在 jsdom 中检查阴影两边的曲线插值。T=0.5、1.3、2、3、4、6 时，
修复前有四处窗宽偏离零线，最大 4.6592 px。将阴影的可见端点加入
采样集合后，六个窗宽的偏差均小于 0.0001 px，状态恢复后路径一致。
[复测结果](plot-rect-retest.log)

新增回归先[失败](plot-band-red.log)，随后 [18 项帧测试通过](plot-band.log)。
`pnpm run check` [退出 0](plot-band-check.log)，955 项通过、4 项跳过。
更新桌面副本并[核对哈希](plot-band-install.log)。`node evidence/lib/probe.mjs
--what=smoke --installed=<desktop插件lib>` [G0 BLOCKED](plot-band-smoke.json)，
协议不匹配，缺少 BSK_SESSION 和 agent tab，退出 1。桌面重启后加载新版。

## 离散矩形窗采样图

2026-12-30，截图中的会话 6e35cfbf 使用了等宽伸缩块。将时域图改为
固定索引范围的茎线图，显示 73 个样本，窗内为 1，窗外为 0。保留
原滑块的范围、步长和状态键。频谱补上精确第一零点。
`node tmp/discrete-window.mjs` [检查结果](discrete-window.log)。
用 Node 解压原会话并核对更新参数的路径、标题、模式、后端、唯一
匹配文本和补丁输出，[全部一致](discrete-patch.log)。原会话的更新
需用户发送请求，独立预览已生成。

`node tmp/discrete-check.mjs` 在独立 Edge 中检查 360、850、1600 px
和 N=4、64。首次使用内部 SVG 的内容边界，修正为视口坐标后，
六组均无采样点重叠、标签相交或越界。[检查结果](discrete-edge.log)。
新增离散图生成提示，`pnpm run check` [通过](discrete-check.log)，
955 项通过、4 项跳过。桌面已备份并更新，[五个文件哈希一致](discrete-install.log)。

22:32 用户在原会话发送更新请求。Node 解压会话记录确认一次 read、
一次 visualize update，耗时 11.466 秒，78677 token。工具参数与
准备的补丁一致，原路径的保存副本和新结果的回放片段均与预览相同。
截图显示 N=4 时四根蓝色茎线、窗外灰色零点和宽度 0.500。
[会话确认](discrete-confirm.log)。通过 Node 标准输入运行重放检查，
首次使用临时脚本的相对导入路径失败，改用仓库根路径后
[五个窗长和状态恢复通过](discrete-saved.log)。

## 流式预览

2026-12-30，绘图版本 498cc5b 推送后开始。检查本地 0.4.0-rc.1 依赖
`dsh-client-ui-chat/src/client/conversation-nodes/turn-tail.ts` 的
`tailData`，只在 turn/end 时发布轮尾。工具行可在折叠时隐藏。
`dsh-client-ui-conversation/src/client/skeleton/ConversationContent.tsx`
在输入框上方挂载 dock。采用输入区预览和正式卡片交接。

最初三个回归[失败](plot-stream-red.log)，包括 source 读取、工具调用
过早清理和预览执行脚本。中途[空参数清理失败](plot-stream-first.log)，
修订后[通过](plot-stream-second.log)。新增折叠检查[失败两项](plot-stream-fold-red.log)，
隐藏行暂停挂载后[通过](plot-stream-fold.log)。主题切换测试
[首次失败](plot-stream-theme.log)，[第二次仍失败](plot-stream-theme2.log)，
改为每次加载直接发送最新前缀后[通过](plot-stream-theme3.log)。
中途类型检查发现测试 token 推断成单个字面量，改为 string。

六个相关 spec [通过 92 项](plot-stream-targeted.log)，包括两次调用间
插入正文、重放、取消、迟到分片、主题和两种折叠时机。
`node tmp/stream-edge.mjs` 在独立 Edge 的 allow-scripts 沙箱中分三次
发送矩形窗片段。先显示公式，再显示滑块，完整脚本到达时仍未执行。
替换为正式帧后执行一次，生成两张图，N=4 的宽度为 0.500。
四次采样各一帧。[浏览器结果](plot-stream-edge.log)

`pnpm run check` [退出 0](plot-stream-check.log)，961 项通过、4 项跳过。
桌面备份并更新，[11 个哈希一致](plot-stream-install.log)。
`node evidence/lib/probe.mjs --what=smoke --installed=<desktop插件lib>`
[G0 BLOCKED](plot-stream-smoke.json)，协议不匹配，缺少 BSK_SESSION
和 agent tab，退出 1。桌面实际出图时间、折叠和回放待用户验证。

## 流式预览桌面复核

2026-12-30 23:00。核对 desktop 与仓库的 client.js 和 index.js 哈希。
在 3e439707 会话中，`qoder-cn/dfmodel` 一次调用 visualize，无更新，
整轮 40.194 秒。输入 4629，输出 5552，缓存读取 40576，总计 50757。
会话记录、工具结果和保存文件的 HTML 一致。按 tool-call-chunks 的
time0 和 dt 还原 14 段参数。滑块标签在 32.288 秒到达，零点输出在
32.487 秒到达，脚本在 34.128 秒闭合，工具结果在 34.382 秒返回。
这些是参数和结果时间，截图只显示正式卡片。此次没有 data-viz-tex，
零点公式是普通文本。[会话汇总](plot-stream-desktop.log)

`node tmp/stream-desktop.mjs` 用原始分片重放，首次过早关闭 jsdom
导致观察器报错，等待一轮后重试。第 4 段出现 input，第 5 段出现
读数元素，预览期间脚本和 SVG 数量均为零。核对 N=5、21、33、65
的茎线数量、读数和状态恢复。截图 N=21 时第一零点为 0.299 rad/样点。
模型只提供窗内样本，未指定 keyPoints。重放中有插值偏差，N=33 时
第一零点距零线约 3.7 px。实际出图、操作时刻和折叠过程仍待确认。
[重放结果](plot-stream-desktop-replay.log)

## 流式预览时序与外部实现

用户确认重启后输入区先出现公式和滑块，生成结束后折叠和展开均只见
一张卡片。用户认为预览出现太晚，暂停开发。下表取四次矩形窗问题的
首次 visualize 调用，以 turn/start 为零点。Node 解压会话日志，
按 tool-call-chunks 的 time0 和累计 dt 找到第一段参数以及首次出现
完整 input 标签的分片。结果取同一 callId 的 tool/result。
这些时间是数据到达时刻，实际绘制需要录屏测量。[原始汇总](plot-stream-timing.jsonl)

| 会话前缀 | 首段参数 (s) | 滑块标签 (s) | 工具结果 (s) | 滑块提前 (s) | 整轮 (s) |
| --- | ---: | ---: | ---: | ---: | ---: |
| fb6fe3e1 | 57.657 | 59.639 | 63.642 | 4.003 | 73.558 |
| 43d0aad5 | 30.052 | 31.888 | 33.786 | 1.898 | 36.687 |
| 6e35cfbf | 18.439 | 19.007 | 21.056 | 2.049 | 26.390 |
| 3e439707 | 31.688 | 32.288 | 34.382 | 2.094 | 40.194 |

四次均为 qoder-cn/dfmodel，生成内容和插件版本有差异。最后一轮
首段参数到达前已过去整轮的 78.8%。把预览刷新间隔从 150 ms 缩到
50 ms 只能影响已有分片的调度。首段参数之前没有图形内容可供展示。

- dsh-visualizer 以助手步骤建立正文节点，分块解码 HTML，读取标题
  和加载提示。按动画帧合并更新，最小间隔 50 ms。文档完成后在预览帧
  内协调 DOM 并执行脚本。工具调用被记录后隐藏流式节点，正式工具行
  接手，折叠后可用轮尾。它使用的事件名为 assistant/chunk。
  [节点](https://github.com/abiddotdev/dsh-visualizer/blob/af61080/src/client/stream-node.ts)
  [参数解析](https://github.com/abiddotdev/dsh-visualizer/blob/af61080/src/client/partial-args.ts)
  [调度](https://github.com/abiddotdev/dsh-visualizer/blob/af61080/src/client/stream-bridge.ts)
  [渲染](https://github.com/abiddotdev/dsh-visualizer/blob/af61080/src/client/shell.ts)
- VIE 以调用 ID 锚定正文节点，消费 assistant/live-chunk。文档按完整
  块验证并显示，图形块的 HTML 字段闭合后可在 JavaScript 生成期间
  先显示静态图。最终确认时启用脚本。代码分别记录预览、就绪和可见
  时间，并检查图形是否有实质内容。
  [正文节点](https://github.com/alccs/dsh-visual-intelligence-engine/blob/9c4d0e8/src/view/flow-answer.js)
  [块解析](https://github.com/alccs/dsh-visual-intelligence-engine/blob/9c4d0e8/src/shared/preview.js)
  [激活](https://github.com/alccs/dsh-visual-intelligence-engine/blob/9c4d0e8/src/runtime/preview.js)
  [测量](https://github.com/alccs/dsh-visual-intelligence-engine/blob/9c4d0e8/src/view/generated.js)

两仓库仅做源码核查。VIE 的演示包含离线截图，声明的宿主范围低于
0.3.0。未在本机 DSH 0.4.0-rc.1 上安装两者。恢复研究时优先测量
首张有意义的图和首次可操作时间。复杂问题可先输出一个独立的图解
再继续解释。单图问题优先缩短首次工具调用前的等待时间。
[VIE 演示与版本](https://github.com/alccs/dsh-visual-intelligence-engine/blob/9c4d0e8/README.md)
