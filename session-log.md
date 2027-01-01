# Session Log

Current working state. The last session overwrites the top block and appends
to the history. If you are an agent starting work, read this first.

---

## 1. Current version

### 2027-01-01 推送前交接，暂停开发

用户要求推送后暂停。git log、git status、Get-ChildItem、Get-NetTCPConnection
复查，36 个修改和 107 个未跟踪文件均属于前几轮项目工作，3093 无监听。
git ls-remote 与 git rev-parse 显示推送前 main 和 origin/main 均为 498cc5b。
git diff --cached --check 退出 0。未纳入本机截图、临时文件、构建目录或用户配置。
沿用本次[全量检查](evidence/dsh-0.4-desktop/retest-legend-check.log)，之后未改产品代码。
不变更版本号和发布标签。恢复工作时先观察重启后的桌面卡片与实际等待时间。

### 2027-01-01 图例、图下注释与动态读数排版

用户指出 DSH 正文排版正常，问题在插件图例与说明。git log、git status、
Get-ChildItem、Get-NetTCPConnection 复查 main 498cc5b，已有 35 个修改、94 个
未跟踪文件，近期写入来自上一轮工作，3093 无监听。保留原有改动、会话及
DSH 正文，未发布、推送或重启桌面。

曲线标签作为纯文本进入 HTML 图例，按系列换行。新增局部 MathML 排版，
覆盖梯度、指数、下标与简单分式，处理滑块更新的文本。显式 TeX 继续交给
KaTeX。限制识别区域，排除代码、编辑区、链接和手写 SVG，支持手动关闭。

- pnpm exec vitest run tests/frame-helpers.spec.ts
  [先失败 2 项](evidence/dsh-0.4-desktop/retest-legend-red.log)，
  [33 项通过](evidence/dsh-0.4-desktop/retest-legend-frame.log)。补充全微分和
  纯文本对照后[先失败 1 项](evidence/dsh-0.4-desktop/retest-legend-extra-red.log)，
  [34 项通过](evidence/dsh-0.4-desktop/retest-legend-extra.log)。
  [pnpm run check](evidence/dsh-0.4-desktop/retest-legend-check.log) 退出 0，
  类型检查、构建通过，48 文件，984 通过、4 跳过。
- node tmp/legend.mjs 独立 Edge 读取 e0270563、f149cd1d、3834bec9 的原 HTML，
  使用 buildFrameDoc、沙箱 iframe 和相同的父容器尺寸规则。检查 840、720 暗色、
  320、2200 四种列宽，改变滑块并复位，量取分式位置和溢出。
  [初次](evidence/dsh-0.4-desktop/latest-legend-first.log)时移公式垂直多 1px，
  改为块布局并放大图例分式后[复跑](evidence/dsh-0.4-desktop/latest-legend-size.log)
  和[最终结果](evidence/dsh-0.4-desktop/latest-legend-final.log)均为 12 组通过。
  同目录 legend-rc.png、legend-gradients.png、legend-phase.png 和两张窄屏或暗色
  截图来自独立回放。没有将原卡 HTML 或用户请求头复制进仓库。
- Copy-Item、File.Move、Get-FileHash [备份并核对 9 份文件](evidence/dsh-0.4-desktop/retest-legend-install.log)，
  新增文件 src/label-math.ts。Electron Node 模式加载桌面 dsh-tools 0.4.0-rc.2
  和[安装副本](evidence/dsh-0.4-desktop/retest-legend-installed.log)三种顺序均可注册。
  node evidence/lib/probe.mjs --what=smoke 指向 desktop，
  [G0 退出 2](evidence/dsh-0.4-desktop/retest-legend-smoke.log)，协议不一致且无活动会话。
  git diff --check 见[记录](evidence/dsh-0.4-desktop/retest-legend-diff.log)。

**待确认** 新进程内的实际桌面显示。自动识别只覆盖常见形式，复杂公式仍需显式 TeX。

### 2027-01-01 公式排版与三项 P0

git log、git status、Get-ChildItem、Get-NetTCPConnection 复查 main 498cc5b，
已有 35 个修改和 82 个未跟踪文件，含上一轮会话记录和 Edge 测量。近期
写入均与先前工作相符，3093 无监听。保留用户会话，未发布、推送或重启应用。

支持分区指引的宿主在启动时就省略磁盘路径。保留无指引且未注册 skill 的
精简宿主文件入口。正文使用 Markdown 数学提示，卡片仅处理显式公式。加入
简单分式、指数分组和重复关系符兼容。普通 HTML 流程图也受内嵌尺寸约束。
新指引区分一阶变化为零与函数独立。没有改写已保存的讲解和脚本。

- pnpm exec vitest run tests/tool.spec.ts tests/frame-state.spec.tsx tests/frame-helpers.spec.ts
  [旧实现失败 5 项](evidence/dsh-0.4-desktop/retest-format-red.log)，
  [定向通过 62 项](evidence/dsh-0.4-desktop/retest-format-target.log)。
  更新技能示例、指数括号和断言后，[pnpm run check](evidence/dsh-0.4-desktop/retest-format-check.log)
  退出 0。类型检查和构建通过，48 文件，981 通过、4 跳过。
- node tmp/p0-format.mjs 使用独立 Edge 沙箱和当前 buildFrameDoc 复放三张原卡，
  按 VisualizeCard 的宽高规则模拟外层。[首次](evidence/dsh-0.4-desktop/latest-format-edge.log)及
  [最终](evidence/dsh-0.4-desktop/latest-format-final.log)均退出 0。九个原卡尺寸组合无内部溢出，
  宽屏 243 个滑块位置数值相符。新增公式样例在三个宽度下测量分子分母及
  底数指数的边界位置。原时移卡单个约等号，历史 RC 百分比和反传零点文字仍按原脚本。
- node --input-type=module 读取[原请求头](evidence/dsh-0.4-desktop/retest-format-paths.log)。
  Electron Node 模式首次测试脚本因字符串替换破坏美元符号[语法错误](evidence/dsh-0.4-desktop/retest-format-build.log)。
  修正脚本后，桌面 dsh-tools 0.4.0-rc.2、真实 ToolsService 和提示服务替身分别加载
  [构建](evidence/dsh-0.4-desktop/retest-format-build-final.log)和[安装副本](evidence/dsh-0.4-desktop/retest-format-installed.log)。
  skill 先注册、后注册和未注册时都有指引且无文件提示。工具描述从 2115 降为 1479 字符。
- Copy-Item、File.Move、Get-FileHash [备份、替换 7 份，校验 8 份](evidence/dsh-0.4-desktop/retest-format-install.log)。
  node evidence/lib/probe.mjs --what=smoke 指向 desktop，
  [G0 退出 2](evidence/dsh-0.4-desktop/retest-format-smoke.log)，协议不一致且缺活动会话。
  git diff --check 结果见[记录](evidence/dsh-0.4-desktop/retest-format-diff.log)。

**待确认** 应用重启后真实问答的工具选择、等待时间、聊天正文数学标记及讲解语义。
本轮没有提交模型请求。独立浏览器测量仅验证卡片，不验证宿主正文。

### 2027-01-01 15:31 三题再次复测

git log、git status、Get-ChildItem、Get-NetTCPConnection 复查 main 498cc5b，
112 项既有改动含上轮恢复日志，近期写入均可核对，3093 无监听。仅核查
用户提交的测试和记录证据，未改产品代码、安装或桌面配置。

- node --input-type=module 解压会话。[本次与首次出卡](evidence/dsh-0.4-desktop/retest-latest.log)
  对照[中间纯文本轮次](evidence/dsh-0.4-desktop/retest-sessions.log)。
  本次 deepseek-flash 三个新会话都有指引，各一次 create，保存的 HTML 与调用一致。
  旧有卡片基线是 qoder-cn/dfmodel。不能由耗时差判定插件本身的性能变化。
  三个请求都含 skill 和磁盘提示，时移仍读一次、搜索三次。反传出现 VZ101
  后没有外观更新。Get-FileHash 桌面与本地两份构建一致，摘要同上轮安装校验。
- node tmp/p0-latest.mjs 用本地 buildFrameDoc 与独立 Edge sandbox iframe
  复放保存的 HTML。按 VisualizeCard 的绘图数量和高度上限模拟外层尺寸。
  [初次](evidence/dsh-0.4-desktop/latest-edge.log)和[延长等待](evidence/dsh-0.4-desktop/latest-edge-final.log)
  均只收到 8 份报告，缺 RC 宽屏，退出 1。扩大浏览器视口后
  [收到全部 9 份](evidence/dsh-0.4-desktop/latest-edge-visible.log)，退出 0。
  2200、720、320 三宽度仅反传 320 出现 31px 内部纵向滚动。宽屏逐位置
  核对时移 81、RC 101、反传 61 个滑块位置，按显示精度均相符。
  时移显示等号紧接约等号，RC 百分比和反传舍入值仍用等号。反传 x=0.25
  时权重梯度为零，权重从 0.8 变为 0.81 后损失增加约 3.91×10⁻⁷，
  原卡所称权重无影响不成立。git diff --check 退出 0。

**待确认** DSH 实际首帧、滚动及同模型多次对照。工具日志无法直接测量首帧。

### 2027-01-01 15:30 桌面应用恢复

Get-Content 检查用户提供的 07-24-26Z host 报告。rc.2 的 compaction-basic
拒绝 compactionRetries，command-compact 因此等待。旧版 dsh-subagent-codex
被跳过，未修改它的兼容性策略。报告未指向 visualize，也未说明进程退出
的唯一原因。git log、git status、Get-ChildItem、Get-NetTCPConnection 复查
main 498cc5b，105 项已有改动包含上轮记录，近期写入为本会话产物，3093 无监听。

- Electron Node 模式读取桌面内置 YAML、Cordis 和 BasicCompactionEngine，
  用最小 sessionProjections 替身[复现旧配置异常并验证单项删除](evidence/dsh-0.4-desktop/retest-crash-config-preflight.log)。
  Copy-Item、File.Move、Get-FileHash [备份并更新](evidence/dsh-0.4-desktop/retest-crash-backup.log)
  desktop 的 cordis.patch.yml，只移除 compactionRetries。实际配置
  [重新加载成功](evidence/dsh-0.4-desktop/retest-crash-config-after.log)。
- Start-Process [启动桌面](evidence/dsh-0.4-desktop/retest-crash-startup.log)并通过第二次启动
  [唤起原窗口](evidence/dsh-0.4-desktop/retest-crash-health.log)，本机根路径匿名 GET
  返回 401。Get-Process、Get-CimInstance、Get-ChildItem [86 秒复查](evidence/dsh-0.4-desktop/retest-crash-final.log)
  主窗口有响应，host 运行中，无新增崩溃日志。git diff --check 退出 0。
  没有改项目代码或提交新问题。待确认真实会话的出卡情况。

### 2027-01-01 重启复测与启动修复

git log、git status、Get-ChildItem、Get-NetTCPConnection 检查 main 498cc5b，
原有 35 个修改、59 个未跟踪文件来自前几轮开发与试用。无近期并发写入，
3093 无监听。保留既有工作。未提交、推送或发布。

- node --input-type=module 解压并对比[六个会话](evidence/dsh-0.4-desktop/retest-sessions.log)。
  重启前 3/3 出卡，重启后 0/3。五次用户取消，最终模型也有变化。
  [逐题记录](evidence/dsh-0.4-desktop/README.md)包含计时口径和数学问题。
- pnpm exec vitest run tests/tool.spec.ts [先失败 2 项](evidence/dsh-0.4-desktop/retest-red.log)。
  上次新增的 skill 检测过早调用 tools.get。改用 getRegistration 后
  [13 项通过](evidence/dsh-0.4-desktop/retest-tool.log)。
  [pnpm run check](evidence/dsh-0.4-desktop/retest-check.log) 退出 0，类型检查和构建通过，
  48 文件，979 通过，4 跳过。
- 全局 dsh --version 为 0.2.1-rc.5。使用桌面 Electron 的 Node 模式和内置
  dsh-tools 0.4.0-rc.2 隔离复现。首次模拟 skill 缺少 additionalProperties，
  修正测试输入后，旧安装在有无 skill 时均抛 ToolRegistryUnavailableError，
  新构建和新安装均成功注册。PowerShell Copy-Item、File.Move 备份并替换
  desktop 的两份文件，Get-FileHash [四份一致](evidence/dsh-0.4-desktop/retest-install.log)。
  node evidence/lib/probe.mjs --what=smoke 指向 desktop 退出 2，
  [G0](evidence/dsh-0.4-desktop/retest-smoke.log) 协议不一致且缺少活动会话。
  未重启用户应用。git diff --check 结果见[日志](evidence/dsh-0.4-desktop/retest-diff.log)。

**待确认** 新进程的请求头是否恢复 visualize，以及相同模型下的三题实测。
现有日志未记录桌面进程抛错栈，无法断定缺失工具的唯一原因。

### 2026-12-31 三项 P0

用户指定减少无关读取和二次修改、统一教学图宽高和滚动、改善数学表达。
git log、git status、Get-ChildItem、Get-NetTCPConnection 检查，main 498cc5b，
原有 32 个修改和 43 个未跟踪文件来自此前试用。近期写入均为本会话的
四题记录。3093 无监听。保留原改动和历史会话，未发布或推送。

按工具注册情况保留无 skill 宿主的文件入口，HTML 检查结果只返回一次。
内嵌绘图根据实际 SVG 数量限宽，多图允许长到 1440px。仅接受自身 iframe
且令牌匹配的尺寸消息。增加显式近似输出和公式分隔符兼容。数学方向、
精确计算和按图名引用写入模型指引。预览开发仍暂停。

- pnpm exec vitest run 相关测试，[初次 5 失败](evidence/dsh-0.4-desktop/p0-red.log)，
  其中工具测试替身缺 get，补齐后[复现重复 VZ101](evidence/dsh-0.4-desktop/p0-warnings-red.log)。
  工具 12 通过，三份 58 通过。公式单项先失败，再通过全部 29 项帧测试。
  最终[九份定向测试](evidence/dsh-0.4-desktop/p0-targeted.log)139 通过。
  pnpm run typecheck 退出 0，[pnpm run check](evidence/dsh-0.4-desktop/p0-check.log)
  类型检查与构建通过，48 文件，978 通过、4 跳过。更新文档后复跑
  capability-consistency 12 通过。各命令见同目录 p0-*.log，路径已简化。
- node --input-type=module 在 jsdom 重放原卡 126 个位置。独立 Edge 首次
  --dump-dom 收到 0 份报告，改用有界等待后两次均通过 9 个尺寸组合。
  见[测量说明](evidence/dsh-0.4-desktop/README.md#三项-p0-复核2026-12-31)。
- PowerShell Copy-Item 备份、File.Move 更新 desktop，Get-FileHash
  [11 份一致](evidence/dsh-0.4-desktop/p0-install.log)。node evidence/lib/probe.mjs
  --what=smoke 指向 desktop，G0 缺 BSK_SESSION 和活动 agent-window，退出 2。
  git diff --check 退出 0，仅换行提示。

**待确认** 用户重启后的桌面实测。独立 Edge 没有运行 DSH，不能据此判定
模型不再额外读文件、公式语义一律正确或真实首图提速。

### 2026-12-31 四道自然提问桌面复核

用户提交四张截图。git log、git status、Get-ChildItem、Get-NetTCPConnection
复查，近期写入均为本会话上一轮质量改动，3093 无监听。Get-FileHash
比对 desktop 和构建客户端、服务端一致。node --input-type=module
解压四个会话并用 buildFrameDoc、runFrame 重放三张原卡，
[时序、用量与滑块核对](evidence/dsh-0.4-desktop/quality-four-trials.log)退出 0。
四个会话均加载新指引，正文无 data-viz-tex。三张 HTML 卡片，
一句话 DTFT 无工具调用。三卡共 126 个滑块位置，末值重放 SVG 一致。

时移整轮 67.572 秒，读取三个参考文件。RC 51.180 秒，99% 时间用
4.6τ 近似，最大偏差 1.5511 ms。反传 39.009 秒，二次调用只改边框。
DTFT 2.028 秒。时移的负相位差随正频率递减，卡片“线性增加”
表述不严谨。RC 和反传正文说卡片在上面，截图里位于下方。时移截图
显示卡内滚动。四轮在时间上重叠，无配对基线，首图和可操作耗时未知。
本轮仅记录实测，未修改产品或已保存的会话。git diff --check 退出 0。

### 2026-12-31 等待、数学读数、跨题型和版本说明

用户指定评估第三节前四项，本次授权覆盖试用阶段对主动修改绘图的限制。
流式预览仍暂停。git log、git status、Get-ChildItem 和 Get-NetTCPConnection
复核，main 498cc5b，原有 23 个已修改、31 个未跟踪文件对应上轮试用。
最初 15 分钟内有交接写入，保持只读至复查无近期写入，3093 无监听。
保留原改动。未提交、推送、改标签或发布。

精简工具说明和技能摘要，保留简单任务直接调用、简答免卡和精确补丁规则。
聊天正文禁用卡片专用公式标签。增加绘图坐标简写，修正大偏移小区间重复
刻度。data-viz-sig 选择读数有效数字，显式缺失的结果显示破折号。
用 jsdom 执行说明里的示例，测试幅度与时移、RC 时间常数、反传梯度
和数值微分。统一 README、架构、迁移矩阵、语言和目录，包版本保持
0.1.1。仓库地址改为与 origin 一致。文档标出 Row 和 Button 参数位置的
既有差异，未改渲染行为。

- pnpm exec vitest run tests/tool.spec.ts tests/frame-helpers.spec.ts
  tests/capability-consistency.spec.ts --reporter=dot
  [首次 8 失败、39 通过](evidence/dsh-0.4-desktop/quality-red.log)。
  [修改后 47 通过](evidence/dsh-0.4-desktop/quality-targeted-first.log)，
  有 3 次 jsdom 关闭后回调异常，改为等待 settle。
  [pnpm run typecheck](evidence/dsh-0.4-desktop/quality-types-first.log) 退出 0。
  增加工具示例实跑，[一次文件 URL 失败](evidence/dsh-0.4-desktop/quality-targeted-second.log)。
  改由 Node 加载宿主模块，runFrame 继续创建各自的 jsdom 窗口。
  [单项 26 通过](evidence/dsh-0.4-desktop/quality-frame.log)，
  [三份测试 48 通过](evidence/dsh-0.4-desktop/quality-targeted.log)。
- [pnpm run check](evidence/dsh-0.4-desktop/quality-check.log) 退出 0，
  类型检查、构建通过，48 个文件，972 通过、4 跳过。
  Node 标准输入核对发现 6 个组件与 3 个函数示例声明有偏差。更新后
  [参数表核对](evidence/dsh-0.4-desktop/quality-catalog.log) 48/48、17/17。
  [一致性单项复测](evidence/dsh-0.4-desktop/quality-docs.log) 12 通过。
  四部分文本按 JS 字符串长度计 7399 → 4287，减少 42.1%。日志清理本机路径和行尾空格。
- Copy-Item 备份 desktop，File.Move 更新，Get-FileHash 对照
  [9 个文件一致](evidence/dsh-0.4-desktop/quality-install.log)，客户端 CFF681DA…。
  node evidence/lib/probe.mjs --what=smoke 指向 desktop 安装目录，
  [G0 BLOCKED](evidence/dsh-0.4-desktop/quality-smoke.log)，bsk daemon
  不可达，退出 2。未进行桌面操作或代发提问。git diff --check 退出 0，有换行提示。

**待确认**  用户重启桌面后的普通问题实测。按 PLAN 同模型、同推理档、
新会话记录首图、可操作时间、整轮耗时、调用与用量。字符数不能换算成耗时。
固定用例不能代表模型主动选图率或所有数学内容的正确性。

### 2026-12-31 桌面重启后复核

用户提供重启后的截图。session-3e439707 第一轮仍显示唯一的矩形窗卡片，
第二轮只有文字。N=21，左图窗外两侧仍有零点，右图和第一零点读数
0.299 rad/样点保持一致。结合[源码和重放记录](evidence/dsh-0.4-desktop/plot-repair-n21.log)
确认跨轮修改后重启恢复。桌面展开工具详情仍待核对，折叠与展开已有
自动化测试覆盖。原回复中的公式标签仍显示为文本。仅更新日志，核对
Git 状态、近期写入、端口、客户端哈希 FD0E0F45…，运行 git diff --check。

### 2026-12-31 N=21 原卡追问

用户截图显示 session-3e439707 的原卡在第一轮原位置，第二轮只显示
文字。核对 Git 状态、近期写入、端口和安装哈希。node --input-type=module
解压会话，第二轮一次 update 精确替换时域采样循环，磁盘与结果一致。
buildFrameDoc 和 jsdom 重放 N=5、21、33、65，频谱 SVG、滑块和读数
一致。N=21 时窗内 21 点，窗外 50 点。见[复核输出](evidence/dsh-0.4-desktop/plot-repair-n21.log)。
桌面重开与折叠状态仍待用户确认。第一轮正文含 data-viz-tex 标签，
截图显示原文。检查日志时首次遇到无 data 的事件，补空值后确认标签
来自第一轮 assistant/message。仅记录结果，运行 git diff --check。

### 2026-12-31 桌面局部修改复核

用户截图显示两次追问后各有一张卡片在原回复中。核对 Git 状态、近期写入、
3093 端口和客户端 SHA-256，安装与构建均为 FD0E0F45…。
用 node --input-type=module 解压三份会话日志，按调用顺序逐次套用
old_str/new_str，比对结果和磁盘文件。首次按结果 callId 查找失败，
改用同一会话的 visualize 调用顺序，四次补丁均精确匹配。

session-99009459 的离散窗在 N=4 时已有 65 个窗外零点，修改了圆点
大小、颜色、描边和时域说明。session-396ec8fc 的连续窗在 T=0.50 ms
时新增 10 个窗外圆点和图注。两者均在第二轮执行两次 update。
用 buildFrameDoc 和 jsdom 重放每版，离散 N=4、21、64 和连续 T=0.5、
1、5 ms 的频谱 SVG、滑块和读数均相同。见[复核输出](evidence/dsh-0.4-desktop/plot-repair-desktop.log)。
本轮只记录结果，运行 git diff --check。原 session-3e439707 仍只有
创建记录，N=21 原卡的跨轮修改和重开会话待确认。

### 2026-12-31 新对话交接：矩形窗局部修复

用户启动 PLAN 第 3 项，流式预览开发继续暂停。基于 main 498cc5b，
本地未提交。按 AGENTS.md 核对 Git 日志、状态、近期写入和 3093 端口。
按 [ADR-017](docs/decisions/ADR-017-CROSS-TURN-HTML-REPAIR.md) 给成功的
HTML update 加标记。原调用位置显示最新结果，沿用会话和路径的参数状态。
同轮保留原调用 ID 和序号。更新模型指引，要求精确匹配最小片段。

两次单项回归先红，跨轮出现两张卡，同轮丢失原调用位置。
首次类型检查因测试标记推断为 string 失败，补上 TurnCard 类型。
运行 pnpm exec vitest run tests/turn-cards.spec.tsx tests/fragment.spec.ts
tests/frame-state.spec.tsx tests/tool.spec.ts，86 项通过。pnpm run typecheck
通过。 [pnpm run check](evidence/dsh-0.4-desktop/plot-repair-check.log)
类型检查和构建通过，48 个文件，963 项通过，4 项跳过。git diff --check
通过，有换行提示。回归输出见同目录 plot-repair-red、anchor-red、targeted 日志。

node tmp/repair-check.mjs 在历史卡副本上只改左图采样循环。
N=21 时 21 个非零样点、50 个窗外零点。N=5、21、33、65 的右图 SVG
与读数一致，重放通过。过期、缺失、歧义、非法补丁均拒绝，文件未变。
见[本地验证](evidence/dsh-0.4-desktop/plot-repair-local.log)。

已备份并安装 desktop，9 个文件的 Get-FileHash 均匹配。
见[安装记录](evidence/dsh-0.4-desktop/plot-repair-install.log)。
node evidence/lib/probe.mjs --what=smoke 在 G0 返回 BLOCKED，退出码 1，
bsk daemon 不可达。[环境记录](evidence/dsh-0.4-desktop/plot-repair-smoke.json)。
待用户用桌面快捷方式重启，在 session-3e439707 的「矩形窗越长，频谱主瓣越窄」
原会话发送「左图补上窗外的零点」，核对原位置、唯一卡片、N=21 和右图，
再重新打开会话检查。禁止 Computer Use，用户亲自发送。

### 2026-12-30 外部仓库源码调研

按用户意图在 tmp/stream-research 克隆 VIE main 6802fbd 和
dsh-visualizer master af61080。后者完整传输中断，改用浅克隆并
检出 src、tests、vendor。双方 Git 状态干净。核对 VIE 0.35.0 的
局部修改、锚点、状态恢复，及 dsh-visualizer 0.9.0 的评论与错误重绘。
VIE 公开源码检查通过 25 项，独立修订检查通过。dsh-visualizer
首次测试缺少宿主快照映射，链接 vendor 后 7 个文件通过 51 项。
见[调研记录](docs/reports/2026-12-30-VISUAL-REPOSITORIES.md)和
[命令输出](evidence/dsh-0.4-desktop/related-repos.log)。
本次只记录研究，流式预览继续暂停。未在 DSH 安装外部仓库。

### 2026-12-30 暂缓流式预览开发

用户确认桌面输入框上方先出现公式和滑块，结束后折叠与展开各有一张
可见卡片。因等待时间长、预览窗口短，按用户要求暂停开发。流式版本
仍在本地，已安装。仅记录实测和源码调研，未改代码、构建或安装。

用 Node 的 zstdDecompressSync 读取四个 Qoder CN 矩形窗会话，
按首个 visualize 的 tool-call-chunks 时间戳计算首段参数和完整
滑块标签相对 turn/start 的时间。首段参数在 18.439 至 57.657 秒，
滑块仅比 tool/result 提前 1.898 至 4.003 秒。复核两个仓库的固定
提交，详见[时序与外部实现](evidence/dsh-0.4-desktop/README.md#流式预览时序与外部实现)。
执行 git status、git log、端口与文件时间检查、git diff --check。
本轮无产品测试。

### 2026-12-30 流式预览桌面会话复核

用户提供 session-3e439707 的正式卡片截图。核对安装哈希与仓库构建，
Node 解压会话记录，得到一次 visualize、两张联动图、14 段参数。
第 4 段带完整滑块，第 5 段带零点读数。整轮 40.194 秒，50757 token。
运行 `node tmp/stream-desktop.mjs` 重放实际片段。首次在 jsdom
关闭窗口时仍有 MutationObserver 待处理，等待一个事件循环后复测通过。
预览无脚本和 SVG，正式卡片四个窗长和状态恢复通过。保存的图只列窗内
样本，未指定精确零点。截图和日志无法测量实际首屏时间与折叠过程。
本次只更新[实测记录](evidence/dsh-0.4-desktop/README.md#流式预览桌面复核)。

### 2026-12-30 绘图推送与流式预览

用户要求先推送绘图版本，再继续 PLAN 第 2 步。清理证据日志行尾空白后，
`git diff --cached --check` 通过。提交 498cc5b，`git push origin main`
成功，`git ls-remote origin refs/heads/main` 确认远端为
498cc5ba9dd84f8f40ce911c13f10d925668295d。后续流式预览改动在本地。

检查 DSH 0.4.0-rc.1 的 Chat 和 Tool 源码。轮尾仅在 turn/end 发布，
工具行可被折叠，按计划保留输入区预览。支持 source 与旧 fragment，
预览仅展示静态标记和公式，结果到达后交给正式卡片。隐藏行暂停挂载，
取消和失败清除预览，忽略迟到的消息。用户本次授权开发覆盖试用范围限制。

先在三个相关 spec 上复现三项失败，再迭代检查。中途有空参数清理、
隐藏行重复挂载、主题切换重发和测试参数类型问题，均已处理。
`pnpm exec vitest run tests/fragment.spec.ts tests/streaming-preview.spec.ts tests/stream-assembly.spec.ts tests/frame-helpers.spec.ts tests/live-style.spec.tsx tests/turn-cards.spec.tsx`
通过 92 项。`node tmp/stream-edge.mjs` 确认预览脚本执行 0 次，交接后
正式脚本执行 1 次。`pnpm run check` 退出 0，类型检查、构建通过，
961 项通过，4 项跳过。更新桌面安装并核对 11 个文件哈希。自动 smoke
在 G0 因协议差异、缺少会话和 agent tab 报 BLOCKED，退出 1。
桌面重启后仍需用户用实际会话确认预览、折叠和回放。
[证据](evidence/dsh-0.4-desktop/README.md#流式预览)

### 2026-12-30 离散采样图桌面确认

用户在原会话 6e35cfbf 发送更新请求。截图确认 N=4 时四根蓝色茎线、
窗外灰色零点、第一零点 ±0.250 和主瓣宽度 0.500。Node 解压会话记录，
核对一次 update 的参数、路径、结果和保存的片段，均与预览一致。
用 Node 标准输入重放保存的片段，首次因相对导入路径失败，改用
`./src/` 后 lint 无发现，五个窗长和状态恢复通过。见[桌面确认](evidence/dsh-0.4-desktop/discrete-confirm.log)
及[重放结果](evidence/dsh-0.4-desktop/discrete-saved.log)。本次仅更新证据和日志。

### 2026-12-30 离散矩形窗采样图

用户要求替换左侧铺满容器的蓝块。读取会话 6e35cfbf 的原始片段，
原滑块范围 4 至 64。用 `node tmp/discrete-window.mjs` 生成交互预览
和 `tmp/discrete-window-update.json`。横轴固定为 −5 至 69，样本
−4 至 68，窗内蓝色茎线，窗外灰色零点。两图共用 bind，保留滑块 ID，
频谱标记两侧第一零点。原会话需用户发送更新请求，预览独立可用。

核对会话元数据与补丁，匹配唯一。lint 无发现，五个窗长和回放通过。
`node tmp/discrete-check.mjs` 首次误用内部 SVG 内容边界，改按视口
坐标核对后六组无裁切或重叠。更新工具说明和技能，`pnpm run check`
退出 0，类型检查与构建通过，955 项通过、4 项跳过。桌面安装五个
文件哈希一致，client.js 63926FAF…，index.js 9AF350DB…，技能
05D4F087…。见[离散矩形窗记录](evidence/dsh-0.4-desktop/README.md#离散矩形窗采样图)。

### 2026-12-30 矩形窗复测与阴影边缘采样

用户重启后手动复测。核对安装哈希，读取 session-43d0aad5 的 zstd
会话记录和保存的 HTML。新指引已送达，模型读一次技能，调用一次
visualize，无更新。整轮 36.687 秒，92257 token。新卡片使用
dshViz.plot，上一轮的面积错误消失。横轴仍将普通频率称为归一化频率。
补充横轴单位指引。保存的片段仅标注中心点，复测发现主瓣边缘漏采。
将可见阴影端点加入每条连续曲线的采样集合，保留模型指定的标记。

用 `node tmp/rect-check.mjs` 重放实际片段，修复前六个窗宽中四个
出现偏差，最大 4.6592 px。修复后六个均对齐，读数与回放通过。
`pnpm exec vitest run tests/frame-helpers.spec.ts -t "samples both band edges"`
修复前失败，随后 `pnpm exec vitest run tests/frame-helpers.spec.ts`
通过 18 项。`pnpm run check` 退出 0，类型检查、构建通过，955 项通过、
4 项跳过。桌面安装核对六个文件，client.js 63926FAF…，index.js
DAD4ACCF…，技能 034A4A9D…。自动 smoke 探测在 G0 因协议差异和缺少
会话报 BLOCKED，退出 1。此次修复待桌面重启生效。首图、首次可操作、
折叠和桌面回放仍待实测。[记录](evidence/dsh-0.4-desktop/README.md#矩形窗复测)

### 2026-12-30 绘图桌面实测与提示修订

用户手动提交四题。核对桌面安装哈希、四份会话记录、三份卡片和截图。
前三题各生成一张卡片，时移题在一个 bind 中使用三个 plot，矩形窗和
反向传播使用自写 SVG。第四题一句话，无工具调用。矩形窗生成后两次
尝试修改滑块颜色，第一次缺少 title，第二次成功。发现把频谱积分
误写为幅度谱面积。更新工具说明、引导和技能，提醒核对单位、归一化
与积分对象，成功后直接解释，实质修正时带原标题、模式和路径。
历史卡片保留原文。详见[桌面记录](evidence/dsh-0.4-desktop/README.md#四题桌面实测)。

用 Node zstd 读取本项目的四份 session.v4.jsonl.zstd，按 assistant/message
汇总用量，按 turn/start 到 turn/end 计时。用 `node tmp/desktop-trial.mjs`
在 jsdom 复测三份保存的片段，九个输入位置和三次恢复均通过。
`pnpm run check` 退出 0，类型检查、构建通过，954 项测试通过，4 项跳过。
更新桌面副本，五个文件哈希一致，client.js 6FC71063…，index.js 459C3ED6…，
技能 8482AC00…。[检查日志](evidence/dsh-0.4-desktop/plot-guidance-check.log)
和[安装日志](evidence/dsh-0.4-desktop/plot-guidance-install.log)。
仍待桌面重启后验证新提示、首图和可操作时间、折叠时机与实际回放。

### 2026-12-30 通用函数绘图与参数联动

用户明确启动 PLAN 第 1 步，覆盖日常试用阶段仅修复实测问题的限制。
保留上一轮交接，按 AGENTS 顺序读文档。main 和 origin/main 均为
8121be9，工作树只有既有交接改动，连续两次核对其哈希一致，3093 空闲。
新增 [绘图阶段](STAGE.md#function-plots--2026-12-30) 和
[HTML 帮助函数](docs/specifications/FUNCTION_CATALOG.md#html-frame-helper)。
模型自主选择公式、参数、视图和调用时机。工具说明和技能提供通用示例。
复用 bind、控件持久化和主题。绘图使用单个外层 SVG、内部裁剪视口、
按帧合并重绘、宽度观察和移除清理。支持多曲线、精确点、断线、
阴影区间、离散样本和共享参数。预览和局部修复仍是后续提案。

**检查。** [证据](evidence/dsh-0.4-desktop/README.md#通用函数绘图与参数联动)。
`pnpm exec vitest run tests/frame-helpers.spec.ts -t dshViz.plot` 在新增
接口前失败 2 项，接入连续图后通过 2 项。离散图接入前失败 1 项，
随后 `pnpm exec vitest run tests/frame-helpers.spec.ts` 通过 17 项。
加上 lint 和 tool 两个文件后通过 75 项。独立 Edge 检查最初遇到
CRLF 解析错误和过早读取，修正临时脚本后验证三种宽度、主题和裁剪。
`pnpm run check` 退出 0，两个类型检查和构建通过，48 个文件中
954 项通过、4 项跳过。备份并更新 desktop 插件，8 个文件的 SHA-256
一致。client.js 为 6FC71063…，index.js 为 5F1F4FC9…，技能为 DAF95FE7…。
`node evidence/lib/probe.mjs --what=smoke --installed=<desktop插件lib>`
在 G0 因协议差异和缺少会话报 BLOCKED，进程退出 1。未操作 DSH 发送框。

**当轮实测计划。** 用快捷方式重启桌面版，请用户在四个新会话按 PLAN 原题提问。
记录模型选择、首图、可操作、完成时间、调用和用量，核对滑块联动、
折叠前后卡片数量和回放。上轮记录的聊天结果属于旧构建。

### 2026-12-30 新对话交接

**基线。** 项目是 `dsh-plugin-visualize`。GitHub 的 `origin/main` 和本地
`main` 都在 `8121be9`，写交接前工作区干净。先按 [AGENTS.md](AGENTS.md)
的顺序读项目文档。当前处于 [日常试用](STAGE.md#daily-trial--real-use-validation-started-2026-11-08)，
用户已要求记录方案，是否启动开发由新对话中的指令决定。

**桌面版。** DSH 0.4.0-rc.1 使用 `~/.dsh/profiles/desktop` 中的本地
`@dsh-unified/visualize` 0.1.1。交接时用 `Get-FileHash` 核对了桌面安装
与仓库构建，`lib/client.js`、`lib/index.js` 和 `assets/visualize-skill.md`
分别匹配 `A24E7525…`、`80955A00…`、`3D07FB76…`。提交前运行
`pnpm run check`，类型检查和构建通过，951 项测试通过，4 项跳过。
交接只更新文档，检查了 Git 状态和远端提交，并运行 `git diff --check`。

**用户目标。** 普通问题能让模型自行判断是否调用 `visualize`，根据当前问题
生成有交互的图解。保留单工具、HTML 沙箱和 OpenUI。DTFT 示例仅供显式调用。
用户要求由助手处理代码、构建和安装。桌面操作禁用 Computer Use，涉及发送框时
请用户手动提问。重启时用桌面快捷方式，直接从命令行启动曾触发更新器 EPIPE。

**实测进度。** 用户已确认重启后卡片底部空白消失。内置 DeepSeek Flash 高推理
在矩形窗题上直接调用了工具，生成的 LaTeX 由本地 KaTeX 渲染。该轮耗时 48 秒，
总用量 67,147 token。此前 Magpie 的几次测试以文字回答结束，原因未确认。
最新提示要求公式、控件和读数放在图上方。独立浏览器测试已验证分式，
新布局仍待桌面新会话确认。详见 [桌面实测记录](evidence/dsh-0.4-desktop/README.md)。

**后续提案。** [PLAN.md](PLAN.md#proposed-work--model-authored-interactive-explanations)
记录了三步方案。先在 `src/viz-helper.ts` 试做通用函数图，复用 `dshViz.bind`，
让模型决定公式、参数和关键点。再验证 DSH 能否在正文内原位完成流式预览，
最后复用 `update` 做局部修复。拟议的 `dshViz.plot` 尚未实现。若用户启动开发，
先明确阶段范围并按计划的矩形窗、时移、反向传播和一句话 DTFT 四题做对照。
记录首次出图、首次可操作、整轮耗时和用量，并检查两种折叠时机下的卡片数量。

**2026-12-30 GitHub update.** Prepared the desktop changes, evidence and
planning notes for the owner's requested push to `main`. The final
`pnpm run check` exited 0. Both type checks and builds passed. Vitest
reported 48 test files passed, 951 tests passed and four skipped.
The [desktop evidence](evidence/dsh-0.4-desktop/README.md) includes the
individual test and build logs. The proposed plotting API remains a plan.

**2026-12-30 planning.** At the owner's request, recorded the proposed
function plot helper, in-place preview, local repair and desktop comparison
in [PLAN.md](PLAN.md#proposed-work--model-authored-interactive-explanations).
The daily trial remains active. No development stage was opened. This was
a documentation edit. Checked the plan links and ran `git diff --check`.
Expanded the proposal with a sample plotting API, exact numeric checks,
preview handoff conditions and repair cases. Checked the referenced files
and the example's JavaScript syntax. No product tests were run.

**2026-12-30 formula placement.** The screenshot ended above the formula.
The saved card rendered the fraction at y=499 px in an independent 1250 px
wide Edge check. Changed the tool and skill instructions to place the
formula and controls before the plots. The same test with the formula
relocated measured y=4 px. Three targeted specs passed (26), typecheck
and build exited 0, and 951 tests passed with four skips. Installed the
new guidance and verified both hashes. New model output awaits restart.

**2026-12-30 local TeX.** User confirmed the blank area disappeared
after restart. Added local KaTeX 0.16.29 MathML rendering for explicit
data-viz-tex elements in HTML cards. The new test first failed with zero
fractions. The initial build could not resolve the raw script, so both
tsdown entries now load it as text. Typecheck and build exited 0, 46
targeted tests passed, and the full suite reported 951 passed and four
skipped. Installed the desktop build and compared hashes. The same-question
timing check took 48 s and 67147 tokens. DeepSeek Flash called visualize
directly and used a marked display formula. See the
[desktop record](evidence/dsh-0.4-desktop/README.md).

**2026-12-30 card height.** The compact trial finished in 40 s with 107142
tokens. The screenshot showed a large gap below the plot. A standalone
Edge layout check with the saved card reproduced a stuck 800 px height.
The frame now observes and measures the body. The regression failed with
800 instead of 485 before the fix. After the fix, 19 targeted tests passed,
typecheck and build exited 0, and 950 tests passed with four skipped.
Installed the client and compared hashes. Desktop replay awaits restart.
See the [desktop record](evidence/dsh-0.4-desktop/README.md).

**2026-12-30 compact authoring.** The built-in DeepSeek Flash high-effort
turn took 164 s across five requests. Added a short HTML contract to the
tool description and made skill and reference reads optional for simple
plots. The new guard failed before the change (25 passed, 1 failed).
Afterwards the same three specs passed (26), typecheck and build exited 0,
and the full suite reported 949 passed and four skipped. Installed locally,
checked the four hashes and requested a manual comparison after restart.
See the [desktop record](evidence/dsh-0.4-desktop/README.md).

**2026-12-30 proactive authoring.** Removed the fixed DTFT recommendation
from the model-facing instructions. Four manual prompts used the new tool
description and produced text only. Added scoped guidance for explanatory
questions, rebuilt and updated the desktop installation. Both runs reported
949 passed, four symlink skips, zero failures. The direct launch produced
an updater EPIPE dialog. Relaunched via the desktop shortcut. See the
[desktop record](evidence/dsh-0.4-desktop/README.md) for the two builds
and the second-round results. The default effort returned text. High
effort called visualize once with fresh HTML for the same question.
The saved file contains one slider, two SVGs and KaTeX. Desktop display
and interaction for this new card await user confirmation.

**2026-12-30 interactive DTFT.** Added the bundled HTML lesson and
`example:dtft` source shortcut. The desktop application initially rendered
the literal shortcut with the old host code. After restart and a layout
adjustment, a new session displayed the formulas and both plots. The
[desktop record](evidence/dsh-0.4-desktop/README.md) includes hashes, backups,
the blocked bsk probe and native interaction results. Typecheck and build
exited 0. The final suite reported 948 passed, four symlink skips, zero failures.

**2026-12-30 GitHub update.** The owner requested a push to `origin/main`
before further work on the DTFT presentation. The remote and local heads
both started at `ff8bab7`. The December changes include the DSH 0.4.0-rc.1
dependency update, settings fix, card visibility and multiline parsing.
The latest local run reported 946 passed, four symlink skips and zero
failures. The [desktop record](evidence/dsh-0.4-desktop/README.md) includes
the build hashes and test output. Local absolute project paths in the logs
were replaced with `D:/work/dsh-plugin-visualize` for publication.

**2026-12-30 DTFT follow-up.** OpenUI now groups multiline expressions
inside delimiters. The original 36-line tool input produced one card in
an isolated replay of the installed desktop bundles. Typecheck and build
exited 0. The first full run exposed an obsolete renderer expectation.
After updating it the suite reported 946 passed, four skips, zero failures.
See [desktop evidence](evidence/dsh-0.4-desktop/README.md) for the original
failure, replay limitations and backup. No live resend or release.

**2026-12-30 follow-up.** Settled tool cards now suppress the matching
turn-tail copy while visible. Both new regression cases failed before the
fix and all 28 turn-card tests passed afterward. Typecheck and build
exited 0. Full suite 944 passed, four symlink skips, zero failures.
Desktop 0.4.0-rc.1 loaded the updated local build. Native window checks
showed one card per call when expanded and collapsed in both timing modes.
Original preferences restored. The bsk probe remained blocked at G0.
See [desktop evidence](evidence/dsh-0.4-desktop/README.md) for the
commands, hashes, rollback copy and observed counts.

**2026-12-30 desktop update.** DSH 0.4.0-rc.1 and React 19.3.1 are
now the development baseline. Frozen install, typecheck and build exited 0.
Vitest reported 942 passes and four symlink skips. The desktop profile
loads the new local build. The native desktop test confirmed style saving
and two visible copies when the tool list is expanded in either timing mode.
Original preferences restored. The bsk smoke probe reported BLOCKED at G0.
See [desktop results](evidence/dsh-0.4-desktop/README.md) for the backup,
hashes, commands, logs and observations. No release.

**2026-12-29 review update.** The installed desktop is now 0.4.0-rc.1. The
desktop profile still has the local 0.1.1 package, but its bundle list and
patch have no activation entry. The table below records the November deployment.
See [the current audit](evidence/dsh-0.4.0-rc.1-review.md) for commands,
outputs, the isolated dependency setup and the proposed changes. Both type
checks exited 0. Vitest reported 942 passed, 4 symlink skips, 0 failures.
The desktop CLI refused the desktop config dump. No product, profile or
release changes during the initial audit. Open questions for live testing include activation and
whether deferred folding duplicates the latest card.

**Follow-up.** Fixed the settings namespace and manual YAML example to match
the unified bundle. The settings spec went from 11 passed and 2 failed to
13 passed. Both tsc checks and the isolated tsdown build exited 0. Vitest
with the desktop conversation bundle reported 942 passed and 4 skips.
The [audit](evidence/dsh-0.4.0-rc.1-review.md) records the commands, build
hash and React act warnings. Desktop activation and saving remain untested.

| Field | Value |
| --- | --- |
| Package | `@dsh-unified/visualize` |
| Version | `0.1.1` — **released 2026-11-06**, tag `v0.1.1` at `50b6b54` (not moved) |
| Branch | `main` |
| **Pushed** | See the December GitHub update above. The November baseline was `ff8bab7`. |
| HEAD | see `git log -1` |
| Upstream baseline | dsh-visualize `cf6b3a3`, dsh-intelligent-ui `0b08749`, open-intelligent-ui `16ef264` |
| **Installed DSH host** | Desktop CLI **0.4.0-rc.1**. Global `dsh` on PATH **0.2.1-rc.5**. |
| **Daily profile** | `~/.dsh/profiles/desktop` uses the local `@dsh-unified/visualize` 0.1.1 package. The current client bundle starts with `FD0E0F45…`. See `evidence/dsh-0.4-desktop/plot-repair-install.log`. |
| **Plugin compile baseline** | DSH **0.4.0-rc.1**, Cordis 4.3.0, React 19.3.1. |

## 2. Current stage

The following table records the November handoff. See §1 for the December
desktop build, compatibility details and open checks.

| Field | Value |
| --- | --- |
| Stage | **7D + token optimization: INITIAL ACCEPTANCE 2026-11-08.** Deployed to the daily profile; owner-confirmed normal after restart. **Daily trial (validation-only) in progress** — real-use problems are the only driver for change. No new development stage opened. |
| Goal | Get the plugin into real daily use; `@ToAssistant` waits on the one upstream provenance change. |
| Status | **Gate 3:** upstream needs one additive host change (optional `origin` on `session/prompt`, host-validated against a durable `tool/call`, recorded on the durable `'user-rpc'` source). **`@ToAssistant` still refused** until it ships. **`@OpenUrl` unchanged** (ADR-014). **Compat:** devDeps 0.2.2-rc.1, six peer ranges admit `^0.2.2-rc.1`. **Daily:** the swap **executed** (profile loads `file:` install, 0.1.1, bundle hash = repo build, assets = repo); owner reports the restarted daily DSH normal. Rollback retained (`tools/daily-profile-switch.ps1 -Rollback`). **Product code unchanged** since Task-7 — this round is docs + evidence only. |
| Earlier | 7C closed 2026-11-07 (Gate 3 published, compat fixed, isolated daily acceptance 8/8); 7B Gate 2 real-host confirmation PASS 2026-11-07; 7A closed 2026-11-07; 6 closed 946/946 CI; v0.1.1 released 2026-11-06. |

## 2a. Published, and what publishing cost

The repo is public at https://github.com/Xin-zimu/dsh-plugin-visualize.

Getting there required rewriting history, because 8 of the 9 commits contained
the owner's Windows username and the working tree carried 22 full-window
screenshots. **Verified before the rewrite:** no credential, token, cookie or
API key was ever present — that scan came back clean, and it is the only reason
this was a privacy job rather than an incident.

Removed, from every commit, not merely from `HEAD`:

- 22 PNGs under `evidence/**/` — each was a **full-viewport** capture, so they
  carried conversation text, the model's reasoning, the sidebar's project list
  (12 unrelated private projects) and the account display name. Not redactable
  in place; the fix is the deletion.
- `upstream/open-intelligent-ui/docs/openui-chatgpt-comparison.{mp4,jpg}` — a
  third-party-marked asset that Thesys's MIT grant cannot convey, and one the
  plugin never used. Also removed 17 MB from a 21 MB payload.

Redacted in place, every commit: `C:/Users/<user> → `C:/Users/<user> the
absolute repo path → `D:/work/dsh-plugin-visualize`. No file under `src/` or
`tests/` contained either literal, so nothing functional changed.

Licence defects found by audit and fixed: there was **no root `LICENSE`** while
`package.json` claimed BSD-3-Clause (GitHub would have shown the repo as
unlicensed); `NOTICE` asserted that it reproduced the upstream licence texts but
reproduced none of them and named no copyright holder for the two MIT
upstreams; `package.json` `files[]` listed a `LICENSE` that did not exist and
shipped `dsh-intelligent-ui`-derived code with no MIT text; `MIGRATION_MATRIX`
credited `open-intelligent-ui` with porting `functions.ts`, which a
implementation-level comparison shows came from `dsh-intelligent-ui`;
`PROVENANCE.md` claimed the `upstream/*/.git` directories were kept, and they
are not.

**Evidence removed is not evidence lost:** what remains under `evidence/` is the
assertion data — manifests, JSON measurements, probe scripts, test transcripts,
the two `.log` files. Those are what the claims in this file rest on. The
screenshots were illustration, and their removal is recorded here rather than
papered over.

Rehearsed on a throwaway clone before touching the real tree; the bundle is at
`../dsh-plugin-visualize-BACKUP-20261104-010334.bundle`.

### 2a.1 One mistake, and one residual risk

The first publish was too hasty: I saved the vitest transcript to
`evidence/publish/test-before-publish.txt` **after** the pre-push scan had run,
and the 15 known Windows failures print absolute temp paths in their stack
traces. So a file containing the username went out in the first push. The
post-push scan caught it within minutes; the history was rewritten again and
force-pushed, and the in-repo tool `evidence/lib/redact.mjs` now exists so the
next transcript is cleaned before it is committed rather than after.

Three lessons worth keeping:

- **Scan after the last write, not before the first push.** A scan is only
  valid for the tree that existed when it ran.
- **A redaction tool must not hard-code what it removes.** Two of the rewrite
  rounds failed because `redact.mjs` contained the Windows account name as a
  literal; the out-of-tree filter carries the literals, the in-repo tool reads
  them from `REDACT_USER` / `REDACT_EMAIL`.
- **`git filter-branch` swallows a filter that crashes.** It reported success
  while a `EPERM` on the worktree `.git` gitlink aborted the script mid-run.
  Verify the result, never the exit status.

**Residual risk, stated plainly:** three pre-rewrite commits (`6b0c445`,
`d10e927`, `58ab17a`) are no longer on any branch but are **still fetchable by
SHA** from the GitHub API, and `58ab17a` still serves the transcript containing
the username. Purging them requires deleting and re-creating the repository,
which needs the `delete_repo` OAuth scope. The token in this session does not
have it and approval prompts are disabled, so it could not be done here. The
exposure is a Windows account name, not a credential; if that is unacceptable,
run `gh auth refresh -h github.com -s delete_repo` and re-create the repo.

## 2b. Stage 7C at a glance

- **A. Gate 3 — upstream provenance request.** Narrowed from ADR-016's four items to one: `origin?: {kind:'tool-call', callId}` on `SessionPromptRequest`, validated by the host against a committed `tool/call`, recorded as an optional field on the existing `'user-rpc'` source. No host UI change (the existing `conversation.chat.user.before` slot renders it plugin-side), no new source kind, no new confirmation API. Repo does not accept external PRs; reports go to Discussions — the draft was **not** sent. `docs/reports/STAGE-7C-GATE-3-UPSTREAM-PROVENANCE.md`, `docs/upstream/UPSTREAM-REQUEST-2026-11-07-MESSAGE-PROVENANCE.md`, `evidence/stage-7c/gate3/`.
- **B. 0.2.2-rc.1 compatibility.** The Gate-2 "peer + cordis" pair was one range-selection bug; devDeps moved to 0.2.2-rc.1 and six `dsh-*` peer ranges gain `|| ^0.2.2-rc.1`. Verified: peers check, both tsc projects, build, full suite, clean isolated-profile resolve (`dsh-*@0.2.2-rc.1` + cordis 4.1.0), real-host load. `docs/reports/STAGE-7C-COMPAT-0.2.2-RC.1.md`, `evidence/stage-7c/compat/`.
- **C. Daily-use baseline.** Daily profile confirmed as `~/.dsh/profiles/desktop` (PID 21788 on :50270), then loading `@nagi-ovo/dsh-visualize ^0.1.7`; the fork is a **replacement**, and install/rollback steps were written. **The swap was executed 2026-11-08** (§2e); the owner confirms a normal restart. Isolated real-use acceptance (8/8, 0 failures) covers knowledge, math/slider, sorting/button, refresh restore, session switch, stability, real drag and persistence. `docs/reports/STAGE-7C-DAILY-BASELINE.md`, `evidence/stage-7c-daily/`.

## 2c. Daily-use handoff — 2026-11-07 (after Stage 7C)

- **Pushed:** `origin/main = dd9affb` (fast-forward from `cda6346`, the three
  Stage 7C commits). No tag moved (`v0.1.1` = `50b6b54`), no release, no force.
- **Upstream request:** **published** 2026-11-07 as
  https://github.com/deepseek-ai/deepseek-harness/discussions/12542 (category
  *Ideas*; no Issue, no PR). Canonical copy:
  `docs/upstream/UPSTREAM-REQUEST-2026-11-07-MESSAGE-PROVENANCE.md`. The trust
  statement was tightened before posting: host validation proves **membership,
  not authorship**; the field is display/trace only, never authorisation.
- **Daily swap:** the owner approved replacing `@nagi-ovo/dsh-visualize` in
  `~/.dsh/profiles/desktop`, but the swap must run **after the owner quits the
  app**, so this session prepared and verified it instead of executing it:
  `tools/daily-profile-switch.ps1` (`-DryRun` / `-Rollback`), plus a clone
  simulation with the daily profile's own `hoisted` / `autoInstallPeers:false`
  settings (`evidence/stage-7c-daily/03-swap-simulation.txt`). The daily profile
  was not modified; the GUI on `:50270` was not restarted. **Preflight re-run and
  passed 2026-11-07** (`evidence/stage-7c-daily/04-preflight.txt`); the swap now
  waits only on the owner quitting the app. Note for the operator:
  `peers check` fails on this profile by design (18 missing-host-peer entries
  before and after), so it is diagnostics, not a gate; the gates are install
  exit 0, old-absent / new-present, bundle hash equal, and the smoke test.
  **Executed 2026-11-08:** the daily profile now loads this repo; the installed
  bundle and assets equal the repo, and the owner confirms the restarted app
  runs normally (§2e).
- **Privacy:** `docs/reports/PRIVACY-2026-11-07.md` records the historical
  profile-path exposure and distinguishes HEAD from history. **Plan A was
  executed 2026-11-07** on the owner's instruction: the 15 HEAD files now use
  `C:\Users\<user>` (single- and double-escaped forms preserved; every changed
  JSON re-parsed). History is unchanged and still accessible (adding commits,
  Stage 7C intermediate `96e7c9a`, pre-rewrite objects served by SHA); the
  report does **not** claim the historical exposure is eliminated. No rewrite,
  no force push.
- **Not doing:** no new test frameworks, probes or documentation system. The
  completion criterion is a stable daily DSH with a clear rollback path.

## 2d. Owner directive — 2026-11-07 (after Stage 7C close)

- **Daily use is the priority.** The owner approved the daily-profile swap but
  requires quitting the app first. This session re-ran the preflight only
  (`evidence/stage-7c-daily/04-preflight.txt`) and **waits** for the explicit
  "DSH 已退出" signal. The swap was **subsequently executed 2026-11-08** (§2e);
  the owner confirms the restarted daily app runs normally, and the plugin is
  now in the **daily trial**.
- **Upstream Discussion:** published (see §2c). `@ToAssistant` stays Deferred
  until the provenance interface lands; `@OpenUrl` stays deferred.
- **Privacy plan A:** executed (see §2c); history not rewritten, no force push.
- **Scope:** no new test frameworks, probes or refactors; no release; `v0.1.1`
  not moved.

## 2e. Daily deployment — 2026-11-08

- **Installed state (checked this round).** The daily profile
  `~/.dsh/profiles/desktop` now depends on `file:<repo>` and lists
  `@dsh-unified/visualize` in `dsh.profile.bundles`; `@nagi-ovo/dsh-visualize`
  is absent. The install is a **real installed directory, not a symlink**, and its
  files are **standalone copies** (`fsutil hardlink list` shows one link), so a
  repo rebuild does not refresh it: installed
  `lib/client.js` sha256 `B03974D7…` equals the repo build, and the three
  Task-7 assets equal the repo (`visualize-skill.md` `ACADE15D…`,
  `charts.md` `82C78714…`, `quadratic-explorer.html` `AA7C8528…`). Transcript:
  `evidence/daily-trial-2026-11-08/01-installed-state.txt`.
- **Acceptance, as the owner reported it.** After restarting the daily DSH
  desktop app it runs normally → daily deployment succeeded; **Stage 7D math
  plotting and the token-optimization work are initially accepted**; the plugin
  enters the **daily trial**. This is the owner's observation, not a command run
  in this session; the hash/comparison checks above are what this session ran.
- **Refresh rule.** Because the daily install is a copy, `pnpm run build` does
  not refresh it. After any future fix: rebuild → reinstall/copy into the daily
  profile → re-run the §9 hash gate → smoke test, before judging the fix.
- **Rollback retained.** `pwsh -File tools/daily-profile-switch.ps1 -Rollback`;
  backups under `.plugin-backups\`. Chat/session data is not touched by a swap.

## 3. Current progress

### Daily trial — 2026-11-08 (deployment accepted; no development stage opened)

**Recorded, not re-measured.** The owner reports: after restarting the daily DSH
desktop app it runs normally; the plugin enters the **daily trial**; **Stage 7D
math plotting and the token-optimization work are initially accepted**. The
checks this session actually ran are the installed-state ones in §2e (bundle
`B03974D7…` = repo build; assets = repo; git clean). No product code changed.

**Working rules adopted this round (owner directive, kept verbatim in intent):**

1. No new development stages, test frameworks or large-scale audits.
2. Do not modify the working math-plot module on our own initiative.
3. Later changes are driven only by problems found in real use.
4. `@ToAssistant` keeps waiting for the DSH upstream provenance interface.
5. `@OpenUrl` stays **Deferred**.
6. Keep the simplest issue record; do not add a duplicate documentation system.
7. Do not move old tags; do not publish a Release automatically.

**Next:** validate real everyday use — signals & systems, algorithm animation,
knowledge visualization and other ad-hoc requests. A real defect gets one line
in §6 (or this round's entry), not a new report.

**Not claimed:** the full suite was not re-run (no product code changed); the
model-card tick legibility and the two-surface divergence stay exactly as
recorded in §6.

### Stage 7D — 2026-11-07 (math-function plot quality)

**Discussed** — why a function plot is not a Chart.js chart; the owner's fixed
`XMIN=-10` card as the defect; the auto-window / axis / mark rules; the
sandboxed-iframe measurement limitation and the srcdoc-as-tab workaround.

**Implemented** — `src/client/theme.ts` +3 token bridges (grid→border-l1,
axis→label-tertiary, context→label-caption); `src/frame-css.ts` axis fallback now
`color-mix(in oklab, var(--foreground) 55%, transparent)`; `charts.md` gains
§Math function plots; new `assets/examples/quadratic-explorer.html`; skill
Resources + 5 mandatory lines. No other source/test file changed.

**Verified** — typecheck 0; build 0 (`lib/client.js` sha256 `B03974D7…`);
full suite **942 passed / 4 skipped (946)**; §9 build == installed; probe
smoke G0–G3 pass; real host re-generation and six scenario measurements (0 tick
overlaps; curve 0.62-0.79 of plot height; vertex/roots/symmetry correct); the
owner's original card at `1.1/-6.8/10` was clipped (curve bbox 5203px vs 300px
plot, 15 ticks).

**Not verified** — tick colour in model-generated cards (the regenerated card still
uses the caption tier, measured 2.04:1 on white, although the reference example
uses `--foreground` at 18.08:1); deterministic generation (two attempts were needed
before the model emitted the x/y axis letters; the instruction is now graded and
verbatim). Dark theme **is verified** through the host's own
`data-ds-dark-theme` mechanism (body corner rgb(249,250,251) → rgb(27,27,28);
dark frame tokens foreground #f9fafb / grid #ffffff0f / axis #adb2b8), captured as
`tmp/quad-issue/after2-inchat-dark.png`; not a settings-UI toggle because that
control is not in the accessibility tree.

**Lead verification (2026-11-07)** — independently re-ran `pnpm run typecheck`
(0), `pnpm run build` (0; `lib/client.js` sha256 `B03974D7…`, 450,727 B) and
`npx vitest run` (**942 passed / 4 skipped / 946**, 48 files, exit 0). Found and
fixed one gap in the close-out: the daily copy is a **hard-linked** install, so
`pnpm run build` + `dsh plugin install` do **not** refresh it — pnpm reports
"Already up to date" and the installed client keeps the old inode. Verified on a
clone of the daily profile that deleting
`profiles/desktop/node_modules/@dsh-unified/visualize` and re-running the install
restores the new build (hash equals `B03974D7…`) without changing `package.json`
or `dsh.profile.bundles`; the refresh recipe in
`docs/reports/STAGE-7D-MATH-PLOT-QUALITY.md` §5 was corrected accordingly. Also
replaced the one absolute `C:\Users\<name>` host path in that report (privacy
plan-A rule). The remaining model-card gaps above are unchanged and honest.
### Task-7 — Option C adopted + verified — 2026-11-08

**Implemented (assets only)** — skill math block replaced by the C fast path
(single y=f(x) → read only `examples/quadratic-explorer.html`; charts/design
only for complex/uncovered requests; example is a verified composition template;
axis letters only when the axis is in view; no fake origin / no window change for
a label; all quality guarantees kept; compose once, one visualize call);
`charts.md` axes wording fixed (no "incomplete card" implication); example header
now calls itself a verified composition template.

**Verified** — isolated p7c host, qwen/deepseek-v4.1-flash parity verified in
request/context + header: T7-t1 155,859 tok (38,710/97,280/19,869; cache 71.5%;
5 calls; 5 steps; 131 s), T7-t2 133,680 tok (41,686/67,584/24,410; cache 61.9%;
3 calls; 4 steps; 158 s). One turn each, one visualize, zero pwsh/write/edit, no
charts/design/lib reads. Quality: T7-t1 accepted Stage-7D card (axes+letters,
ticks, auto window, vertex (1,−4), roots −1/3); T7-t2 downward opening, vertex
(5,3), window [0,10] centred on h=5, symmetry x=5, roots 2.6/7.4, no fake
origin. Evidence `evidence/token-efficiency/followup/`; report §6.

**Caveats** — n=2, single-run variance 15-20%; T7 average 144.8K vs earlier C
130.6K and A 207.3K (don't overclaim); T7-t1 read the references dir listing
(extra call). Daily profile received these assets on 2026-11-08 (§2e).

**Lead follow-up** — aligned the generic Resources cross-reference with the C
fast path (removed the "before your first chart, read `charts.md`" invitation for
single-function cards; read it only for statistical/custom charts). This removes
a duplicate instruction, adds none, and was not re-trialled. Daily profile now
carries these assets (§2e); commits are on `origin/main` (`bd67b65`).
### Token-efficiency investigation — 2026-11-07

**Discussed** — the accepted daily quadratic run is 261,067 tokens (uncached
75,560 + cacheRead 139,776 + output 45,731; cache 64.9%); 98% of 4m18s is
decoding, one step-4 reasoning block is 30,566 tokens and is re-sent into the
final prompt. Host overhead is ~15.7K/request (system 1,958 + tools 9,937 +
AGENTS.md 2,992); the visualize skill is only ~8.3K once.

**Implemented (investigation only, no committed asset edits)** — qwen parity for
the isolated p7c profile; three variants under `tmp/token-variants/`: A current,
B layered (2.75 KB math-plot sheet + read-only-that rule + axis/example-audit
wording + skip-AGENTS line), C reference-copy (read only the example). Five
valid 1-turn trials under qwen/deepseek-v4.1-flash.

**Verified** — A: 224.6K/190.0K total, 5 calls, 310/193 s. B: 179.9K (1 valid
trial; B2 aborted), 4 calls. **C: 141.3K/119.9K, 3 calls, 178/110 s — ~37%
below A, no quality regression** (screenshot: axes, x/y letters, ticks,
auto-window, vertex). Evidence `evidence/token-efficiency/`; report
`docs/reports/TOKEN-EFFICIENCY-2026-11-07.md`.

**Not verified / caveats** — B has one valid trial (bsk session stopped);
n=2 per variant; cache% varies 48.7-66.4%; reasoningEffort is inferred (not in
request header); per-request breakdown only for the daily baseline. Host costs
(repeated overhead + reasoning step) cannot be removed by skill wording.
### Stage 7D follow-up — 2026-11-07 (over-execution scope limit)

**Discussed** — one daily request turned into 60 steps / 62 tool calls / 16.7 min
(39 pwsh, 11 visualize, 4 write, 3 edit, 3 read, 1 skill, 1 read_image) with the
card already rendered on call 3; classification: model autonomy primary, Stage 7D
skill wording contributing ("graded", "before returning, check", numeric
thresholds, no one-shot/no-scripts/no-stop boundary), DSH host enabling, renderer
not at fault.

**Implemented** — assets only: new `## Scope` block in `assets/visualize-skill.md`
(one-shot authoring; no workspace files/scripts/harnesses/Node/DOM/browser/tests;
one visualize call, patch only on error; render = done; static compose-time check;
Chinese 1-2 sentence reply, no process narration; no plugin `lib/` inspection);
"graded" removed from the axis-letter paragraph; composition-rules sentences in
`charts.md` §Math function plots; composition-reference header in the example.
No `src/`, tests or renderer changes.

**Verified** — isolated host p7c (reinstalled; installed skill byte-identical to
repo) and five fresh sessions: trials 1-2 pre-tightening (5-6 calls, 3m03s/5m25s),
trial 3 post-tightening 4 calls/4m01s, **trials 4-5 PASS** (4/6 calls, zero
pwsh/write/edit, one visualize, rendered card, 1m23s/2m36s, one Chinese
sentence); workspace clean. Evidence: `evidence/overexec/`
(transcripts + manifest, screenshots in `tmp/overexec/`); report:
`docs/reports/OVEREXEC-2026-11-07.md`.

**Not verified** — the <3 min wall-clock budget is model-latency dependent
(trial 3 missed at 4m01s despite identical wording); "at most one reference" is
often 2-4 reads; the full 62-call failure mode is not reproducible on demand.
### Stage 7C — 2026-11-07 (this session)

**Discussed** — ADR-016 Option B; owner's three workstreams; the narrowed upstream ask (no host UI, no new source kind) and the Discussions-only channel; the daily-profile swap vs add distinction.

**Implemented** — no product source changed. `package.json`: devDependencies 0.2.1-rc.5 → 0.2.2-rc.1 and cordis 4.0.5 → 4.1.0; six `dsh-*` peer ranges gain `|| ^0.2.2-rc.1` (deliberately not `*`, no blanket widening, no `--force`). `pnpm-lock.yaml` refreshed. Docs + evidence added; ADR-016 §13 supplement.

**Verified** — `pnpm peers check` 0; `pnpm run typecheck` 0 (both projects); `pnpm run build` 0; `npx vitest run` **942 passed / 4 skipped / 946**; targeted `stream-assembly` 3/3; clean isolated-profile resolve + `dsh plugin peers check` 0; AGENTS §9 build == installed (`E1BF4A82…`); real-host load on 0.2.2-rc.1 (visualize called, card rendered, console clean, style route 200); isolated daily acceptance 8/8 with 0 console errors, cards restored across refresh and session switch, real slider drag wrote state. Gate-3 source anchors 15/15 re-fetched and asserted; durable-source proof from a real session log (metadata only).

**Not verified** — 0.2.1-rc.5 runtime after the change; HTML backend in the 7C acceptance (previous stages cover it); model choosing `visualize` without an explicit instruction; the daily-profile swap itself (owner gate); two-surface live slider sync (known limitation, reload converges).

**Discussed** — `PLAN.md`, `STAGE.md`, `docs/decisions/`.

- Unified host + dual backends (ADR-001); one tool, backend by argument
  (ADR-002); versioned envelope (ADR-003); per-backend security (ADR-004);
  five-layer documentation (ADR-005).
- **ADR-006 (accepted)** — OpenUI `$state` persists through the existing
  `cardStates` store, with a per-backend record shape and a `:openui` key
  suffix. `docs/decisions/ADR-006-OPENUI-STATE-PERSISTENCE.md`.
- **ADR-007 (accepted)** — stage 3's third exit criterion ("at least the Inputs
  group renders") was met at 2 of 13. The PASS verdict stands; the criterion is
  formally **narrowed** to "one Inputs component renders and binds `$state`",
  and the eleven missing components move to 4A-3 rather than being dropped.
  `docs/decisions/ADR-007-STAGE-3-INPUTS-EXIT-CRITERION.md`.

**Implemented** — in the tree, `tsc` clean.

- Host core, registry, dispatcher, both backend adapters, tokenizer + parser.
- `VisualizationDescriptor = VisualizeMeta | OpenUIMeta`, and `OpenUICard`,
  the second renderer (host components, no iframe, no `eval`).
- `tsdown.config.ts` now reads the bundle id from `package.json`.
- Card body and `Col` stretch their children; `Button` keeps its own width.
- **`$state` persistence (ADR-006, P3-02…P3-05).** `src/client/openui-state.ts`
  (record, `:openui` key, `schemaHash` from names+kinds, per-variable hydrate,
  self-repair, write-merge); `OpenUICard` hydrates once per program+key and
  writes through the shared store; `VisualizeCard` and the `intelligent_ui`
  toolview pass a `stateKey`; that toolview now receives a `sessionId` inject.
- **Turn-tail dispatch (P3-06).** `TurnCards` reads every card through
  `visualizationFrom` instead of `visualizeMetaFrom`, and draws it with
  `Frame` or `OpenUICard` by discriminant. Same state key on both surfaces.
- **Button actions (P3-07).** `src/client/openui-actions.ts` (new) dispatches
  `@Set`, `@Reset` and `Action([...])` against the declared variables and
  returns a patch; `@OpenUrl`, `@CopyToClipboard`, `@ToAssistant` are recognised
  and refused. `OpenUICard` hands action descriptors through `drawValue`
  untouched and applies the patch through the same `WriteChannel` a Slider uses.
- **4A-1 layout primitives (P4A1-01…05).** `Box`, `Grid`, `Divider` and `Spacer`
  added to `COMPONENTS`; helpers `length`, `radiusOf`, `borderOf` (longhands, not
  the shorthand), `alignOf`, `justifyOf`, `directionOf`, `wrapOf`, `flexOf`,
  `paintOf` (semantic `background` → a 14% tint of its series). `Box` is
  `border-box` and clips to its radius only when a radius is set; `Grid` has
  three track branches and a `min(100%, …)` floor so a wide `minChildWidth`
  cannot overflow a narrow card.
- **A declared-but-undrawn component now says so.** `drawValue` used to return
  `null`, making a renderer gap indistinguishable from an intentionally empty
  container. It now draws a muted `X is not drawn by this build` notice carrying
  `data-openui-unrendered`, sourced from `COMPONENT_NAMES` so the notice cannot
  disagree with the table. A name the language does not declare still renders
  nothing (the host rejects it at validation, VZO002).
- **The renderer's table is exported** (`RENDERED_COMPONENTS`), so coverage is
  measurable instead of being copied.

**Verified** — ran, output in `evidence/`.

- `npx vitest run`: **683 passed / 15 failed / 698 total**; failure set still
  identical to the upstream baseline (15 vs 15, `Compare-Object` empty after
  stripping ANSI).
- `tsc` host + client: clean. `npx tsdown`: builds both halves.
- **In a real browser, in a real DSH session** (`evidence/browser-phase-1/`):
  the plugin loads with an empty console (B01, B11); an OpenUI card drawn by the
  model renders as real components (B03); an HTML card still renders in its
  iframe (B04); `<img onerror>` shows as text with no dialog (B06); the card
  replays after a full reload with no model call (B09).
- **B07 and B08, closed in stage 1.3** (`evidence/browser-phase-1/MANIFEST-1.3.json`):
  every card child sits at `leftOffset: 0` with the Button at its own 88.8px
  width; 7 of 7 bridged CSS variables resolve in both schemes; text measures
  17.45–18.9:1 and the Button 5.61:1 in dark. Both themes were switched through
  the host's own Settings → 通用设置 → 外观 control.
- **Stage 2 — the language core** (`evidence/phase-2/`):
  `npx vitest run` = **576 passed / 15 failed**, failure set byte-identical to the
  upstream baseline. The differential run compares **31 programs across 7 fields
  each and finds 0 differences** against the pinned upstream module. Both
  `tsc` projects are clean; `npx tsdown` builds.
- **In a real browser** (`evidence/browser-phase-2/results.json`): a card shows
  `count 3` and `item 0/1/2` computed by `@Count`/`@Format`/`@Each` (S01); a
  bound Slider is draggable (S02); dragging it 3 → 6 changed a sibling to
  `count 6` and grew the list from 3 rows to 6 (S03).
- **Stage 3 — `$state` persistence** (`evidence/phase-3/`, `evidence/browser-phase-3/`):
  - `npx vitest run` = **602 passed / 15 failed / 617**; the FAIL set is
    byte-identical to the stage-2 baseline (`+26 passed`, `+0 failed`).
  - `tsc` host + client both exit 0; `npx tsdown` builds both halves.
  - **S04 is now PASS, in a real browser, on an isolated profile (`p3web` /
    `:3093`; production `:61582` untouched).** A model-drawn OpenUI card with
    `Slider($count, 1, 10, 1, "count")` was dragged **3 → 6**; a reload restored
    **6** and the text `count 6` — not the default 3. Two further reloads and a
    session reopen left it at 6.
  - The stored record is one entry under `…|…p3-persistence-461c4c27.whale.html:openui`
    with `{"v":1,"h":"18bcb949","values":{"count":6}}`; `h` stayed constant across
    reloads, so a load is not mistaken for a schema change.
  - The key begins with the real session id, which is only possible because the
    `intelligent_ui` toolview now receives `sessionId` (P3-04).
- **P3-06, the display path** (`evidence/browser-phase-3/MANIFEST-P306.json`),
  in a real browser on the same isolated profile, **with no CSS overrides**:
  - a freshly drawn OpenUI card is visible **without expanding the fold**: the
    tail mounted its own copy, splitting surfaces 3 inside folds / 3 outside;
  - dragging the **tail** copy 6 → 8 persisted `{v:1,h:18bcb949,values:{count:8}}`
    and, after a full reload, the tail card still read **`count 8`**;
  - expanding the fold left the split at 2 / 2 — the toolview copy is the call's
    record and the tail keeps exactly one copy, never two;
  - the HTML control card behaved as before (one inside the fold, one in the
    tail), so the HTML path is unchanged.
  - `npx vitest run` = **610 passed / 15 failed / 625** (+8 against P3-05,
    failure set still byte-identical); the language differential re-ran at
    **31/31, 0 differences**.
- **P3-07, the action loop** (`evidence/browser-phase-3/MANIFEST-P307.json`),
  same isolated profile, **no CSS overrides**:
  - clicking `set6` (`@Set($count, 6)`) moved the card from `count 3` to
    `count 6` and left `step` alone;
  - `reset` (`@Reset()`) returned every declared variable to its default;
  - `combo` (`Action([@Set($count, 2), @Set($step, 5)])`) applied both writes in
    one re-evaluation;
  - after a reload, **both** the toolview copy and the tail copy read
    `count 6 step 5`, from the shared record
    `{"v":1,"h":"6ca2203e","values":{"count":6,"step":5}}`;
  - clicking every Button on a fresh page produced **0 console entries**;
  - **T7** (session switching) and **T8** (history replay) are now PASS in the
    browser, closing two cases left NOT VERIFIED after P3-06.
  - `npx vitest run` = **637 passed / 15 failed / 652** (+27); differential
    **31/31, 0 differences**.
- **4A-1 — layout primitives** (`evidence/phase-4a-1/MANIFEST.json`):
  - the model drew one card through the real tool path exercising all four
    components; **2 copies render** — 1 inside the fold, 1 on the turn tail;
  - **0 unresolved CSS variables** in light *and* dark, after fixing two that
    did not resolve (D17, D18);
  - Box fixed width measured **240px**, elastic measured **680px → 367px** as
    the card narrowed; never collapsed, never overflowed;
  - `minChildWidth: 180` grid measured **3 → 2 → 1 columns** at card widths
    680 / 440 / 320, while the explicit 3-column grid held 3 at every width —
    the responsive mechanism, measured rather than inferred from markup;
  - Divider paints **1px** at `rgba(0,0,0,0.1)` light / `rgba(255,255,255,0.12)`
    dark, opacity 1, visibility visible;
  - Spacer took **589px** of a 680px row, leaving its two neighbours **605px
    apart** (8px without it);
  - the empty `Grid` draws as a real grid with 0 children and **no** unrendered
    notice — a legal empty container is distinct from a missing renderer;
  - after a full reload both copies return with **identical** geometry; the
    model was not called again;
  - dark theme was entered through the host's own 外观 control
    (`data-ds-dark-theme` false→true, `color-scheme` light→dark), with **no host
    CSS modified** at any point;
  - `npx vitest run` = 683 / 15 with an identical failure set;
    differential **31/31, 0 differences**.
- **infra-1 — the browser harness** (`evidence/infra-1/MANIFEST.json`): one
  authoritative `evidence/lib/cdp.mjs`, one parameterized `evidence/lib/probe.mjs`
  with four gates, and `evidence/lib/parity.mjs` to keep the helper honest.
  Measured, not asserted:
  - **G0 fails in 0.3 s** on an agent tab still on `about:blank`, with the exact
    reason and exit 2. Before the timeout was added, the same case *hung* and the
    run had to be backgrounded and killed.
  - **G0–G3 pass in 11.6 s** against the live app: 31/31 characters delivered by
    one `fill`, `Enter` submitted, the turn painted.
  - **blocking works**: no smoke stamp → exit 2; a stamp from a different session
    → exit 2; unknown `--what` → exit 3. Exit 2 is never a product failure.
  - **parity exits 0**: every historical copy's exports are covered; the single
    absence is the per-character `type` helper, recorded as a mistake.
  - `card` and `tokens` reuse the existing 4A-1 card and report 0 unresolved
    variables and 0 dangling host tokens in ~0.2 s; `theme --want=dark` drives the
    host's own 外观 control and matches the 4A-1 record, then restores light.
  - **the harness obeys its own output rule.** First drafts printed 3 307 lines
    for `tokens` and 261 for `card` — the very defect this refactor exists to
    remove. Detail now goes to `--out` only: **15** and **26** lines on stdout,
    with the complete tables (470 variables; every box, grid, divider, spacer)
    preserved in the evidence file.
  - `npx vitest run` after the refactor = **683 / 15**, failure set byte-identical
    to the 4A-1 baseline. **No product file was modified**: the newest `src/` and
    `tests/` timestamps are still 01:55–02:01, hours before the 23:2x refactor.

**Not verified** — do not claim these work.

- **A9, cross-generation history replay.** The isolated profile's older session
  cannot be loaded by this host at all: its log carries `job/registered` from a
  newer harness, and `dsh 0.2.0-rc.2` refuses to interpret it. Single-session
  refresh replay passed; multi-generation replay is untested, not failed.
- 36 of 48 components still have no renderer (4A-2…4A-5).
- B05 streaming and B10 session switching remain unverified from phase 1.
- Cross-card, cross-session and corrupt-record behaviour are **unit-tested**;
  session switching is also browser-verified (T7), but cross-card isolation
  and corrupt-record recovery remain unit-only.
- A **pre-fork `dsh-intelligent-ui` card** replaying on the turn tail is
  unit-tested through the reader; no genuine pre-fork card exists to replay.
- **A05, A06 and A09** in the P3-07 matrix are NOT VERIFIED in the browser: an
  invalid binding cannot be expressed in openui-lang, refusing an unsupported
  action would require observing a *missing* side effect, and no HTML card was
  re-driven through a frame. All three are unit-tested.
- The HTML backend's own card state was not re-driven in the browser; it rests
  on its 25 passing unit tests.

**Known, not fixed** — the light Button pair is 4.23:1, below AA for body text.
This is the host's own pairing (its send button and "1017" badge use the same
`#4176e6`/`#fff`), so it is recorded rather than changed unilaterally.

## 4. This session's changes

| File | Change | Why |
| --- | --- | --- |
| `session-log.md` | §1/§2/§2e/§3 rewritten for the daily-trial state; §4–§7 replaced; Session 36 added | AGENTS §8: session ended, stage status changed |
| `STAGE.md` | stage-status rows 7C/7D/Trial, Stage 7D acceptance rows, new "## Daily trial" section | the current stage changed; an agent must know it may not start a new development stage |
| `docs/reports/STAGE-7C-DAILY-BASELINE.md` | residual-risk row + §8 note: swap executed 2026-11-08, installed state recorded | the report still said "not executed" |
| `evidence/stage-7c-daily/README.md` | verdict updated: swap executed 2026-11-08 | same stale statement |
| `evidence/daily-trial-2026-11-08/01-installed-state.txt` | **new** transcript: profile dependency/bundles, installed bundle vs repo build, assets vs repo, git state | the deployment claim needs a runnable artifact (AGENTS §5) |

Commit: one docs/evidence commit this round. **No product code changed**
(`src/`, tests, `assets/` untouched). No tag moved; no release.

## 5. Test results

| Test | Command | Result | Evidence |
| --- | --- | --- | --- |
| Installed client bundle == repo build | `Get-FileHash <installed>/lib/client.js`; `Get-FileHash lib/client.js` | **equal** — `B03974D7…` both sides, 450,727 B | `evidence/daily-trial-2026-11-08/01-installed-state.txt` |
| Installed assets == repo assets | SHA-256 of the three Task-7 files | **3/3 equal** (`ACADE15D…`, `82C78714…`, `AA7C8528…`) | same transcript |
| Working tree / remote | `git status --porcelain`; `git rev-parse HEAD origin/main` | clean; HEAD == `origin/main` = `bd67b65` before this round's commit | this log |
| Product code | `git diff --stat` | docs/evidence only | this log |
| Full suite | not run | N/A — no code changed; last run remains **942 passed / 4 skipped / 946** (2026-11-07) | `docs/reports/STAGE-7D-MATH-PLOT-QUALITY.md` |
| Owner daily restart | owner observation, not a command run here | daily app runs normally; plugin in daily trial | §2e, §3 |

## 6. Open issues

Minimal on purpose: one row per real open item; no per-issue report.

| Issue | Impact | Status |
| --- | --- | --- |
| **`@ToAssistant` needs one upstream host change** | No card→assistant message can carry host-validated provenance | **Gate 3 request published** 2026-11-07 as Discussion #12542; awaiting upstream. Until it ships the action stays refused |
| **`@OpenUrl`** | A card cannot open an external URL | Unchanged; no plugin-callable external open in 0.2.2-rc.1 (ADR-014) |
| **Tick legibility in model-generated math cards** | Model cards can still use the caption tier (2.04:1) where the reference example is 18.08:1 | NOT VERIFIED (Stage 7D). Re-test on real requests before changing the skill again |
| **Two surfaces of one card can diverge live** | The non-dragged copy may show the old slider value until reload | Observed 2026-11-07; pre-existing presentation behaviour; fixing needs its own decision |
| **Model-initiated visualization** | An implicit request ("画个图") might not call the tool | NOT VERIFIED; acceptance prompts named the tool. Real daily prompts will settle it |
| **HTML backend in daily trial** | The acceptance run exercised OpenUI cards only | NOT re-run; HTML was verified in earlier stages and the build is byte-identical to v0.1.1 |
| **Daily install is a copy, not a link** | A repo build does not update the running profile | Reinstall/copy + §9 hash gate after any fix (§2e) |
| **Gate 2 constraints carried forward for `@ToAssistant`** | Preview clamps at 68 px; `{accepted:true}` is not delivery; no content dedupe | In ADR-016 §12 and the Gate-2 evidence; Gate 4 must honour them |
| **Older carried-forward items** | A05/A06/A09 not browser-verified; HTML cross-view last-writer-wins pinned by tests; light Button pair 4.23:1; `$state` is localStorage-only; 15 Windows test failures (test-env only) | Unchanged from earlier stages; see History |

## 7. Next step

**Daily trial — validation only (2026-11-08 →).** No new development stage, no
test framework, no large audit. The only accepted input for change is a problem
met in real use.

1. Use the plugin in normal work: signals & systems, algorithm animation,
   knowledge visualization and ad-hoc explanation requests.
2. When something is wrong: reproduce it, then one line in §6 (or a short
   session entry), then fix only that. The math-plot module stays untouched
   unless a real defect is proven.
3. Treat a failed `visualize` run in the AGENTS §10 order: environment →
   interaction → product; exit 2 is not a product failure.
4. `@ToAssistant` waits for the upstream provenance interface; `@OpenUrl` stays
   Deferred.
5. No tag move, no automatic release. `v0.1.1` at `50b6b54` remains the release.
6. If a fix ships: rebuild → reinstall the daily copy → §9 hash gate → smoke,
   then judge the fix.



~~Stage 4A is closed at 48 / 48.~~ — historical, kept for the shape of the note.
~~4A-4 is accepted. Next is 4A-5~~ — the fourteen that remain: the ten SVG
drawing primitives plus `Flashcard`, `Celebration`, `Carousel` and `Popover`.
Three things carry forward:

1. **`Popover` is the only remaining component that overlays the host document.**
   It needs its own containment check, in the shape ADR-009 took: decide the
   boundary in an ADR before the renderer exists.
2. **Countable marks.** `Chart` gives every drawn element a `data-chart-mark`
   attribute, so a test (and the browser probe) can assert *how many* were drawn.
   The SVG primitives should do the same — the D20 lesson, applied before the
   defect this time.
3. **`IconButton`'s placeholder glyph** still draws its own `icon` name. `Icon`
   now exists but draws its name too, so there is nothing to gain by wiring them
   together until a real icon set lands. Recorded so it is not mistaken for an
   oversight.

Two things from the 4A-3 run still apply:

1. **Carry the documented action form into the fixtures.** The 4A-3 unit spec
   calls `renderProgram` directly, which skips the backend's name check, so it
   accepts `Action([@Set($v, 1)])` while the live path rejects it with
   `VZO002 unknown component "Action"`. The skill text documents a bare
   `@Set($v, value)` step and a model writes that, so nothing is broken — but a
   jsdom spec that is more permissive than the host is a trap worth closing.
   Observation **O1** in `evidence/phase-4a-3/MANIFEST.json`.
2. **Reuse the probes, do not rewrite them.** `probe-v1-ime-cdp.mjs`,
   `probe-v2-timer-focus.mjs`, `probe-v3-themes.mjs`, `probe-v5-persistence.mjs`
   and `probe-c1-eleven.mjs` in `evidence/phase-4a-3/` are the working shape for
   browser acceptance: each refuses to run without a fresh smoke stamp and exits
   2 when the environment — not the product — is what failed.

Everything below is the previous session's note, kept because its lessons still
apply to the local run.

**The working tree was dirty and is now committed.** The three accepted phases
(stage 3, 4A-1, infra-1) sat on top of `9b46cec` for a session and were committed
as **`5d2a3e9`** at the start of this one. A separate audit confirmed the commit
is self-contained: no `lib/`, `tmp/`, `node_modules/` or
`evidence/.smoke-stamp.json`, no file under `src/backends/`, and its baseline is
reproducible from a clean export.

**4A-2 is closed (PASS).** Record: `docs/reports/PHASE-4A-2-REPORT.md`, manifest
`evidence/phase-4a-2/MANIFEST.json`. Baseline to protect: **749 passed / 15
failed / 764** — the phase verdict was reached on 747 / 762, and the two extra
tests are the D20 structural guards added at close. The failure set is identical
to the 4A-1 baseline after normalising
timings; `tsc` clean both projects; differential **31/31**.

### Before 4A-3 starts: two maintainability changes, already made

These are **not a new infra phase**. They are the two things the owner asked for
at close, and both are done:

1. **`HANDOFF.md` no longer carries dynamic state.** It is now a navigation index
   only — where things are, and the three things that look like defects but are
   not. It records no HEAD, no test count, no workflow state. State lives in
   `STAGE.md` (what this stage may touch), `session-log.md` (what happened), and
   `git status`/`git log` (what the tree is). One fact, one owner.
2. **`AGENTS.md` §2 is now "one writable tree, one writing session"**, with a
   pre-write check (HEAD, dirty files, files changing while you are not writing,
   the server port) and git worktrees as the supported way to run parallel
   agents. The worktree caveat is stated there too: it isolates files, not the
   `bsk` daemon, the DSH server, the browser tab, or `tmp/`.

### D20 is now a standing rule, not just a fixed defect

`AGENTS.md` §6 gained **"A passing unit test is not a correct DOM"**, backed by a
new `tests/openui-dom-structure.ts` (`countOf`, `shapeOf`, `depthOf`,
`describeShape`). The `List` tests were rewritten to assert structure rather than
the presence of strings, and the guard was **validated by re-introducing the
defect**: 3 of the new structural tests failed on it, including
`listitem inside listitem`, which no regex over raw markup can detect. The fix was
then restored and the spec returned to green.

That validation matters more than the tests: a regression guard that has never
been seen to go red is a guess about what it protects.

### 4A-3 is next

`Input`, `TextArea`, `Select`, `SegmentedControl`, `Checkbox`, `RadioGroup`,
`DatePicker`, `Timer`, `Form`, `IconButton`, `Pressable`. Scope and gates are in
`STAGE.md` §Stage 4A. Two things specific to that batch:

- **Every one of them binds `$state`.** This is where the P3 persistence and
  `@Set` path prove their generality, so "renders" is not the bar — a bound input
  must write `$state` and survive a reload, which is exit criterion 2.
- **`IconButton` and `Pressable` are action carriers**, like `Button`. They must
  go through `write.runAction`, the same channel, or a second way for a control
  to reach state appears.

**Scope note.** The toolchain and documentation system are mature enough. Prefer
product capability and real-browser acceptance over more test-infrastructure
work; `infra-1` is closed and 4A-3 is a feature batch, not an infra one.

### What 4A-2 learned the hard way, and 4A-3 should not re-learn

1. **Assert counts, not presence.** `List([ListItem(...)])` drew two rows for one
   item and every unit test passed, because the tests only checked that the
   expected strings were somewhere in the markup. Assert how many things were
   drawn (D20).
2. **Measure a token before using it.** `--font-mono` looks obviously real — it
   is declared in `src/frame-css.ts` — and the host has never published it. The
   frame vocabulary is not the host vocabulary (D21).
3. **A colour is not a metaphor.** `--primary` is a *surface fill*; as 16px text
   it is 4.23:1. Contrast has to be measured against the effective backdrop, and
   11px text is the case that fails first (D22).
4. **A dialog dims the page.** Driving the host's Settings control leaves the
   Settings dialog open, which greys the card in a screenshot. Close it before
   capturing, or compare computed styles rather than pixels.

### Operational state that does not survive the session

These were started by this conversation and die with it. A new session must
re-create them; nothing in the repo can.

| Thing | How it was started | Evidence of life |
| --- | --- | --- |
| `bsk` daemon | `$env:BSK_AUTO_START='0'; bsk daemon start --foreground --session-idle 4h --daemon-idle 8h` as a background job | `bsk status --json` → daemon 0.4.1, protocol 1.8, `version_skew: false` |
| Isolated DSH server on :3093 | `$env:DSH_HOME=(Resolve-Path 'tmp/dsh-p3').Path; dsh --profile p3web --no-open --port 3093 --host 127.0.0.1` | URL printed to `tmp/dsh-p3/web<n>.out.log` — **read the newest one; the number increments and the token changes every start** |
| Agent-window session | `bsk session start --browser 0b5a787d --name … --json` | session id was `ggbi` this time; **it changes every start** |
| Agent tab navigated | `bsk navigate --session <sid> --tab-id <tab> -- "<url>"` | otherwise the tab stays `about:blank` and G0 blocks |

**A stale bundle is the first thing to check, and `pnpm install` lies about it.**
For a `file:` dependency pnpm reports "Already up to date" and keeps the
hard-linked old copy in the profile, so a build that happened after the install
is not what the browser runs. To refresh it, remove the profile's
`node_modules/@dsh-unified/visualize` directory and `pnpm install` again, then
confirm with `Get-FileHash` on both halves. This cost a full measurement cycle
this session; the §9 check is what caught it.

**A redacted working tree is not a redacted history.** `git grep <secret> <file>`
searches what is on disk; `git grep <secret> $(git rev-list origin/main..main)`
searches what is in the commits. Removing a value in a *later* commit leaves it
intact in the object of the earlier one, and `git log -p` will still show it.
Run the second command before claiming a leak is fixed, and prefer fixing the
commit that introduced it over adding a commit that removes it — a follow-up
commit is a tombstone, not a deletion.

Five traps, all hit across this session and the last:

- **The daemon needs a persistent foreground task.** `bsk status` from a normal
  one-shot shell fails with `cannot start an independent Windows daemon`. Start it
  as a background job and keep it alive; then set `BSK_AUTO_START=0` for clients.
- **A fresh agent window opens on `about:blank`**, and evaluating against it
  *hangs* rather than failing. Navigate first. `probe.mjs --what=smoke` reports
  this in 0.3 s instead of hanging, which is the whole reason G0 exists.
- **Only one process may hold :3093.** Before starting a server, check
  `Get-NetTCPConnection -State Listen | ? LocalPort -eq 3093`; if it is held,
  reuse that server and read its token from the newest `web<n>.out.log`. dsh does
  not report a bind failure where you would look for it — the symptom reads as
  "the server crashed".
- **Repeated server restarts can wedge the agent tab.** The symptom is
  `A page frame is not responding`, and then every call hangs. `bsk status` stays
  healthy, which is how you know it is the tab and not the daemon. A fresh
  agent-window session clears it; there is no need to restart the daemon.
- **`bsk navigate` takes the URL positionally.** `--url` is rejected and `--tab-id`
  is required when the session has more than one tab.

Six things carried forward:

1. **The HTML cross-view hazard** is pinned by three regression tests and
   deliberately unfixed. Fixing it changes shipped behaviour and needs its own
   decision.
2. **The narrower-reader trap.** Any surface that reads cards with
   `visualizeMetaFrom`, or values with a component lookup, silently drops a
   variant (D14, D15). Both were found by probing what rendered, not by reading.
3. **A05, A06, A09** (stage 3) and **A9** (4A-1) are NOT browser-verified. Do not
   count them as browser passes in a later summary.
4. **A coverage number must be measured from the code, not copied.** The
   inventory said "8 of 48" for three sessions and was still saying it after the
   renderers existed, because it mirrored the table by hand (D19).
5. **A unit test that checks for the presence of text is not a rendering test.**
   4A-2 shipped a `List` that drew two rows for one item while 62 assertions
   passed, because they asked "is the title in the markup?" rather than "how many
   rows were drawn?" (D20). Count what was rendered.
6. **A bridged `var()` must name a token someone has *seen resolve*.** The
   measured allowlist in `tests/openui-layout-4a1.spec.tsx` is what turns that
   from advice into a failing test; it refused two new names in 4A-2 until each
   had a measurement behind it (D21, D22).

---

## History

### Session 36 — 2026-11-08 (daily deployment accepted; trial phase begins)

**Owner record (the acceptance):** the daily DSH desktop app was restarted and
runs normally; **Stage 7D math plotting and the token-optimization work are
initially accepted**; the plugin enters the **daily trial**. Seven follow-up
principles were set: no new development stages / test frameworks / large audits;
no unrequested change to the working math-plot module; changes only from
real-use problems; `@ToAssistant` awaits the upstream provenance interface;
`@OpenUrl` stays Deferred; minimal issue record with no duplicate documentation
system; no tag move and no automatic Release.

**Checked this session (commands, not inferred):** the daily profile
`~/.dsh/profiles/desktop` depends on `file:<repo>` and lists the plugin in
`dsh.profile.bundles`; installed `lib/client.js` sha256 `B03974D7…` equals the
repo build; the three Task-7 assets equal the repo. Transcript:
`evidence/daily-trial-2026-11-08/01-installed-state.txt`. Working tree clean;
`main == origin/main` at `bd67b65` before this round's docs commit.

**Documentation only** — session-log top block (§1, §2, new §2e, §3–§7),
`STAGE.md` (7C/7D/trial rows + a Daily-trial section), and the stale "swap not
executed" statements in `STAGE-7C-DAILY-BASELINE.md` and
`evidence/stage-7c-daily/README.md`. No `src/`, test or asset change; the full
suite was not re-run because nothing executable changed. No tag moved; no
release.

**Not claimed** — the 8-point post-swap checklist was not individually
re-measured; the owner's restart report is the operational acceptance. The two
known limits stay open and NOT VERIFIED: the two-surface live divergence, and
tick legibility in *model-generated* math cards.

### Session 35 — 2026-11-08 (task-7: Option C adopted + wording fixes verified)

**Work** — implemented the owner-approved Option C fast path in the skill, the
charts.md axes wording fix and the example-header "verified composition template"
wording (assets only; no src/renderer). Re-applied qwen parity on the isolated
p7c host (backed up and restored later), verified qwen/deepseek-v4.1-flash in
request/context + header, and ran two fresh 1-turn trials.

**Results** — T7-t1 (standard prompt): 155,859 tokens, cache 71.5%, calls
skill/read/read/visualize, 5 steps, 131 s; accepted Stage-7D quality. T7-t2
(downward, vertex near (5,3)): 133,680 tokens, cache 61.9%, calls
skill/read/visualize, 4 steps, 158 s; quality correct (downward, vertex (5,3),
window [0,10] around h=5, symmetry x=5, roots 2.6/7.4, no fake origin). Both:
exactly one visualize, zero pwsh/write/edit, no charts/design/lib content reads.

**Caveats** — n=2, single-run variance 15-20%; 144.8K T7 average sits between
earlier C (130.6K) and A (207.3K); T7-t1 read the references directory listing
(extra call); the "axis out of view → omit letter" rule was not exercised by the
T7-t2 window. Daily profile not touched/installed at the time; the Task-7
commits were on `origin/main` by 2026-11-08 (§1).

### Session 34 — 2026-11-07 (token-efficiency 261K investigation + A/B/C)

**Trigger:** the accepted daily run showed 261K tokens / 4m18s; decomposition
showed 98% decode time, one 30.6K-token reasoning step re-sent into the final
prompt, ~15.7K/request host overhead, and only ~8.3K of visualize skill. Task:
measure whether layered/reference-copy skill wording reduces tokens without
quality loss.

**Work** — restored qwen/deepseek-v4.1-flash parity on the isolated p7c host
(provider + default-model entries + daily credentials; verified in
request/context and request/header.config); built variants A/B/C under
`tmp/token-variants/`; ran five valid fresh 1-turn sessions; measured
`tokenUsage` totals, cache %, steps, calls, wall time and card quality.

**Results** — A 207.3K avg (224.6K/190.0K), B 179.9K (1 trial), **C 130.6K avg
(141.3K/119.9K, 3 calls/4 steps, 110-178 s)** → C ~37% below A and ~50% below
the owner baseline, quality preserved. Recommendation: use C for standard
y=f(x) cards, hybrid full rules for complex cards; host-side overhead and
reasoning effort are separate (non-plugin) levers.

**Caveats** — B2 aborted (browser session stopped), n=2, cache% 48.7-66.4,
reasoningEffort inferred; raw transcripts kept machine-local, only summaries
committed. No push; daily app (:64369) and daily profile untouched. Report
`docs/reports/TOKEN-EFFICIENCY-2026-11-07.md`; evidence
`evidence/token-efficiency/manifest.json`.
### Session 33 — 2026-11-07 (over-execution scope limit for the visualize skill)

**Trigger:** the first over-execution incident in daily use — one quadratic-card
request consumed 62 tool calls and 16.7 min, built its own verification harnesses
in `%TEMP%`, read the installed plugin internals and was still patching after the
card had rendered on call 3.

**Classification (kept in the report):** model autonomy primary; Stage 7D skill
wording contributing (graded/test-suite tone, thresholds and "before returning,
check", no one-shot or no-scripts boundary); DSH host enabling (coding agent with
pwsh/write/edit, repo cwd); plugin renderer not at fault.

**Fix (assets only):** `## Scope` block in `assets/visualize-skill.md` with
one-shot authoring, no workspace files/scripts/harnesses/Node/DOM/browser tests,
one visualize call (patch only on tool error), render = done, compose-time static
check, Chinese 1-2 sentence reply and no process narration; "graded" removed from
the axis paragraph; composition-rules sentences in `charts.md`; composition
reference header in the example. No src/tests/renderer change.

**Verification:** isolated p7c host (profile plugin reinstalled; installed skill
byte-identical to repo) and five fresh sessions. Pre-tightening: 5 calls/3m03s and
6 calls/5m25s (time fail). After one allowed tightening: 4 calls/4m01s (time
miss), then **4 calls/2m36s and 6 calls/1m23s — both PASS** (zero pwsh/write/edit,
one visualize, rendered card, one Chinese sentence, workspace clean). Compared to
the baseline: 15-29x fewer tool calls, 6-12x faster. Evidence
`evidence/overexec/`; report `docs/reports/OVEREXEC-2026-11-07.md`.

**Residual risk:** wall-clock is model-latency dependent (trial 3 missed despite
identical text); reference reads run 2-4 not 1; model autonomy remains primary.
No push; no tag/release; daily app (:61828) and profile untouched.
### Session 32 — 2026-11-07 (Stage 7D: math-function plot quality)

**Trigger:** the owner's first daily-use quality complaint on the quadratic card
("图像显示效果不理想"). Task-4 brief: one renderer token bug, one recipe, one
example; no refactors.

**Root causes.** (1) The generated card hard-coded `XMIN=-10, XMAX=10` and derived
Y from the canvas aspect — at the owner's `a=1.1,b=-6.8,c=10` the visible plot was
a short clipped arc with huge margins and 15 ticks. (2) `charts.md` had no math
function recipe and framed charts as "Chart.js first". (3) `TOKEN_BRIDGE` never
bridged grid/axis/context, so in whale style `--viz-grid == --viz-axis` (both the
host border-l2) — measured `rgb(229,229,229)` rows in the before screenshot.

**Fix.** +3 bridge entries (grid→border-l1, axis→label-tertiary, context→
label-caption; all tokens re-measured on 0.2.2-rc.1), one frame-css fallback
line, a new charts.md section with the quadratic auto-window + hysteresis +
axis/tick/mark rules, and a working `quadratic-explorer.html` example referenced
from the skill. No other product files changed.

**Verification.** typecheck/build/tests green (946: 942/4), §9 hash gate, probe
smoke, real host on isolated p7c (:3096). In-chat before/after screenshots; the
after card's frame document (extracted from the live iframe srcdoc and opened as a
tab at card width) was driven through six parameter scenarios: 0 tick overlaps,
curve 0.62–0.79 of plot height, correct vertex/roots/symmetry each time. The
owner's original card re-run at `1.1/-6.8/10` showed the clipping (curve bbox
5203px on a 300px plot).

**Honest limits.** Tick colour in model-generated cards is NOT VERIFIED (this run
used the caption tier, 2.04:1 on white; the reference example is 18.08:1). Dark
theme is verified through the host's own `data-ds-dark-theme` attribute plus a
session switch so frames re-bake with dark tokens (`after2-inchat-dark.png`,
sha256 E3C239CC…), not through the settings UI (that control is not in the
accessibility tree). Generation is not deterministic — two attempts were needed
for the axis letters; the template now carries them verbatim. Scenario captures
use the frame document as a tab while the primary evidence is in-chat. Evidence:
`evidence/stage-7d/manifest.json`; PNGs remain in gitignored `tmp/quad-issue/`.

**Commits:** one for code+example, one for docs/evidence. No push; no tag move; no
release; the daily profile and the :55142 app were never touched.

**Second close-out (stale window).** `holds()` now re-fits when the span drifts
>1.4×/0.75× from a fresh target or the vertex leaves its 10-40% band, so the
sequential drag a→b→c no longer keeps an intermediate loose window; the y
tick-label thinning bug was removed. The example at 1.1/−6.8/10 now measures x
[0.44,5.74], y [−2.02,4.85], 11 labels/0 overlaps, vertex 22% above bottom,
coverage 0.98 (`example-owner2.png`, sha256 3C8DB12D…). The model's third
regeneration still had a loose window and generic-class labels, so the model card
stays NOT VERIFIED for this quality bar; the template is the verified artifact.
`charts.md` carries the quality condition so the model is told the rule.

**Close-out round (after review).** Fixed the axis-letter instruction into a graded
checklist with the two SVG `<text>` lines verbatim; the second fresh-session
regeneration carries `axis-label-x`/`axis-label-y` and both letters, exact owner
values (1.1/−6.8/10, vertex (3.1,−0.5), roots 2.41/3.77, 0 overlaps). Hardened the
reference example per review (foreground ticks 18.08:1, collision thinning, curve
clipPath, symmetric linear window) and rendered it at the owner's coefficients
(`example-owner.png` sha256 9F35235B…). Captured dark via the host mechanism; the
only remaining gap is tick colour in *model-generated* cards (caption tier in this
run). Two more commits record this round.
### Session 31 — 2026-11-07 (Stage 7C: Gate 3 request, 0.2.2 compatibility, daily baseline)

**Scope:** the owner's three workstreams, executed in order. No product code changed; the
daily profile was not touched; nothing was sent upstream; no tag moved.

**A. Gate 3 — what upstream actually needs.** Re-read the public release source
(`dsh-v0.2.2-rc.1` = `66491b05e3`, also the installed host; npm `next` = 0.2.2-rc.1, no newer
release). ADR-016 Option B assumed "schema field + log check + source kind + bubble badge";
two of those are unnecessary:
- **No host UI:** `conversation.chat.user.before` is an existing source-aware Chat slot
  (`client/ui-chat … slots.ts:230,457`, rendered at `MessageItem.tsx:226`, shipped precedent
  `experimental-liveshare`). The badge is plugin-side from the host-recorded source.
- **No new source kind:** the existing `'user-rpc'` source gains an optional `origin`, so
  dedupe/echo (`source.kind==='user'` + `rpcId`) and row classification are untouched.
- **The host must still change:** the prompt parameter codec is strict
  (`additionalProperties:false`), so a plugin cannot smuggle the field; and provenance must be
  host-validated. Ask: `SessionPromptRequest.origin?: {kind:'tool-call', callId}`; validate
  the id against a committed `tool/call` in the resolved session; record
  `{kind,callId,tool,turn}` (tool/turn host-derived) on the durable source; reject unknown.
- **Channel:** the repo accepts reports in Discussions and **not** external PRs. The draft is
  a Discussion post, not sent.
- Evidence: `evidence/stage-7c/gate3/` (15/15 anchors re-fetched and asserted; a real Gate-2
  session log proves `source` durability — metadata only, content never printed).

**B. 0.2.2-rc.1 compatibility.** The two Gate-2 findings were one range-selection bug:
`^0.2.1-0` cannot admit `0.2.2-rc.1` (semver prerelease tuple rule), so the profile resolved
0.2.1-rc.5 peer copies whose `cordis ~4.0.5` conflicts with the host's 4.1.0. Minimal fix:
devDeps → 0.2.2-rc.1, cordis → 4.1.0, six peer ranges gain `|| ^0.2.2-rc.1`. Verified:
peers check 0, both tsc projects 0, build 0, full suite **942 passed / 4 skipped / 946**,
clean isolated-profile resolve (`dsh-*@0.2.2-rc.1` + cordis 4.1.0, peers check 0), and a real
host load (`visualize` called, card rendered, console clean, style route 200). Rebuilt
`lib/client.js` is **byte-identical** to the v0.1.1/Gate-2 hash `E1BF4A82…`. Corrected the
ADR-016 claim that 0.2.2 ships no `.d.ts`: the npm tarballs do; the asar extraction omits them.

**C. Daily baseline.** Confirmed the daily profile is `~/.dsh/profiles/desktop` (GUI PID 21788
on :50270) and that it loads `@nagi-ovo/dsh-visualize ^0.1.7` — so the fork is a **swap**, not
an addition. Wrote the install/upgrade and rollback procedure (not executed). Built an
isolated home/profile (`tmp/dsh-7c`, `p7c`) installed the same way and ran real model turns:
knowledge card 0→2, math card with slider 2→4, sorting card with button 4→6, refresh restore
6→6 with titles preserved, session switch 6→6 restored, idle stability 6→6 with 0 unrendered
and 0 console errors, a **real pointer drag** (速度 1→5) and persistence across reload
(both copies read 5). 8/8 scenarios, 0 failures.

**Setbacks/limits recorded, not hidden.**

- The shared probe's G0–G3 run could not finish: this host repaints continuously and the
  probe's fixed 4-attempt evaluate retry budget is too small; the same gates were re-run with
  a larger bounded budget in `acceptance.mjs`. Recorded as an environment/harness limit, never
  as a product FAIL.
- bsk sessions got stuck once after a timed-out `fill` (the modal "预览版说明" occluded the
  composer); diagnosed, modal dismissed, sessions restarted. Killing the daemon closes the
  agent browser; it must be relaunched and the browser reconnects.
- The two surfaces of one card can diverge live while interacting; they converge after a
  reload. Pre-existing presentation behaviour; recorded as a known limitation.
- Daily-profile swap, HTML backend in 7C, implicit model tool selection and 0.2.1 runtime are
  **NOT VERIFIED**, each stated with its reason.

**Commits:** `f49fdf5` (Gate 3), `96e7c9a` (compat). Final docs/evidence commit follows.
No push, no tag move, no release.
### Session 30 — 2026-11-07 (Stage 7B Gate 2: real-host pre-validation)

**Owner decision recorded first:** ADR-016 **Option B** (minimal upstream change), with the
order changed — validate the existing confirmation mechanism on a real host **before**
asking upstream, and do not add a second host API (Option C) without evidence. Also two
independent issues: real 0.2.2-rc.1 peer compatibility (not typecheck), and push the pending
commit.

**Push:** proxy `127.0.0.1:7890` was back; `git push origin main` sent `39a434c`
(`20de67e..39a434c`). No force, no tag move; `v0.1.1` still `50b6b54`.

### The isolated host (no product code, no live GUI)

- `tmp/dsh-022` as `DSH_HOME`; profile `p22web` = `dsh-base` + `dsh-web-app` + a
  **test-only probe** (`tmp/v7b-probe/`) + this repo's plugin.
- Probe = a cordis plugin with one authenticated route on the host's `/api` channel
  (`/api/visualize-probe/op`): `roots`, `session`, `ask`, `prompt`, `archive`, `events`.
  It is never shipped; `prompt`/`events` reach host-internal APIs **for measurement only**
  and say so in the file.
- Host: installed asar 0.2.2-rc.1, `--profile p22web --no-open --port 3094`; browser: bsk
  daemon started as a managed `--foreground` background job (the daemon's own advice), Edge
  agent window driven through `evidence/lib/cdp.mjs`.

### Measurements (evidence/stage-7b/real-host/)

| Question | Result |
| --- | --- |
| ask outside a turn | **works**: idle session 1,340 ms; after a real turn 2,030 ms; host-rendered card + answer returned; agent `idle` |
| confirmation vs submitted bytes | **byte-equal** on the title path (`**bold**`, backticks, `<b>`, `&`, emoji, newline preserved); durable message byte-equal. **Long text visually clipped at 68 px** (10 lines → `scrollHeight` 222 px, `展开` toggle) |
| archived session | **trap confirmed**: `{accepted:true}` in 13 ms → `turn/start` → `turn/end {blocked}`, **no `user/message`, no error**; archiving an open session also removes its composer |
| duplicate submission | two identical prompts, different `requestId` → **two** `user/message`; no content dedupe |
| result observability | admission only from the call; a plugin can verify delivery from the durable log (`rpcId` in `user/message` + `turn/start`); the card has no channel |
| plugin on 0.2.2-rc.1 | **runs**: `visualize` called, OpenUI card rendered end to end (`compat-card.png`), style route 200, installed hash = build `E1BF4A82…` (450,559 B). Declared peer range still excludes 0.2.2-rc.1; `pnpm peers check` fails (unmet `cordis`, 4.1.0 vs `~4.0.5`) |

**Setbacks recorded rather than hidden.** UI `fill` kept failing with `fill_target_changed`
on a stopped/streaming conversation (untargeted `press` also hit `observation_changed`), so
the compatibility prompt was injected through the same admission command the Remote uses —
labelled as measurement. The probe gained `prompt`/`events` mid-session, and because host
modules are cached each probe change meant reinstall + host restart (new token → re-navigate);
that cost is visible in the transcript, not a product finding.

**Not done, deliberately:** no dispatcher change, no card↔host channel, no upstream request
yet, no tag/release. Stage 7B Gate 3 (the provenance ask) and Gate 4 (implementation +
security acceptance) remain.

**Commands that produced the verdicts:** `node tmp/v7b/run.mjs {boot,askidle,turn,askafter,parity,longclamp,archived2,dup2}`,
`node tmp/v7b/compat2.mjs`, plus `dsh plugin --profile p22web add file:…`,
`dsh plugin --profile p22web peers check`, `bsk session start/navigate/cooperate sync`,
and `Select-String` reads of the extracted 0.2.2-rc.1 tree. Raw outputs are the JSON files
under `evidence/stage-7b/real-host/`; the trimmed evidence tree is 129 KB, 42 files.

### Session 29 — 2026-11-07 (Stage 7A: host capability evidence + `@ToAssistant` ADR)

**Closed Stage 7A. No product code, no version bump, tag untouched.** Deliverables:
`docs/reports/STAGE-7A-HOST-CAPABILITIES.md`, `docs/decisions/ADR-016-TO-ASSISTANT-STAGE-7A.md`,
`evidence/stage-7a/` (six files), this file's §1/§2/§6/§7.

### The premise this session had to correct before it could answer anything

Stage 4B-2 read `tmp/dsh-host-src` and cited it as "the installed asar". It is
**0.2.1-rc.5**. The installed desktop host is **0.2.2-rc.1**: the asar header names
`@deepseek-ai/dsh-desktop` 0.2.2-rc.1, its bundled runtime is 0.2.2-rc.1; of the **331**
`@deepseek-ai` entries, **321** `dsh-*` packages are 0.2.2-rc.1 (10 others carry their own
versions), and `resources/runtime/cli/bin/dsh.cmd` launches
`app.asar/.../dsh-desktop-host/lib/cli.js`. The stale tree's files differ by hash from the
installed ones (`evidence/stage-7a/host-provenance.json`).

Consequences that changed the stage's answer: `dsh-client-ui-slots` no longer exists as a
package (its `SlotCore` is a web-shell builtin), 0.2.2 packages ship no `.d.ts`, and
`dsh-action-cards` / `dsh-client-ui-action-cards` are new. Every old `file:line` is
therefore unusable, and the whole capability question had to be re-derived.

`tmp/dsh-host-0.2.2-rc.1/` was extracted with a small asar reader that verifies each file
against the archive's own SHA-256 before writing it (`evidence/stage-7a/asar-tool.mjs`);
the reader's first parse was wrong (nested pickle sizes) and was corrected against a
hexdump before any evidence was recorded.

### What the three investigations found (Lead verified the decisive lines)

| Question | Result |
| --- | --- |
| Card-initiated submission | **Yes** — `inputActions.setDraft/submit` (slot prop), `session.prompt` Remote via a retained session, `agent.steer`. `submit()` is `(): void` and forces queue mode (`conversation:15392-15394`, Lead-verified). |
| Verifiable result | **No at card level; partial at plugin level.** Acceptance `{accepted:true}` only; delivery goes to the composer via `onRetire("observed")`; an archived session accepts then blocks the turn silently. |
| Trusted identity | `sessionId` + tool `callId` are host-supplied and the opaque-origin iframe cannot forge them; turn is only in start-stage blocks / durable events / turn-tail. |
| Confirmation the card cannot fake | **Exists in source and is plugin-callable**: `ctx.userQuestions.ask()` (no turn check in the service; host-rendered; the browser answerer needs the live root agent — between-turn liveness unverified). The approval panel is a second audited surface but **throws outside an open turn**. Neither shows host-read message bytes; `detail` is re-rendered as Markdown |
| Message attribution | **Absent.** The prompt wire has no source field; the host builds `{kind:'user', rpcId, clientTimeZone, principal}` (`session-controller/index.js:4048-4061`, Lead-verified); `MessageSourceMap` has no card kind; `'user'` renders as a plain bubble. |
| `@OpenUrl` | **Absent, unchanged** — `shell.openExternal` is Electron-main policy only; the sidebar tab is the only mediated open; `open-in-app` is directory-only. |

### The answer the stage was asked for

**`@ToAssistant` requires exactly one host change** — host-validated, rendered message
attribution. The confirmation requirement no longer needs requesting: it is available via
`userQuestions.ask`, which changes ADR-015's premise without relaxing any of its
requirements. **`@OpenUrl` requires a separate host change** (plugin-callable external open),
as ADR-014 already recorded.

`ADR-016` lays out three options and recommends **Option B** (request only the attribution
change, then implement). Option A (plugin-only, notice-row attribution) is rejected under
ADR-015's unchanged requirements; Option C (dedicated message-bound confirmation API) is the
larger ask if upstream prefers a complete surface. The ADR is **Proposed**; no decision is
recorded, and the action stays refused.

### Method, and what it cost

Three read-only investigators worked in parallel on disjoint evidence files
(`submit-capability.md`, `attribution-capability.md`, `confirmation-and-openurl.md`), each
claiming a shared task; the Lead independently verified the load-bearing lines (`submit`,
prompt source construction, `ask()`'s missing turn check, approval's turn check, no card
source kind, action-cards composition) rather than trusting the summaries. Every claim is
graded **Read** / **Type** / **Ran**; nothing was executed against the host, so nothing is
claimed as verified behaviour.

Two version-skew residuals were found and recorded rather than hidden: the plugin's compile
baseline is 0.2.1-rc.5, and `peerDependencies: ^0.2.1-0` does not admit `0.2.2-rc.1` under
strict semver.

### Commands run, and their output

`node tmp/probes/asar-provenance.mjs` → exit 0 (0.2.2-rc.1 vs 0.2.1-rc.5, hashes differ);
`node tmp/probes/asar-tool.mjs extract …` → exit 0 (every file SHA-256-verified);
`node tmp/probes/asar-inventory.mjs` → 331 entries, 321 `dsh-*` at 0.2.2-rc.1, 10 independently versioned; plus the `Select-String`
searches recorded inside the three evidence files. No test suite run: no file under `src/`
or `tests/` changed.

**Deliberately not done:** no dispatcher change, no card↔host channel, no tag move, no
release, no browser run. Stage 7B starts only after the owner's decision.

**Push pending:** the docs/evidence commit is local (`ef897a6`); `git push origin main`
failed because the configured proxy `http://127.0.0.1:7890` was not listening. No CI run was
triggered. Retry the push (and let CI run) when the proxy is back; nothing in the commit
depends on it.

### Session 28 — 2026-11-07 (R2 made discriminating; no release)

**The R2 control left open at the v0.1.1 close now discriminates, for the
workspace-image create path it measures. No product change, no version bump, tag
untouched.**

Session 27's addendum recorded the problem precisely: `legacy-tool.ts:339` calls
`signal?.throwIfAborted()` *after* image resolution in **both** versions, so
"an aborted call throws and writes nothing" would pass with the fix absent. The
discriminator is the work done before the abort is noticed. The probe written for
it existed and had never been run. This session ran it — and the probe measured
nothing twice before it measured anything.

**Attempt 1 (the stored probe) died on import.** The mutant bundle was copied
under `%TEMP%`, where a bare import (`@deepseek-ai/schemastery`) cannot resolve;
`ERR_MODULE_NOT_FOUND` before any measurement. Fixed by keeping the copy inside
the tree (`tmp/`, gitignored).

**Attempt 1b reported `INCONCLUSIVE`, and that was also not evidence.** Both the
real build and the mutant showed 0 workspace reads. Two independent causes, each
invisible without asking *"does this rig do anything when nothing is aborted?"*:

- the fake registrant context had no `contains`/`stat` in `ctx.fs`, and
  `workspaceImageReader` feature-detects all four methods — so it threw before
  reading a byte;
- its `inject()` never invoked its callback, so `imageRoute.ready` stayed false
  and every image was reported undeliverable **before** resolution started.

Both builds were therefore inert, and "0 reads" meant "nothing ran".

**What the control does now** (`evidence/stage-7-pre/r2-mutant-control.{json,mjs}`)
— the built `lib/index.js` (`d1fd5f84…`) against a byte copy with exactly the
`resolveCardImages` entry check deleted (`ee2bf825…`, 1 of the 2 `throwIfAborted`
occurrences left), same mock host, two runs per condition:

| condition | workspace reads | store files added | outcome |
| --- | --- | --- | --- |
| v0.1.1 build, aborted | 0 | 0 | `AbortError` |
| mutant (entry check removed), aborted | 1 | 1 — orphan `sessions/s1/images/<sha256>.png` | `AbortError`, no card |
| v0.1.1 build, live signal (**connectivity control**) | 1 | 3 — card, manifest, image | card written |

**The finding worth keeping:** the pre-fix shape does not merely throw late — the
aborted call reads the workspace image and leaves an **orphan image file in the
content-addressed store**. The CHANGELOG sentence — "still read the workspace,
fetched images and wrote to the store — then threw the result away" — is accurate
for the workspace read and the store bytes. Its remote-URL half is **not part of
this control** (the fragment carries no URL); that half is unit-evidenced in
stage 6: `tests/images.spec.ts` "does no work for a call cancelled before it
starts" failed pre-fix returning `origin: 'url'`, and
`evidence/stage-6/abort-entry-red.txt` records the fetcher being entered. No
public fetch was added here — it would turn the control into a network test, and
the SSRF policy refuses non-public addresses.

**What it does not cover:** `action: 'create'` with one workspace image, and an
abort set before the call. The update path and an abort arriving mid-resolution
were not exercised; and the measured quantities are image work and store files,
not argument validation or linting, which still run before the abort.

**The rule this earns.** A negative measured by an inert harness is not
evidence. Every "it did nothing" needs a positive control showing the same rig
does something when the condition is removed. This session paid for it twice:
once when the mutant appeared to do no work, and once when the live control
showed the harness was doing no image work at all. The failure mode is now a saved
artefact rather than a recollection — `r2-inert-harness.json` runs the same two
builds through attempt 1b's broken context and records **0 reads for the live
call as well**.

**Docs updated:** `artefact-regression.json` (R2 gains `discriminativeControl`;
its verdict now says the entry-level check is non-discriminating on its own),
`negative-controls.json` (its R2 code-shape verdict downgraded from `PASS` to
`CODE SHAPE ONLY`, with a pointer to the behavioural control),
`RELEASE-EVIDENCE.md` §4/§5/§6/§7, this file §6/§7. The probe was copied into
`evidence/stage-7-pre/` verbatim and **re-run from there** to produce the
recorded JSON (committed with this entry; local paths redacted per the Session 27
convention); the inert-harness script was copied in and re-run the same way.

**Independent review, and what it changed.** A read-only reviewer reproduced the
run byte-for-byte (normalizing only the two absolute build paths) and confirmed
the mutant is exactly one deletion. It returned **FIX NEEDED**: the run was
sound, the prose overreached. Accepted and fixed — "closed"/"PROVEN" narrowed to
the workspace-image create path; the fetch caveat corrected to point at stage-6
unit evidence instead of claiming "code path only"; `negative-controls.json`'s
code-shape `PASS` downgraded; §5's heading no longer attributes R2 to
`negative-controls.json`; the live round's assertions hardened to require the
card `.html` and an embedded image; path matching made separator-agnostic; the
inert-harness failure saved as an artefact. One finding was **narrowed rather
than accepted**: the reviewer's "the local server used by the unit tests is
refused by the SSRF policy" — the cancelled test uses an injected stub fetcher,
not a local server, and the SSRF point holds for the default fetcher only.

**Commands run, and their output:** `node evidence/stage-7-pre/r2-mutant-control.mjs`
→ exit 0, verdict `PASS`; `node evidence/stage-7-pre/r2-inert-harness.mjs` → exit
0, verdict `INERT HARNESS, REPRODUCED`; `ConvertFrom-Json` parse check on
`artefact-regression.json`, `r2-mutant-control.json`, `r2-inert-harness.json` and
`negative-controls.json` → all OK. No file under `src/` or `tests/` changed, so
the full suite was not re-run; saying that is cheaper than implying it was.

**Deliberately not done:** the tag was not moved, no v0.1.2 (reasoning in §7),
and Stage 7 was not started.

### Session 27 — 2026-11-06 (v0.1.1 released)

**Released `v0.1.1` at `50b6b54`. Tag and GitHub Release published. No force push
at any point.** Release: https://github.com/Xin-zimu/dsh-plugin-visualize/releases/tag/v0.1.1

Stage 6 had already fixed the three product defects and left them under
`[Unreleased]`, with the decision to release explicitly deferred to the owner.
This session was that release.

### The thing that nearly made the whole verification worthless

Rebuilding `lib/` before tagging reproduced both CI hashes exactly — and in doing
so revealed that the **pre-existing** `lib/index.js` was `8d4bc669…`, containing
**zero** occurrences of `expandDisplayPath`. That is the *pre-fix* server half.
The installed profile agreed with it: its `client.js` was current, its
`index.js` was pre-fix.

All three Stage-6 fixes are **server-side**. So a browser run against that
profile would have been green while exercising none of them, and the green would
have been read as verification.

This is `AGENTS.md` §9's failure mode exactly — "the browser is not running this
tree, and no product code may be judged FAIL on that run" — except it happened on
the server half, where the §9 procedure had never been applied. §9 says to hash
the installed `lib/client.js` against the build; the asymmetry between the two
halves was invisible because only one half was ever checked. **The rule is now
"both halves", and this is why.**

### The environment had to be rebuilt before the test could mean anything

`displayOf()` only shortens a path that starts with `homedir()`. The existing
isolated profile lives at `tmp/dsh-p3` — outside `C:\Users\<user>` — so the `~`
round-trip bug **cannot fire there**. A second harness home was created under the
user profile (`…\AppData\Local\Temp\dsh-v011`), the rebuilt plugin installed into
it, and the host run on `:3094` while `:3093` was left untouched. The probe
refuses to run (exit 2) if the store is not under the home directory or the tab is
on the wrong host, so this cannot silently regress into a vacuous pass.

### What was verified, and the controls that make it mean something

| Check | Result | Control |
| --- | --- | --- |
| Both bundle halves match the build | PASS | — |
| Real host: create then update via the reported `~\` path, both separators | PASS — `alpha 0`, `beta 1` on disk | v0.1.0 **REFUSED** that identical path; v0.1.1 accepts it |
| Traversal through the widened reader | 16 attempts, **0 escapes** | — |
| Cancelled-at-entry call writes nothing | PASS, 3/3 rounds, listing identical | live-signal control **did** create its card — **historical row: this check is non-discriminating on its own; see the addendum and Session 28** |
| 8 concurrent creates onto one content-addressed name | PASS, 3/3 rounds, 8/8, 0 temp files | v0.1.0 failed **32 of 200** writes over 22 of 25 rounds, all `EPERM`; v0.1.1 **0 of 200** |
| A card written by an earlier build is patchable | PASS | — |

The rename control is the most valuable line in that table: it reproduces the
"1–3 of 8" the fix was written against, on this machine, from v0.1.0's own code
extracted with `git show`. Without it, "8/8 succeeded" would only show that this
machine was not racing today.

**One caveat stated rather than smoothed over:** the old code's 0 leaked temp
files in that harness does *not* contradict the original leak finding. The
store-level leak is a consequence of an abandoned temp file; the helper harness's
failure path still ran `rm(temp)`. The rename failures are what this control
proves, and `RELEASE-EVIDENCE.md` §5 says so.

### Derived numbers, and the two that were wrong

- `946` tests: **946 passed / 0 failed / 0 skipped on CI Ubuntu and CI Windows**,
  `942 passed / 4 skipped` locally.
  CI gate lines read directly from run `42170037015`: `windows: baseline 15,
  found 0, new 0`, `failsOnBoth: []`, `BUILDS IDENTICAL`.
- `STAGE.md` said "946/946 green locally". The local figure is 942 + 4 skips;
  946/946 is CI. Now stated as two numbers, because they are two facts.

### Process failure, recorded

A first full-suite run was made with `NODE_ENV=production` and reported 118
failures across 15 files. The cause was the environment variable breaking React's
`act()`, not the code — the run was discarded and re-made. The lesson is the
standing one: a red number is only information once you know what produced it.

### Pushing, when `git push` was not available

`git push` failed: the configured proxy on `:7890` was not running, a direct
connection was reset, and the SSH key on the machine is not authorised on the
account — while `api.github.com` was reachable and `gh` was authenticated with
repo write scope. The commit was therefore reconstructed through the Git Data
API. **The check was not "the API returned 201"**: every blob's remote id was
compared to the local id, and the assembled tree had to equal the local commit's
tree `e00ead43…`, which is only possible if every byte matches. The first attempt
**failed that check and refused to move the ref** — `core.autocrlf=true` means the
worktree holds CRLF while the object store holds LF, and reading the files instead
of the blobs produced 5 differing blobs. Reading `git cat-file blob` instead made
the trees identical. `git reset --hard origin/main` then aligned the local branch
onto the remote commit (zero content difference, different SHA), and CI ran on
that commit.

Network access was restored afterwards; the tag and Release were pushed with
ordinary `git push` / `gh release create`.

### Docs updated

`README.md` Status (was "release candidate… not yet tagged") and the
compatibility bullet (was 939/932); `STAGE.md` stage-6 row and its misleading
"green locally"; `CHANGELOG.md` `[Unreleased]` → `## [0.1.1]`, with a "Verified in
a real host" section; `package.json` → `0.1.1`; this file's §1 and §7.
Evidence under `evidence/stage-7-pre/`, home paths redacted with
`evidence/lib/redact.mjs` before committing (this session's first scan hit three
JSON files; after redaction the scan is clean).

### Session 27 — addendum (post-release corrections)

After the tag was pushed, an independent read-only review of evidence/stage-7-pre/ found three defects in the release documents. All three were re-verified here before being acted on; a fourth finding was disproved.

**1. The temp-file leak claim was false, and is removed.** CHANGELOG.md said the concurrent rename "failed and leaked temporary files", and README.md repeated it. Measured directly: v0.1.0's own writeFileAtomic catch block already runs rm(temp, { force: true }) for any code other than EEXIST, so a forced EPERM (destination made a non-empty directory) left **zero** .tmp files. The claim came from the *text* of the error message — which names a temp path — not from a file left on disk. No artefact anywhere under evidence/ measures a leaked temp file. Corrected in both files.

**2. The host run proved the native form only.** The changelog said the turn patched the card "for both the native ~\ and the POSIX ~/ form". Both browser JSONs contain **zero** ~/ occurrences. The POSIX form is covered at reader level and by unit tests, not by that run. Reworded so each claim names the evidence that carries it.

**3. "After a reload the conversation and its cards are still readable" overstated.** The probes record cardsAfterReload: 0 with framesAfterReload: 6/9. Readability of the conversation is supported; a card count is not. Reworded.

**Disproved:** a finding that the certifying CI run predates the version bump. Run 42170037015 is on 50b6b54, whose package.json already reads 0.1.1.

**Open — the one thing not finished.** R2's control does not discriminate. `legacy-tool.ts:339` calls `signal?.throwIfAborted()` *after* image resolution in **both** versions, so any aborted call throws and writes nothing regardless of the entry check; the recorded R2 evidence would look identical if the fix were absent. The discriminator is the work done *before* the abort is noticed — workspace image reads, and image bytes written into the store. A probe that builds a mutant bundle with the entry check deleted and measures those two exists at `tmp/probes/v011-r2-mutant-control.mjs` and **has not been run**. Treat the artefact-level R2 in `artefact-regression.json` as NOT PROVEN until it is.

**Status 2026-11-07 — closed for the workspace-image create path.** Session 28
ran it: the mutant reads the workspace image and leaves an orphan image file where
the shipped build does neither, and an un-aborted round proves the rig reaches
image resolution. See Session 28 above.

**Carry-forward:** tag v0.1.1 still points at 50b6b54, whose CHANGELOG.md carries the removed leak sentence. The corrections are a later commit on main; the tagged tree's text cannot be changed without moving the tag, which was deliberately not done. The GitHub Release notes were edited in place instead.
### Session 26 — 2026-11-06 (Stage 6: three product bugs behind the "platform failures")

**Stage 6 closed. The suite is green on every platform: 946/946 on CI Linux and CI
Windows, 942 passed / 4 skipped locally.**

The headline is not the green. It is that **three of the five causes v0.1.0 classified as
platform behaviour were product bugs**, and the classification is what kept them alive:
an error message naming an OS mechanism reads as environmental even when the product put
it in that position.

| v0.1.0 label | Reality |
| --- | --- |
| 6 symlink tests, platform | platform, confirmed — capability genuinely absent |
| 4 `~` path failures, platform | **product bug 1** |
| 1 timeout, platform | **product bug 2**, and the *mask* was a test shape |
| 1 rename EPERM, platform | **product bug 3** |
| 1 fs mock, fixture | fixture, confirmed — `readText` is a real API |
| 1 description fixture, fixture | **false accusation** — the assertion was mis-written |

### The three product bugs

1. **`~` round trip broken on Windows.** `displayOf()` emits `~` + the native separator,
   so `~\AppData\…`; both readers accepted only `~/`. **The tool handed back a path it
   would refuse.** Linux CI could not see it because `tmpdir()` is `/tmp` there — outside
   `homedir()` — so `displayOf()` is a no-op for every temp path. On Windows `tmpdir()` is
   inside `homedir()`, so every temp path is shortened and the bug fires. Fixed by widening
   the readers, not the producer: the same string is pasted into `update` *and* into a
   shell, and on Windows the native form is what those accept.

2. **The 5,020 ms "timeout" was a 39 ms failure wearing a mask.** `created.path` is the
   display form, the test handed it back, `ownedPath()` refused it and `workspacePath()`
   then *accepted* it as workspace-relative (the literal `~` directory exists inside the
   workspace). The update was misrouted and died before `resolveCardImages`, so the test's
   `fetchUrl` stub never ran, so the promise it awaited could never settle. The update had
   already rejected — nothing awaited it until after the gate — and `STACK_TRACE_ERROR` is
   vitest's sentinel for a timeout, which overwrote the useful message. **The real error was
   printed in the same output, under Unhandled Errors, for two stages.** Stage 5's note
   "a timeout is not a diagnosis" was right, and the diagnosis was already there.

3. **Concurrent rename returns EPERM on Windows.** `writeFileAtomic`'s comment asserted
   distinct temp names were enough. Measured: 1–3 of 8 concurrent renames failed and leaked
   `.tmp` files. Bounded retry added (20 attempts, 5 ms, EPERM/EBUSY/EACCES). `EEXIST` is
   deliberately *not* retried: for a rename it means the destination is a directory, and it
   is also the code used for "temp name taken", so retrying would leak the temp file.

Plus a fourth, smaller one: `resolveCardImages()` never checked the signal at entry, so a
call cancelled before it started still did workspace reads, fetched images and **wrote to
the store**, then discarded the result. One line at the entry point.

### The false accusation

`tool.spec.ts` was recorded as a fixture defect: "no skill provider registered, so the
description cannot name the contract". Both halves were wrong. `SKILL_BODY_PATH` is a
compile-time constant, so no provider affects it, and the description *does* name the file —
the assertion's `(\S+\.md)` cannot match a path containing a space, and this checkout is
`D:\Deepseek WorkSpace\…`. **The test only ever passed on space-free checkouts.**
I replaced it with a stronger assertion (absolute, exists, regular `.md`, and the three
relative references the sentence promises). Nothing was relaxed.

### The symlink item, decided rather than dodged

Measured the machine's real capability: file symlink EPERM, directory symlink EPERM,
directory **junction** OK, file hardlink OK, junction `realpath` resolves through.

Six containment tests needed a symlink. Each was **split at the capability boundary**:

- The directory-escape halves now run everywhere using a junction — a real reparse point,
  so the same containment check executes. **Four security assertions kept live locally**
  that would otherwise have been deferred.
- The four file-symlink halves keep their real symlink and skip visibly, naming
  `SeCreateSymbolicLinkPrivilege`. A hardlink was rejected as a substitute: it shares an
  inode, so the file is not reached *through* a link, `realpath` cannot see it, and the
  property would not exist — a test that looked green while checking something else.

**The skips are proven not to be a hiding place:** CI runs the same commit with **0
skips** on both platforms and 946 passed. Locally 4 skip; there 0 do.

### Process failure worth recording

Two of my own measurements were wrong because agents were writing while I ran the suite:
one read 902 tests with a transform error, another showed a `TypeError` from a half-written
file. I added a quiet-tree guard (no `src/`/`tests/` write in the last 30–60 s, verified
again after) before trusting any number. **In a shared writable tree a test count is
meaningless without an mtime guard attached to it** — the same conclusion the tilde agent
reached independently.

### Verification

| Command | Result |
| --- | --- |
| `npx tsc -p tsconfig.json` | exit 0 |
| `npx tsc -p tsconfig.client.json` | exit 0 |
| `npx vitest run` (local, quiet tree) | **942 passed / 0 failed / 4 skipped / 946**, exit 0 |
| CI `42154196690` Linux | **946 / 0 / 0** |
| CI `42154196690` Windows | **946 / 0 / 0**, `baseline 15, found 0, new 0` |
| Bundle hash, both CI legs | `e1bf4a82…31456ceb`, `BUILDS IDENTICAL` |

35 evidence artefacts under `evidence/stage-6/`, every fix red-then-green:
`tilde-red-A-without-tilde-fix.txt`, `tilde-red-B-without-rename-retry.txt`,
`abort-entry-red.txt`, `fixtures-d2-mutation-red-raw.txt`,
`timeout-regression-proof.txt`.

### Docs corrected

`tools/classify-failures.mjs` no longer calls the `timeout` cause a slow machine.
`PLATFORM-FAILURES.md`, `FAILURE-ADJUDICATION.md` (R1/C2), `PHASE-5-AUDIT.md` (N3) and
`PHASE-5-FINAL-GATE.md` (C2) are annotated as resolved rather than rewritten; the original
reasoning is kept because it was sound even where its conclusion was wrong.

### Not done

No new tag. `v0.1.0` remains the released version; the stage-6 fixes sit on `main` under
`[Unreleased]` and a 0.1.1 release is the owner's decision.

---
### Session 25 — 2026-11-06 (v0.1.0 released)

**Stage 5 closed. Released `v0.1.0` at `40b8241`, tag and GitHub Release both
published. No force push at any point.**

Release: https://github.com/Xin-zimu/dsh-plugin-visualize/releases/tag/v0.1.0

### The order it was done in, and why each gate was re-checked

The owner set the sequence and it was followed exactly. Three times during the
round a gate could have been satisfied by an *older* result; each time the newer
one was obtained instead.

| Step | What was done | Result |
| --- | --- | --- |
| 1 | `lib/` deleted entirely, rebuilt from source, hashed | `E1BF4A82…456CEB` — reproduced from nothing |
| 2 | N5 committed **alone** | `10b9bea`, 1 file, 5 insertions / 3 deletions, docstring only |
| 3 | Premise corrections committed | `56afff4`, 9 files, 881 insertions |
| 4 | Audit + adjudication committed | `3e5f586`, 4 files |
| 5 | Evidence committed | `44ab279`, 40 files, no screenshots, handoff zip excluded |
| 6 | Full local gates on the candidate | tsc 0/0; 924 / 15 / 0 / 939; failure set identical |
| 7 | CI on `44ab279` | success, `e1bf4a82…`, `windows: baseline 15, found 7, new 0` |
| 8 | **CHANGELOG corrections found → new HEAD** | `40b8241` — and CI was **re-run**, not inherited |
| 9 | CI on `40b8241` | success, same hash, Linux 0 failures, `failsOnBoth: []` |
| 10 | Tag `v0.1.0` + GitHub Release | published, non-draft, non-prerelease |

**Step 8 is the one worth recording.** Preparing the release notes surfaced two
factual errors in `CHANGELOG.md`: `Known issues` still claimed **"No CI"**, and
described all 15 failures as platform behaviour when 2 are fixture defects. Fixing
them changed HEAD, which invalidated the CI result from step 7. Rather than tag
`44ab279` on the strength of that result, or tag `40b8241` on the strength of it,
CI was re-run on the new HEAD and the hash and gate lines re-read from the log.
That is the difference between "CI passed recently" and "CI passed on this
commit".

### The conditional that was never triggered

The owner's stop condition was: if the artefact hash changes, halt and re-check the
build and the browser evidence. It was checked **five** times — after the N5 edit,
after a full `lib/` deletion and rebuild, on the release candidate, from CI's
Ubuntu leg, and from CI's Windows leg. All five: `E1BF4A82B3C808899BA868009CF9DEAD
15F941E6A3614040DB1E73C031456CEB`. The browser evidence from the previous session
therefore still describes the released artefact, and the halt was never needed.

CI also independently confirms the two properties the release rests on:
`BUILDS IDENTICAL: the bundle does not depend on the platform`, and
`failsOnBoth: []`.

### What the release notes say, and what they refuse to hide

The notes carry the three caveats from the adjudication — CI dependence for
symlink containment, the undiagnosed 5,020 ms timeout, and that 12 of the 15
failures sit in modules this release ships — plus both Deferred actions with their
**corrected** reasons. The notes state plainly that the original premise was false
and point at ADR-014 §10 / ADR-015 §10 rather than presenting the deferrals as if
nothing had been learned.

### Not done

- `lib/` is **not** committed. It is gitignored, built by `prepublishOnly`, and
  never committed in this repository's history. AGENTS.md §7 permits committing it
  "only when releasing"; that permission was not used, because `main` is not the
  distribution channel and a stale committed bundle is the exact trap §9 describes.
  The released artefact is reproduced from source at the tag, verified by hash.
- No `npm publish`. The owner authorised a tag and a GitHub Release; publishing to
  a registry is a separate decision and was not requested.

### Next stage, per the owner

Fix the 15 Windows failures first — not more components. Then `@ToAssistant`
runtime verification and the upstream interface request as separate workstreams.

---
### Session 24 — 2026-11-06 (final release gate: GO recommended, not released)

**The three items the owner named are closed.** Report:
`docs/reports/PHASE-5-FINAL-GATE.md`. Adjudication: `docs/testing/FAILURE-ADJUDICATION.md`.
Evidence: `evidence/phase-5-final/`.

**1. N5 fixed, and its bundle impact MEASURED rather than assumed.** The docstring said
`@CopyToClipboard` is refused; it shipped in 4B. Comment-only edit, 5 insertions / 3
deletions, entirely inside the module docstring. `lib/client.js` and `lib/index.js` hashes
are **unchanged** — but that proves nothing alone, since a stale build would look
identical. So a control was run: mutating real code (`MAX_CLIPBOARD_TEXT` 32→33 KiB) moved
the hash to `AAE2F13D…`, and restoring it returned the base hash. The build is live and
only a code change moves the hash. Suite after: 924/15/939, failure set identical.

**2. The browser gate is now PASSED on a real host running THIS build.** The `bsk`
blocker was a stale `~/.bsk/daemon.json` naming a dead pid plus a detached-start refusal.
Cleared the stale state and started the daemon as a managed background job with
`--foreground` — which is what its own error text recommended. No 401 was bypassed and no
browser security setting was lowered.

Identity was proved three ways, because the owner's concern was exactly this:
the isolated `p3web` profile (`DSH_HOME=tmp/dsh-p3`, `:3093`) installs this repo via
`file:`; its installed bundle and the build are both `E1BF4A82…`, 450,559 B (AGENTS.md §9
gate MATCH); and the loaded page carries `data-openui-refused` (fork-only) while carrying
no `@nagi-ovo` (upstream) marker. **The live GUI on `:56091` runs
`@nagi-ovo/dsh-visualize` 0.1.7 — a different package — and was never used as evidence.**

All four gates pass fresh: G0 hash match + 20 cards + no draft-editor crash; G1 31/31;
G2 submitted and echoed; G3 21 paragraphs settled. Product checks on a card drawn *this*
round: 4/4 frames sandboxed; theme tokens genuinely switch (dark `#f9fafb`/`#2c2c2e` ↔
light `#0f1115`/`#fff`); OS clipboard `SENTINEL-BEFORE-COPY` → `release-gate-token`,
equal to the displayed payload; both refusal notices appear on press and auto-expire.

**Two probe errors were mine, and are recorded as such.** The first clipboard attempt left
the sentinel untouched because script `element.click()` is not a trusted gesture — the
product was right to refuse it. The first refusal read was empty because the notice
self-hides after 3200 ms and two CLI round-trips exceed that; reading `RefusedButton`
explained it, and press-and-read in one evaluation passed.

**3. The 15 failures adjudicated, not waved through.** Four criteria stated before being
applied (environmental cause; passes elsewhere by name; guarded behaviour covered by a
passing test; unchanged from baseline). All 15 pass all four → `YES-WITH-NAMED-CAVEATS`.
The strong evidence is the CI run, re-verified with `gh`: `headSha 15814e3`, success, and
the Windows gate printing `baseline 15, found 7, new 0`. The 7 that persist are named.

Three caveats travel with it. **C1:** six symlink-containment tests cannot run on this box
(`EPERM` creating the symlink) — the release depends on CI Windows for that class of
defect. **C2:** one 5,020 ms timeout has no diagnosis; weakest of the fifteen. **C3:** two
of the fifteen are fixture defects, not platform behaviour — `ctx.fs.readText` is a real
API (`dsh-fs/lib/types/index.d.ts:162`) and the mock at `tests/card-images.spec.ts:40-51`
provides `readBytes` instead — so the honest split is **13 platform + 2 fixture**. Also
stated plainly: 12 of the 15 are in modules this release ships, so "out of scope" is not
available as an argument.

**Verdict: GO, with two conditions** — the commit must carry the N5 fix and nothing else in
`src/`, and `lib/client.js` must still hash to `E1BF4A82…456CEB` at tag time, because that
is the bundle measured in the browser and the one the CI comparison is bound to.

**Not done, and deliberately:** no tag, no release, no push. The report produces the
recommendation; the decision is the owner's.

**Reproduce:** `npx tsc -p tsconfig.json`, `npx tsc -p tsconfig.client.json`,
`npx vitest run --reporter=json`, `npx tsdown`, then the browser gates in §9 of the report.

---
### Session 23 — 2026-11-06 (decisions applied: reason corrected, Stage 5 resumed)

**Owner decision:** `@ToAssistant` — do **not** downgrade the safety requirements;
`@OpenUrl` — **C2**, seek an upstream external-open API; **Stage 5 resumes** on its
original scope. Both actions stay Deferred and neither blocks the release.
Governing principle, recorded because it is easy to lose: *接口存在不等于已经具备
安全发布条件* — finding an API does not relax a requirement.

**What the correction actually says.** Three ADRs, plus the README, CHANGELOG,
component catalogue and both earlier reports now state the corrected reason, and
**the original text is preserved and marked in place** rather than rewritten — each
ADR carries an appended amendment section (§10). Neither ADR was promoted to
Accepted. The correction is narrow and worth stating precisely:

- `@OpenUrl`: a mediated open **exists** (`ctx.sidebarRight.openTab('browser',
  {params:{url}})`, documented for plugins, the host's own link gesture), but it is a
  **sidebar tab, not an external browsing context**, and its iframe refusals are
  unobservable — the exact silent failure ADR-014 exists to prevent.
- `@ToAssistant`: submission is **reachable**, and role escalation is **structurally
  impossible** (the host builds `source = {kind:'user', …}` itself). What is missing
  is transcript **attribution** and a **confirmation the card cannot fake**. The owner
  explicitly rejected softening either.

**Stage 5 re-verified at HEAD `63dcd92`** — because the audit was measured at
`8db9598` and had gone stale. Every test and type number reproduces exactly:
924 passed / 15 failed / 0 skipped / 939, counts closing, failure set identical
name-for-name with `onlyInCurrent: []`, all 15 classified, both `tsc` projects clean,
build deterministic (`E1BF4A82…`, 450,559 B). Raw evidence, 28 files:
`evidence/phase-5-rc2/`.

**Two corrections the re-run produced, and one thing it refused to do.**

1. **N4 — a mislabelled build size, copied forward.** `PHASE-5-AUDIT.md §1.1` said
   `lib/client.js` is 251.13 kB. It is **450.56 kB**. 251.13 kB is tsdown's
   `[ESM] 2 files, total` = `index.js` + `index.d.ts`. The same error was in
   `PHASE-4B-REPORT.md:167`. Both corrected. The audit could not catch this itself
   because the adjacent row quotes the *client-bundle* hash — size and hash described
   different files.
2. **§7.2 — a claim in my own brief was wrong.** "No post-baseline commit touched
   product code" is false: `src/client/OpenUICard.tsx` +86 and two test files +142
   landed in `6b26aab`. The claim that holds, and is stronger, is that
   `6b26aab..HEAD` leaves `src/` and `tests/` **byte-identical** by tree hash.
3. **N5 — deliberately not fixed.** `src/client/openui-actions.ts:10-12` still says
   `@CopyToClipboard` is refused; it shipped in 4B. Editing `src/` would change the
   bundle hash that binds the stage-5 browser evidence (§9). Recorded for whoever
   re-runs that evidence.

**The refusal feedback is proved, not assumed.** Re-inserting the two names into
`SUPPORTED_STEPS` turned **6 tests red across 3 files** — including the one reading
the rendered `[data-openui-refused-notice]`. The file was then restored and re-diffed
byte-identical, and the 59 tests pass again. `UNSUPPORTED_STEPS` is still exactly
`['OpenUrl','ToAssistant']`, printed from the module the renderer imports.

**A finding about evidence that outranks the numbers.** The live GUI on
`127.0.0.1:56091` runs `@nagi-ovo/dsh-visualize` **0.1.7**, not this fork: different
package, 118,874 B, and none of this fork's symbols. **Any browser gate run against it
measures upstream's code and must never be filed as evidence about this tree.** The
§9 gate does hold for the isolated `p3web` profile — build and installed copy are both
`E1BF4A82…`, the same hash `C1-acceptance.json` recorded, which is what keeps the
stage-5 browser rows credible.

**Honest grade.** Everything in 4B-2 is **Read** or **Type**; nothing is runtime
"Ran". The browser gates were **NOT VERIFIED**: `probe.mjs --what=smoke` exited **2**
because the `bsk` daemon cannot start (`Job Object does not allow breakaway`,
`os error 5`). Per §10 that is an environment block and was not counted as a product
failure, and the live-GUI 401 was not bypassed. The stage-5 browser rows (4/4 sandbox,
theme tokens, clipboard round-trip, notice before/after press) are **carried forward
hash-matched, not re-measured** — said plainly in the audit rather than folded into the
pass column.

**Boundary.** No product code, no tag, no release. `git diff --quiet -- src` is 0.
Stage 5 is **not** declared releasable: it produces the evidence, and the release
decision is the owner's.

**Reproduce:** `npx tsc -p tsconfig.json`, `npx tsc -p tsconfig.client.json`,
`npx vitest run`, `npx tsdown`, then
`node evidence/lib/failure-set.mjs evidence/phase-5-rc2/vitest.json`.

---
### Session 22 — 2026-11-05 (Stage 4B-2: the two deferrals re-tested)

**Both "host capability unavailable" verdicts were wrong, and the reason matters
more than the verdicts.** ADR-014 and ADR-015 deferred `@OpenUrl` and
`@ToAssistant` on the stated ground that DSH exposes no host-mediated open and
no turn-submit API. Read against the installed host (0.2.1-rc.5) rather than
against the earlier ADRs, both capabilities exist and both are reachable from
this plugin's client bundle. Full report:
`docs/reports/PHASE-4B-2-INVESTIGATION.md`; evidence in `evidence/4b2/`.

**One mechanism explains the whole miss.** `cordis` `get()` returns a
*the caller's* context — `getTraceable(this.ctx, …)` (`cordis/lib/index.js:763-765`)
with the trap at `:128` returning the caller's ctx for the tracker property. So
`ctx.sessions.scope(id)` yields a real session-scope context, and a service called
from it runs addressed to that session. **This repo already relies on that chain**:
`src/client/prompt-bridge.ts` resolves the composer facade through it today and
calls `setDraft`/`focus`/`notify`. It simply never called `submit`.

**`@ToAssistant` — EXTENDABLE, two properties still unmet.** The capability
needs no new host API: `inputActions` (carrying `submit()`) is a *declared
standard prop* on every session-scope slot, and `tool.call.toolview` is one, so
**the card already receives it** — `VisualizeCard.tsx` just never destructures it.
Verified by type with a negative control *and* a mutation: the positive probe
typechecks, an impossible `@ts-expect-error` is satisfied, and a misspelt member
fails with `TS2339 … does not exist on type 'InputActions'` — which is what makes
the first result mean anything rather than an `any`. Role escalation is
**structurally impossible**: the node half builds `source = { kind: "user", … }`
itself (`api-session-controller/lib/index.js:3218-3231`); no wire field carries a role.
That is a stronger guarantee than ADR-015 asked for and should be recorded.

What is genuinely missing is two *concepts*, not two APIs: **attribution**
(`rpcId` is dedupe-only — zero rendering hits, so the turn is indistinguishable
from typing) and a **host-rendered confirmation the card cannot fake** (the
approval panel is host-waterfall driven; `user-approval`'s `request()` throws
outside an open turn). Both need a human decision, not more code.

Also corrected: `InputState.phase` is **useless** as an in-flight guard — a plain
send leaves it `'plain'` for the whole flight (`client.js:5148-5155`, `:5168-5191`).
Use `running`/`pendingSubmissions`, whose echo is appended synchronously.

**`@OpenUrl` — EXTENDABLE, recommend staying refused, for a different reason.**
A documented, host-mediated open exists —
`ctx.sidebarRight.openTab('browser', { params: { url } })`
(`dsh-client-ui-sidebar-browser/README.md:43`) — and the host's *own* link gesture
calls it, with `window.open` only as fallback (`ui-chat/lib/client.js:13284-13287`).
Its parser (`sidebar-browser/lib/client.js:363-407`) is **stricter** than ADR-014
asked: 16 KiB cap before parsing, credentials refused, http(s) only, and the DSH
app's own origin refused. But it opens a **sidebar tab, not a browsing context**,
and an iframe refusal is *invisible* (`sidebar-browser/README.md:107`) — trading a
visible failure (popup blocker) for an unobservable one, which is exactly what
ADR-014 existed to prevent. Shipping it under the current name would repeat
ADR-014 Option B's error in a new costume. Either re-specify it as "show this page
beside the conversation" or request a true upstream `openExternal` plugin API.

**Honest grade: everything above is Read or Type, nothing is Ran-at-runtime.**
No card was driven in a browser this session. The one probe that would close it —
log `typeof inputActions.submit` from a card click — is named in the report and
was deliberately left for the next round.

**Boundary respected.** No product code, test, ADR or tag. `git diff --stat` empty;
the only addition is `evidence/4b2/` plus the report. Stage 5 was not resumed.

**Two method notes worth keeping.** A Lead `grep` returned zero `inputActions`
hits in `node_modules` because **ripgrep honours `.gitignore`** — `Select-String`
found it; the finding survived, the method that contradicted it did not. And the
type probe was only trusted after two controls, per the rule that a guard never
seen to go red is a guess.

---
### Session 21 — 2026-11-05 (Stage 5: cross-platform evidence)

**The audit's biggest claim was an argument, not a measurement, and this session
fixed that.** The previous report said the fifteen Windows failures were
"platform-shaped rather than product-shaped" — read from their error messages.
Three of them could plausibly have been product bugs: a `~` that is never expanded
is a real path-handling question, and a missing `readText` in a fixture is a
contract question. ChatGPT called this out and was right to.

Now measured:

```
WSL Ubuntu 24.04   node 22.23.4   939 passed /  0 failed / 0 skipped / 939
CI ubuntu-latest                  939 passed /  0 failed / 0 skipped / 939
CI windows-latest                 932 passed /  7 failed / 0 skipped / 939
this box           node 24.22.1   924 passed / 15 failed / 0 skipped / 939
```

**`failsOnBoth: []`** — not one test fails on both platforms. Zero skips anywhere,
on either platform, which is load-bearing: nothing was excluded to get green.

**The finding worth keeping.** The CI Windows runner reports 7 of the local 15 —
and the eight that pass there are exactly the ones needing a working symlink or a
POSIX-shaped path, **including six of the eight symlink containment tests that
`PLATFORM-FAILURES.md` had recorded as unprovable on Windows.** GitHub's runner can
create symlinks; a stock box cannot. So the containment check is no longer
"present and readable" on Windows — it executes and passes there.

That is a stronger claim than the audit made, and it came from running the tests
instead of reasoning about them. It also invalidated one of the previous
recommendations: `skipIf(platform === 'win32')` on the symlink tests would now
*remove* real coverage. That recommendation is withdrawn and the reason is recorded,
because a skip added to hide a failure keeps hiding whatever comes after it.

**Build reproducibility, as a side effect.** The POSIX build of `lib/client.js` is
`e1bf4a82…` and of `lib/index.js` `8d4bc669…` — byte-identical to the Windows
build. The bundle does not depend on the machine that produced it, and CI now
asserts that every run.

**Three CI design errors, all mine, each fixed:** the first gate compared Linux
against the Windows baseline so a clean platform failed for being clean; the
Windows leg died before reaching its gate because `vitest` exits non-zero on the
known failures, so the exit code was doing the gating; and the third version failed
when baseline failures *started passing*, which punished a better runner. Only a
NEW failure fails the gate now.

The gate is deliberately **stricter** than an exit code, not looser: a skip fails,
a new failure fails, and on Linux any failure at all fails. The Test step is the one
place a red result continues, guarded by a check that the JSON report exists, and
the gate is a separate named step so it cannot be overlooked.

**Verified:** CI run `42003251408` — all three jobs success; local gates PASSED on
both the Windows and POSIX reports; POSIX run in WSL against a fresh clone with
`--frozen-lockfile`; `tsc` 0 errors on both projects on both platforms.

### Session 20 — 2026-11-05 (Stage 5: release-candidate audit)

**Verdict: releasable. No blocker. Three non-blockers, five deferred.**
Report: `docs/reports/PHASE-5-AUDIT.md`.

Two findings matter more than the rest, and neither came from the test suite.

**A verification tool was lying.** The previous round reported `910 + 15 ≠ 927`.
The missing two were not arithmetic: `tmp/diff.mjs` compared the tree against a
hard-coded `tmp/full-after.json` captured hours earlier, so every later run printed
`IDENTICAL: true` regardless of what had changed. Two genuine failures introduced
by stage 4B sat behind it. Both scripts now take their input as an argument, and
`evidence/lib/failure-set.mjs` additionally asserts that `passed + failed + pending
+ todo` equals the total — the check that would have caught it, because a
disappearing test is a silent removal of a check and otherwise looks like an
improvement.

**A refused action was silently inert.** A Button whose action is `@OpenUrl` or
`@ToAssistant` rendered identically to a working one and did nothing when pressed;
the refusal existed only in a diagnostics array no user can read. A control that
looks live and is not is worse than one that explains itself. It now names the
declined step on press. Reproduced in a real browser before the fix
(`noticeBeforePress: false`, `noticeAfterPress: true`,
`"@OpenUrl is not available in this build"`), and three mutations confirm the
tests guard it.

**Capability drift now has a gate.** `tests/capability-consistency.spec.ts` reads
the same tables the code reads — `COMPONENTS`, `ACTION_STEPS`, `SUPPORTED_STEPS`,
`UNSUPPORTED_STEPS`, `languageReference()` — and fails when the catalogue or the
skill text disagrees. It also asserts every declared action is in exactly one of
the two sets, because a name in neither validates and then refuses as
`action.unknown`, which reads like a bug rather than a decision. Three mutations
turn it red. `tools/capability-matrix.mjs` renders the matrix from the same tables
so the published table cannot be hand-written.

**Documents were four phases stale.** The README said "Stage 4A-3 of 5" and "30 of
48" components, and listed `Popover` as missing; the CHANGELOG ended at stage 1.2
and claimed 8/48. Both now describe the release candidate. `CHANGELOG.md` gained a
*Refused, deliberately* section so a reader meets the two refusals as decisions
rather than as omissions.

**The fifteen failures are documented, not argued away.**
`docs/testing/PLATFORM-FAILURES.md` gives each one a root cause taken from its own
message: 6 × `EPERM` creating symlinks, 4 × a literal `~` in a path, 1 × a
drive-qualified path joined onto another, 1 × `EPERM` renaming over an open file,
1 × a fixture mock missing `ctx.fs.readText`, 1 × a 5 s timeout, 1 × a description
fixture with no provider. `tools/classify-failures.mjs` exits non-zero on any
unclassified failure, so a new one cannot join the baseline by being ignored.

The honest limits of that document are stated inside it. **Six of the fifteen are
the tests that prove a symlink escape is refused**, and they cannot run on Windows,
so that containment is unproven here. And **there is no CI**, so no POSIX run
exists in `evidence/` — "these pass elsewhere" is read from the messages, not
measured.

**Verified:** `tsc` 0 errors on both projects; `vitest run` **924 passed / 15
failed / 939**, counts close, failure set identical to the baseline name by name;
build clean; bundle hash `E1BF4A82…` matching the installed copy before measuring
(§9); real-host acceptance recorded in `evidence/phase-5/C1-acceptance.json` —
48/48 components, 4/4 HTML frames sandboxed, dark and light tokens demonstrably
different, the refused-action notice working, and the copy control showing its
payload in full.

**Not verified, and recorded as such:** the browser reload-and-restore round trip
(three attempts, each losing the CDP session to a settling page; persistence is
recorded and the restore path has unit tests, but the round trip is NOT VERIFIED),
and the contents drawn inside the HTML frames.

### Session 19 — 2026-11-05 (Stage 4B: one action shipped, two deferred)

**Stage 4B closed.** `@CopyToClipboard` is out of `UNSUPPORTED_STEPS` and shipped.
`@OpenUrl` and `@ToAssistant` are Deferred — not rejected, not forgotten, and not
implemented through a side door.

**The stage's most useful output is a distinction, not a feature.** The first draft
of the threat model asked "can the host do this?" and treated the answer as a
boolean. Wrong: there are three states. A capability can be *not available* (no
interface, nothing reachable), *available but unauthorised* (something reachable
could act and the program has no permission), or *available and authorised* (a
host interface mediates and attributes it). Collapsing that is how a missing check
gets mistaken for a missing API.

`@CopyToClipboard` is the middle state, and that is the whole difficulty:
`navigator.clipboard.writeText` is one call away and `Code`'s copy button already
uses it. **A callable browser API is evidence of possibility, never of permission.**
Where the API is present, this stage's conditions are the only thing between the
program and the effect.

**What shipped, and the properties that make it acceptable.** The control shows the
exact text before the press; `copyPayloadOf` reads the evaluated descriptor once and
`CopyButton` uses that one string for both the `<pre>` and the write, so the shown
and copied values cannot diverge by construction. A press is the only trigger —
every `runAction` call site is an `onClick` or `onKeyDown`. Composition inside
`Action([...])` is refused until user activation in a composed run is measured.
32 KiB cap, refused rather than truncated. No `execCommand` fallback: it would turn
a permission refusal into an invisible success.

**Two things were fixed on the way**, both older than this stage:

1. `Code`'s copy button showed "Copied" **unconditionally**, so a denied permission
   told the reader the clipboard held their code when it did not. It now reports all
   three outcomes. This was a shipped defect; writing down what the behaviour should
   be is what exposed it.
2. The new control uses `BUTTON_KINDS.outline`, not `primary`. Primary is 4.23:1 in
   the light scheme, below AA — a recorded and accepted defect of the existing
   Button palette. Changing it is not this stage's to do, but a new control must not
   inherit it. Measured after the switch: 17.45:1 dark, 18.9:1 light.

**Why the two deferrals are honest rather than convenient.** `@OpenUrl` has no
host-mediated open; a card can reach `window.open`, which is the card deciding to
navigate (ADR-004 forbids it) and which a popup blocker swallows silently, so the
program believes it navigated. `@ToAssistant` has no submit interface, and reaching
the composer through the DOM would produce a message the host could not attribute
or refuse. Both stay refused, and a test asserts it.

`ADR-015`'s first draft required proving a message could not have come from
rendered untrusted content. **That was withdrawn**: the evaluator tracks no
provenance, so it would have been a claim the code could not enforce. Replaced by a
position needing none — all card content is untrusted, without exception — plus a
host-rendered confirmation and a user-turn-only delivery path.

**Verified:** `tsc` 0 errors on both projects; `vitest run` **910 passed / 15
failed / 927**, failure set **identical name by name** to the published baseline;
build clean; bundle hash `E2B0ED7B…` matching the installed copy before any
measurement (§9); browser acceptance reading the **operating system's clipboard**
after one real CDP click — `SENTINEL-FINAL` → `sk-live-SHOULD-NOT-LEAK`, equal to
the text on the card, with the status line reading `Copied`.

jsdom cannot make that measurement: a mocked `navigator.clipboard` proves only that
a mock was called. Seven mutations proved the guards can fail (copy-on-mount turned
6 tests red; truncating the shown payload, 3; allowing composition, 2; the rest 1
each).

**Harness lessons, recorded because each cost time:** `clipboard.readText()` cannot
be awaited without a user activation — the promise never settles and the CDP call
hits its 20 s bound, wedging the session; reading the OS clipboard is simpler and
stronger. `sync → observe → act` fails because `observe` consumes the context the
action needs; the order is **observe → sync → act**. A session fixes its control
policy at creation, so `--policy strict` cannot be added later.

### Session 18 — 2026-11-05 (Stage 4A-5 closed: 48 / 48)

**Stage 4A-5 is closed.** The last fourteen components are implemented,
`tests/openui-inventory.spec.tsx` reports **48 / 48**, and the browser acceptance
run passed **45 / 45** on an isolated profile with the §9 bundle hash checked
before any measurement.

Two decisions were written before the code, both by request:

- **ADR-011** — SVG arguments are validated by their own grammar and
  re-serialised; `transform`, `d` and `points` are tokenised, paint is a closed
  list, and `url(` is refused. The ADR deliberately does **not** claim that an
  SVG string could execute JavaScript here, because in this backend it could not:
  the renderer builds props from an explicit argument table and nothing parses
  markup. Over-claiming a security conclusion is as harmful as missing one.
- **ADR-012** — `Popover` is inline and non-modal: absolute positioning inside
  the card, no portal, no focus trap, placement clamped to the card's measured
  rectangle. `position: absolute` is not containment by itself, which is why the
  clamp is computed and the result is measured rather than asserted.

**Two product defects, both found only by the browser run.**

1. **The validator rejected the documented `Action([...])` form.** `ACTION_STEPS`
   declares `Action`, the catalogue teaches `Action([...])`, and
   `openui-actions.ts` implements it — but `checkNames` only consulted the action
   table for names starting with `@`, so the sigil-less form became
   `VZO002 unknown component "Action"`. The prompt was teaching a form the
   validator refused: a model that obeyed was rejected and one that silently
   "corrected" the program succeeded. Fixed in `src/backends/openui/renderer.ts`;
   the existing test that asserted rejection was **reversed** to assert
   acceptance, with the change of position recorded in the test itself.
2. **`Celebration` never fired for a bare-variable condition.** `Celebration($done)`
   — the form the skill text shows — passes a binding marker, not a boolean, and
   `boolOf` on that object is `Boolean({...})`, i.e. constant true. The component
   therefore never saw a false→true transition and never drew a burst, while
   `$done` demonstrably became true in the persisted state. Every existing test
   used `Celebration($n == 1)`, whose argument is already a boolean, so none of
   them touched this path. Fixed with `fieldOf(props[0]).current`.

Both fixes are mutation-verified: restoring the old form turns exactly the new
regression test red, and nothing else.

**Five probe defects were found and fixed, and they are recorded because telling
them apart from product defects is the point.** A ten-line program (the language
allows one statement per line); a double `JSON.parse` of an already-parsed
`evaluate` result; reading the DOM in the same page script that clicked it, before
React had rendered; counting `[data-openui-popover]` as if triggers were panels;
and pressing Finish on a card whose persisted `$done` was already true, where no
burst is the correct answer. Each of those once looked like a failing component.

The step-per-invocation probes (`probe-p4-step.mjs`,
`probe-celebration-step.mjs`) exist for exactly this reason: a single chained
script cannot distinguish "the product is wrong" from "the probe read too early".

**Verified:** `tsc` 0 errors on both projects; `vitest run` 889 passed / 15
failed / 904, failure set **identical name by name** to
`evidence/publish/test-before-publish.txt`; build `lib/client.js` 438.21 kB,
`lib/index.js` 240.42 kB; bundle hash `A0E744D1…` matching the installed copy;
browser acceptance **45 / 45**; inventory **48 / 48**.

Also recorded: the bsk harness recycles an idle session after five minutes and
closes the Agent Window with it, and a freshly created agent tab is `about:blank`
where the extension's content script is not injected, so `cooperate sync` fails
with "Receiving end does not exist" until the tab navigates. Both cost real time
this session and are now written down.

### Session 17 — 2026-11-04 (unpublished history cleaned of leaked credentials)

**A mistake of mine, corrected. Session 15 claimed to have fixed a leak and had
only cleaned the working tree.** I wrote "fixed with those existing tools" and
made a follow-up commit (`02ddc65`) — which removes the value from the *files* but
leaves it in the *commit objects*. The owner caught it. "The final file is
redacted" is not "the history is redacted", and I had said the stronger thing.

## What was actually true

| Surface | Session token | Windows username |
| --- | --- | --- |
| Unpublished commits (`origin/main..main`) | **in `b73bd6a` only** | **in `b73bd6a` only** |
| Published history (`origin/main`, 18 commits) | none | **in `b2e0064`, `f65cf41`** |
| Working tree | none | none tracked; 11 files under gitignored `tmp/` |
| Object database | 2 blobs | 1 blob |
| The handoff ZIP and the scratch extraction | none | — |

Two facts made this fixable without rewriting published history. The leak was
confined to **one commit**, and that commit had **not been pushed** — `origin/main`
was still `74ca8f7`. The username in published history is a separate, older
matter: `74ca8f7` ("docs: name the leaked value without reproducing it") already
reworded exactly that sentence, and it is published. Per the owner's instruction,
published history was **not** rewritten.

## The rewrite, and why it is safe to call lossless

Only the seven unpublished commits were rebuilt, on top of the published
`74ca8f7`:

1. the four already-clean commits (`3fc839a`, `b87bf19`, `f1fb248`, `489acac`)
   replayed with author, committer and both timestamps preserved;
2. the leaked commit rebuilt **from the redacted tree** rather than replayed, so
   the five sensitive files were never staged at all;
3. `300e805` (4A-4) cherry-picked on top — verified beforehand that it does not
   touch any of the five files.

Result: **seven commits became six** — the separate "fix" commit became
unnecessary once the original commit no longer contained the defect, so it was
folded in rather than kept as a tombstone for a value that no longer exists in
history.

**The tree hash proves nothing was lost:** `4d5089777e77dc543022509445a329e28f0abcbd`
before and after. Content is byte-identical; only the commit objects moved.

Then the old objects were made unreachable and destroyed: work branches deleted,
`git reflog expire --expire=now --all`, `git gc --prune=now`. The two known
leaked blob ids now return "GONE" from `git cat-file`, and an exhaustive scan of
all 731 blobs in the object database finds the token **nowhere**.

A full recovery bundle was written to a scratch directory **outside the repository** (the checkout's parent, named `.pre-cleanup-backup`)
**before** the rewrite, outside the repository, so a botched history edit would
have been recoverable.

**That backup then became a copy of the leak, and had to be destroyed.** A
`git bundle --all` written before the rewrite carries every commit that existed
then, including `b73bd6a` with the token in it. Left in place it would have been
the one file on disk still holding the credential — outside the repository, so no
repo scan would ever have found it. The pre-cleanup bundle was deleted and
replaced with `post-cleanup.bundle` (the rewritten history, verified free of the
token by cloning it and walking every commit). The scratch extraction of the
handoff ZIP was removed for the same reason: not because it was dirty, but
because a second copy of history is a second place to keep a secret.

## What remains, and what was deliberately not done

- **The published username reference stays.** It is in two published commits,
  already reworded by `74ca8f7`, and rewriting an already-public history is the
  thing the owner told me not to do. It is a Windows account name, not a
  credential, and it is now unreachable from any current file.
- **The leaked session token is inert.** It was minted by this session's own DSH
  server on `:3093`, that process was stopped at close-out, and port 3093 now
  refuses connections. A DSH token is scoped to the process that issued it. I
  confirmed the port is dead rather than assuming it. **No rotation is needed**,
  but the token should still never be reused in a document — which is why the
  history rewrite happened rather than relying on inertness.
- **`tmp/` still contains the username** in 11 machine-local files (server logs,
  session caches). They are gitignored, were never committed, and never will be;
  they are the profile's own state rather than repository content.

## The rule this earns

`AGENTS.md` §5 says evidence, not claims — and I broke it in the *other*
direction: I had the evidence (a redacted working tree) and reported the claim
(a redacted history) it did not support. The check that would have caught it is
one command: `git grep <secret> $(git rev-list origin/main..main)` — search the
**commits**, not the files. `session-log.md` §traps now carries it.

**State after cleanup:** `main` = `9fd22d4`, tree `4d50897…` (identical),
`origin/main` still `74ca8f7` and unpushed, working tree clean, 821/15/836,
differential 31/31, inventory 34/48, all evidence verdicts unchanged.
### Session 16 — 2026-11-04 (4A-3 merged, 4A-4 built and accepted)

**The 4A-3 acceptance branch was merged, fast-forward only.** `main` went
`74ca8f7` → `02ddc65` with five commits preserved, none squashed. Before merging
I ran the final diff audit and it found two leaks the repository already had rules
against: a live DSH session token in the V1/V2 evidence JSON, and the local
username in the Windows transcript. `evidence/lib/probe.mjs` has redacted
`token=…` since long before this batch, and `evidence/lib/redact.mjs` exists
precisely for transcripts like that one. Both were fixed with those existing
tools rather than new ones, the probes now record the redacted form so the leak
cannot return on a re-run, and the fix was its own commit (`02ddc65`) so the
accepted evidence commit stays readable. The username appears in **zero** tracked
files on `main` — a previous session purged it — so this would have reintroduced
it.

**O1 was closed first, because the owner asked for it and it is cheap.**
`tests/openui-validate-gate.spec.ts` runs fixtures through
`openuiBackend().validate()`, the same entry the tool path uses, and asserts both
directions: the documented bare `@Set` form is accepted, and `Action([...])` is
rejected with `VZO002` exactly as the live host rejects it. Proven able to fail
by stubbing the error list to empty — two tests went red, then green again.

**4A-4 decided its two security questions before writing a renderer.** This is
the part of the batch that mattered, and both decisions came from an existing
precedent rather than an improvised rule:

- **ADR-009 (`Image`).** `src/images.ts` was the obvious thing to reuse and
  cannot be: it resolves images node-side at execute time for a **sandboxed
  iframe**, while the OpenUI card mounts in the **host document** and its
  renderer is a pure function with no execute step. So the policy is ADR-008's
  shape — positive closed allowlist, `new URL` rather than a regex, refusal
  rendered as visible text. The ADR states plainly what it does *not* protect
  against: a remote `https:` host still receives a request from the reader's
  machine, and that is inherent to an `<img>`.
- **ADR-010 (`Chart`).** Not a Chart.js clone, because an options object would
  put arbitrary JavaScript configuration inside a language whose security
  argument is that it is closed. Rows in, countable SVG out; invalid data draws
  a stated refusal; a non-finite value is a **gap counted in a notice**, never a
  coerced zero. Animation and tooltips are recorded as out of scope so a later
  batch adds them as a decision.

**The browser run was largely uneventful, which is the point of the harness.**
`§9` caught a stale bundle for the **second consecutive batch** — the profile
held the 4A-3 build while the tree had moved to `62AD5817…` — and it was fixed
before a single measurement. C1 then counted structure in the host DOM: Table
1/2/3/6, two charts with 3 bar marks and 2 line paths plus a legend, three icons,
and **exactly one `<img>`**, with the `javascript:` source producing a refusal
notice and zero image elements. V3 measured 25 text samples per scheme across
chart axis, legend and table cells — the new 11px class that D22 was about — at
5.8:1 light and 12.11:1 dark.

**Four mutations, all restored.** Image accepting every scheme (2 red), a chart
coercing gaps to zero (2 red), Table not padding a short row (1 red), and the
validate gate stubbed (2 red). A guard that has not been seen to fail is a guess.

**Three self-inflicted probe errors, none in the product** — the same lesson as
last session, recorded because it keeps recurring: a `\.join` with a literal
newline, an escaped quote inside a single-quoted page expression, and a
`getComputedStyle().color` assertion that assumed `rgb()` when the value was
perfectly resolved in another notation. Each looked like a defect until the DOM
or the file was read.

**Numbers.** Typecheck clean; **821 / 15 / 836** on Windows with the failing
**set** identical name by name to the baseline (**zero added, zero removed**);
build PASS; differential **31/31** byte-identical; inventory **34 / 48** with
Media and data complete. The new spec is 21/21, the validate gate 6/6.

**4A-4 is ACCEPTED.** 14 components remain, all in 4A-5.
### Session 15 — 2026-11-04 (4A-3 browser acceptance)

**The handoff ZIP was v3, not v1 — checked before touching anything.** The
archive `dsh-plugin-visualize-4a3-handoff-v3.zip` (7 487 610 bytes) carried a
full tree *and* a `4a3-close/` folder with four patches and an incremental
bundle. Its entries were listed and extracted to
a scratch directory outside the repository — so nothing could overwrite the
working tree.

**The four commits were genuinely absent, and the bundle proved it.** Before the
restore `git cat-file -t` returned absent for all four hashes, `main` was at
`74ca8f7` (18 commits), and the bundle's declared prerequisite was exactly
`74ca8f768b05c24c2f375f8e3c249c8d8c346373`. `git bundle verify` reported
"okay". After fetching, the tree hash was **`ad54c26…`**, matching the published
value, and the count went 18 → 22. Work happened on a new branch
`stage-4a-3/browser-acceptance` cut from `stage-4a-3/cloud-close`; `main` was
not moved, no history was rewritten, nothing was force-pushed.

**§9 caught a stale bundle before a single measurement was taken.** The profile
held a 354 465-byte `client.js` against a 375 564-byte build — the N-1 bundle,
still hard-linked after pnpm reported "already up to date" for the `file:`
dependency. Removing the profile's plugin directory and reinstalling brought both
halves to `4D071A86…`. Measuring first would have reported a correct build as a
broken one, which is the exact trap §9 exists for.

**V1 and V2 — the two risks the cloud could not close — both PASS.** A synthetic
`CompositionEvent` proves nothing because it never puts the browser into
composition mode, so V1 was driven through `Input.imeSetComposition` over CDP and
*verified* real by requiring `isComposing === true` on the events the page
received: 7 composition events and 5 such input events. The pre-edit survived
intact (`startn → startni → startnih → startnihao`), the caret advanced
5→6→7→8→10 without a jump, focus never left, the node was never replaced, and the
commit `你好` reached `$state`. V2 started a real countdown and typed six
characters across 8 ticks (`01:00` → `00:53`): all six landed in order, focus and
node identity held, caret 1→6.

**V3 measured rather than eyeballed.** Both schemes were entered through the
host's own **Settings → 通用设置 → 外观** control, never by setting
`data-ds-dark-theme`. 21 bridged variables per card, every one declared on the
card root and every one naming a host token that resolves; minimum text contrast
**5.8:1 light / 12.11:1 dark**. No horizontal overflow, no zero-height control.

**V5 and the eleven-component card.** A typed value survived a real page reload
*and* reopening the conversation from history, with the program default being
`start` — persisted state is the only explanation. Separately, one card drew
**all eleven** components, counted by structure in the host DOM rather than by
"the text is somewhere in the markup" (`AGENTS.md` §6).

**Windows numbers, stated honestly.** 794 passed / 15 failed / 809. The 15 are
the documented pre-existing baseline and were compared **name by name** against
`evidence/publish/test-before-publish.txt`: zero added, zero removed. The batch's
own spec is 43/43. The Linux 809/809 is unchanged and is not claimed to have been
reproduced on Windows — 14 of the 15 are Windows-only environment faults (symlink
privilege, path joining), and they are not product regressions.

**One observation, recorded not fixed (O1).** The unit spec calls
`renderProgram` directly and so skips the backend's name check: it accepts
`Action([@Set($v, 1)])` where the live path correctly returns
`VZO002 unknown component "Action"` (verified against the real validator). The
documented form is a bare `@Set($v, value)` step, so a model following the skill
text never writes the rejected shape. A test-fidelity gap, not a live defect, and
closing it is a test-only edit for the 4A-4 batch rather than something to smuggle
into an acceptance run.

**Five dead ends, all in the probe and none in the product** — recorded because
they are all the same mistake: reporting a product failure from a broken
measurement. A synthetic composition event cannot enter composition mode; a
`.join` written with a literal newline is a syntax error; `cdp.mjs`'s
`evaluate` already parses JSON so parsing twice throws; a synthetic `Enter` does
not submit on this host build (the send control was used); and the timer renders
`mm:ss` in `[role=timer]`, not bare digits. Each looked like a defect until the
DOM or the source was read. §10 applied to my own runs.

**4A-3 is ACCEPTED.** `STAGE.md`, `docs/reports/PHASE-4A-3-REPORT.md` and
`evidence/phase-4a-3/MANIFEST.json` were updated from the measurements, not from
the plan. 30 of 48 components render; 18 remain in 4A-4 and 4A-5.

### Session 14 — 2026-11-04

**Rebuilt the baseline on Linux, then closed what that exposed.** The session
started from the checkpoint `74ca8f7` on a machine with no DSH host, so the
first job was to find out which of the "15 known failures" were the product and
which were the Windows test rig. Answer: **14 of 15 were the rig** — seven
`EPERM` on symlink/rename, five from `D:/work/...\~\AppData\...` path joining,
one a `ctx.fs.readText` stub branch, one a cascade timeout, one a description
assertion. The fifteenth, `card-images.spec.ts`, was a real fault (D24) that had
never executed on either platform.

**Three defects, none in product code.** D23: `tsdown` needs `unrun` as an
optional peer that pnpm never installed, so `install && build` failed on any
clean machine while working on the one where it had been added by hand — declared
in `chore(build)` instead. D24: the meta-size assertion measured the host's temp
path and had never run; replaced with a ratio against the figure, validated by
re-introducing the leak (205 772 vs 4 096). D25: the first `Timer` cleanup test
passed for the wrong reason — a leaked interval writes into a store a reload has
already replaced — so cleanup is now asserted by counting pending timers.

**Six Timer cases added**, because `Timer` is the only control in this batch
that writes without a gesture, and the old `Timer: Start decrements…` asserted no
decrement at all. Two limits recorded rather than papered over: a value-based
cleanup test cannot see a leak (D25), and `Math.max(0, remaining - 1)` inside the
tick is unreachable from a mounted timer, so deleting it leaves the file green.

**What was deliberately not done.** No browser run — there is no host here, and
`AGENTS.md` §5 does not allow a unit pass to stand in for one. The two risks that
need a live document (IME composition, a ticking Timer beside a focused input)
are in `MANIFEST.json` → `notVerified` with steps, not in the pass set. The
`source` redundancy in the persisted meta is recorded in §6 rather than removed:
234 bytes a card is not worth a persisted-shape change without an ADR.

### Session 13 — 2026-11-03/04

**Committed the backlog, then closed 4A-2.** The session opened on a dirty tree:
three accepted phases sat uncommitted on top of `9b46cec`. They were verified
against a clean export by an independent audit — 683 / 15 / 698, `tsc` clean,
differential 31/31, `src/backends/` untouched — and committed as `5d2a3e9` before
any feature work. One commit rather than three, because stage 3 and 4A-1 both
rewrite `OpenUICard.tsx` and a split would leave intermediate commits that fail
`tsc`.

Two documentation defects the audit found were fixed rather than carried:
`PHASE-4A-1-REPORT.md` quoted 675 / 15 (a mid-phase run) where the final figure
is 683 / 15, and `session-log.md` gave a line count for `openui-state.ts` that
did not match the file.

**The batch itself: seven text components, and one security decision.** `Link` is
the first component whose output a reader can activate, and the card is mounted
in the host origin, so a `javascript:` href would execute there. ADR-008 was
written *before* the renderer: a positive allowlist of absolute `http:`/`https:`
URLs, **parsed with `new URL` rather than pattern-matched**, everything else
degrading to visible plain text. Upstream's regex admits protocol-relative
`//host/x`, `mailto:`, `tel:`, `/path` and `#anchor`; the fork refuses all five,
so its allowlist is a strict subset — stricter, and recorded rather than quiet.

**Three defects, none found by a unit test.**

D20 is the one worth remembering. A screenshot seemed to show a bullet *and* a
check before one nested item. Rather than trust the picture, the DOM was read: the
card had **five** `role="listitem"` elements for a four-item program. The walker
drew a nested `ListItem` into a complete row, then `List` wrapped it in a second
one. All 62 assertions passed while the live card was wrong, because they asked
whether the expected text appeared rather than how many rows were drawn. Fixed by
handing the raw descriptor to the renderer; the spec now asserts row counts.

D21 was caught before it shipped, which is the point: `--font-mono` is declared
in `src/frame-css.ts` and does **not** exist in the host document. Bridging to it
would have been D17/D18 a fourth time. Measuring the candidates first took one
probe and produced a real token (`--dsw-font-markdown-code-font-family`).

D22: three colours failed AA in the light scheme — `Link` at 4.23:1 because
`--primary` is a surface fill, and the 11px supporting text at 3.71:1 because it
inherited the tertiary tier. Both now clear AA in both schemes. `Caption`'s tier
was deliberately left alone: it is a browser-verified 4A-1 component and a later
batch does not get to restyle it silently.

**A harness gap, fixed rather than worked around.** `evaluate()` did not retry
the transient `observation_changed` that `step()` already retried, so one repaint
could fail an entire run. That is the documented policy implemented in only one
of two places. `parity.mjs` still exits 0.

**Cost, recorded as infra-1 asked:** 14 small named scripts against 4A-1's 41; 2
subprocess calls per prompt against ~1 760; 6 failed retries, each with a stated
cause. The harness did not make the verification smaller — three defects still
had to be found by measuring — it made the failures cheaper to attribute.


**infra-1: the browser harness, done as its own task before 4A-2.** The owner's
framing was the right one — the problem was never "too many tests", it was that a
dead host got debugged by trial and error instead of being diagnosed.

The concreteness matters. 4A-1 wrote 41 scripts; 6 produced accepted evidence. The
other 35 were attempts to make *something* render while the host was refusing to
load its own session log. Every one was written, run and read — that is where the
budget went, not on verification.

**Four gates, ordered cheapest-first.** G0 environment, G1 input, G2 submit, G3
render. The ordering is not cosmetic: **evaluating against an `about:blank` tab
does not fail, it hangs.** That is exactly what happened on the first run of the
new probe — a 20-second check became a three-minute backgrounded job. Two fixes
came out of it, and both are the kind of thing only an honest first run finds:

1. every `bsk` subprocess is now time-bounded (`BSK_CALL_TIMEOUT_MS`, default
   20 s) — a hanging call is a harness defect, not a fact about the product;
2. G0 answers "is a page loaded?" with `tab list`, which needs no cooperation
   context, *before* dispatching anything at the page.

After that, the same case reports in **0.3 s** with the exact reason and exit 2.

**Exit 2 is the real deliverable.** "The component is broken" and "the host
cannot load its session" must never land in the same column of a phase report, so
`BLOCKED` is a distinct exit code and product measurements refuse to run without
a fresh smoke stamp (45 min TTL, same session). Verified all three ways: no stamp
→ 2, wrong session → 2, unknown mode → 3.

**The character-typing question, answered in code.** The owner asked why the
script typed one character at a time. The honest answer is that it should not
have: it was written to route around the CLI/extension protocol skew *before* the
skew was fixed, cost ~1 760 subprocess calls and seven minutes for 876
characters, and was unnecessary the moment `fill` worked. `parity.mjs` now asserts
the loop does not come back, and `AGENTS.md` §10 says why.

**Parity was checked, not assumed** — the owner's condition for consolidating.
`evidence/lib/parity.mjs` reads each of the four historical copies, extracts
exported names and issued `bsk` subcommands, and fails on anything unexplained. It
immediately earned its keep: it caught that phase-1's `step` was a public export I
had made private, so `step` is exported again. The single remaining absence is
`type`, recorded in `DROPPED` with its reason.

**Old copies are history, not a library.** They are unedited — rewriting them
would falsify the evidence they belong to — and each folder gained a
`HISTORICAL.md` pointing at the canonical helper.

**Verified before writing any of this down:** parity exit 0; smoke exit 0 in
11.6 s; `card` and `tokens` exit 0 reusing the existing 4A-1 card (0 unresolved
variables, 0 dangling host tokens); `theme --want=dark` matches the 4A-1 record
and restores light; `npx vitest run` = **683 / 15** with a byte-identical failure
set. **No product file was modified** — the newest `src/` and `tests/` timestamps
are still 01:55–02:01, hours before the 23:2x refactor.

**Deliberately not claimed:** the "1/5 cost" estimate. The measured facts are
recorded (0.3 s to detect, 11.6 s to pass, 2 subprocess calls per prompt) and
4A-2 must record the same five metrics so the comparison is data rather than an
assertion.

**4A-1's verdicts are unchanged.** 8 of 9 gate items pass; **A9 stays NOT
VERIFIED**. A tooling refactor does not get to move a finding.

### Session 11 — 2026-11-03

4A-1 closed as **PASS**, and the three defects it found are worth more than the
four renderers.

**What the browser caught that no test could.** `--viz-series-4` was bridged to
`--dsw-static-purple-500`, and `--font-sans` to `--dsh-font-family-text-default`.
**Neither token exists in the DSH host.** Both had fallbacks, so the card painted
correctly and looked entirely right — while two declarations pointed at nothing.
That is D6/D7 again, five files and two stages later. The host publishes 509
custom properties; neither of those is among them.

The fix for series 4 is the interesting one: the host publishes **no purple at
all**. Its static scale is deepseek, blue, amber, green and red. So the honest
resolution was not "find the right name" but "this slot has no host token", and
it is now declared directly as a `light-dark()` pair with a comment saying why,
rather than naming something plausible. I first wrote `--dsw-static-violet-500`
into the table as the fix — which is the same mistake again — caught it by
checking the scan before moving on.

**The inventory probe was itself a copy.** `evidence/phase-3/component-inventory.mjs`
mirrored the renderer's table as a written-out literal, so after the four
renderers landed it still printed "8 / 48". The batch's own premise was that
batches must be derived from the real tables; the tool built to enforce that was
remembering. The renderer now exports `RENDERED_COMPONENTS`, and
`tests/openui-inventory.spec.tsx` asserts against it: **12 / 48**, measured.

**Grid responsiveness was measured, then measured again properly.** The first
attempt resized the *window*, which on this host does not change the card's
width — every sample read 527px, and the "columns dropped" result it produced was
really a different, narrower card. That run is kept as a script and its result is
**not used**. Constraining the card itself gave the real answer: the
`minChildWidth: 180` grid runs 3 → 2 → 1 columns at 680 / 440 / 320px, while the
explicit 3-column grid holds 3 at every width.

**A9 is recorded as NOT VERIFIED, not as a pass.** The profile's older session
cannot be loaded by this host at all — its log carries `job/registered` from a
newer harness and `dsh 0.2.0-rc.2` refuses to interpret it. Single-session
refresh replay passed and is what A8 claims.

**Two environment problems, both recorded rather than blamed on the code.** The
first session's conversation pane was dead (`DraftEditorRuntime.setDraft` throwing
`text.replace is not a function`, then the log becoming unreadable); prompts
returned HTTP 200 and painted nothing. The same flow worked in a fresh session on
the same build, which is how it was distinguished from a 4A-1 regression. And
browser-skill had a CLI/extension protocol skew (0.4.0 vs 0.4.1) that crashed
every `fill`; fixed before any number was written down.

**ADR-007**, requested by the owner: stage 3's third exit criterion said "at
least the Inputs group renders" and was met at 2 of 13. The PASS verdict stands,
but the criterion is now formally **narrowed** to what was verified — one Inputs
component renders *and binds state* — with the eleven others assigned to 4A-3.
The ADR also records the pattern worth not repeating: a group-level criterion
accepted on a component-level measurement reads two ways.

**A test that asserted a falsehood.** `openui-card.spec.tsx` required
`--font-sans:var(--dsh-font-family-text-default`, pinning the broken token as if
it were correct. It passed for two stages because a test can encode a mistake as
well as catch one. Corrected, with the reason in the comment.

**Verified before the numbers were written:** `npx vitest run` = 683 / 15 with a
failure set byte-identical to the baseline; `tsc` host + client exit 0;
differential 31/31, 0 differences; bundle hash matching on both halves after the
final rebuild.

### Session 10 — 2026-11-03

Stage 3 closed as **PASS**; stage 4 split into 4A (components) and 4B (external
actions) and documented, as instructed. No product code changed this session —
it is the documentation closeout the owner asked for, plus two new measurements.
Every file touched is under `docs/` or `evidence/`; the newest `src/` and
`tests/` timestamps belong to the previous session's P3-07 work.

**The measurement was worth taking.** "8 of 48" has been quoted for three
sessions without anyone listing the eight. A probe against the real signature
table (`evidence/phase-3/component-inventory.mjs`) produced the exact split and
the per-group counts, which sum to 48. It also asserts that no name in the
renderer's table is absent from `signatures.ts` — that check is the difference
between a count and a contract.

Two things the inventory changed in the plan:

1. **The batches are now derived, not remembered.** `Grid` sits in Layout and not
   in a later "charts" batch; `Carousel` and `Popover` move to 4A-5 with the
   drawing work, because both overlay or scroll rather than lay out.
2. **The Inputs group is 13, not "the Inputs group renders".** Stage 3's third
   exit criterion said "at least the Inputs group renders"; 2 of 13 do. That is
   recorded as **PARTIAL** in `PHASE-3-REPORT.md` rather than reinterpreted as
   met — the loop is closed, the catalogue is not.

**Also fixed this session:** the stage-3 section of `STAGE.md` still carried its
in-progress wording and a stale "40 components pending" line after the phase was
accepted. Replaced with the close record and the stage-4A/4B plans.

**A false claim in the documentation, found while writing the matrix.**
`COMPONENT_CATALOG.md` said an unrendered component "gets `unknown component`
with a line number — never a silently empty card". That is wrong, and it was
wrong in the direction that matters: the validator checks names against
`signatures.ts`, which declares **all 48**, so `Grid`, `Table` and `Chart` pass
validation with **zero errors** and the card draws an empty container. Only a
name the language does not declare at all (e.g. `Map`) is rejected.
Measured: `evidence/phase-3/unrendered-component-check.txt`.

The catalog now states the real behaviour and explains why the fix is to finish
the renderers rather than to reject declared names — rejecting them would make
the language disagree with its own signature table, which is the drift ADR-002
exists to prevent. This is a stage-4A usability issue, not a stage-3 regression:
`Grid` was never drawn, so nothing got worse. It is now visible instead of
contradicted by the docs.

**Verified before writing the numbers down:** `npx vitest run` = 637 / 15,
failure set byte-identical; `tsc` host + client exit 0; differential 31/31,
0 differences. The baseline in this log is the one that was run, not the one from
the previous session's notes.

### Session 9 — 2026-11-03

P3-07: Button actions. `@Set`, `@Reset` and `Action([...])` now dispatch through
the same state channel a Slider uses; `@OpenUrl`, `@CopyToClipboard` and
`@ToAssistant` are refused by name rather than left inert by accident.

**The upstream divergence you flagged is confirmed from source and reproduced,
not fixed.** `store.reset()` takes no argument (`20-store.js:112-118`) and
`runAction` calls it bare (`30-render.js:618-620`), so `@Reset($a, $b)` carries
bindings that are never read. The dispatcher resets every declared variable and
returns an `action.reset-ignores-args` note, so the gap is visible in a
diagnostic instead of being silently redefined.

**Two defects found while building, both real:**

1. **Action descriptors were being resolved as components.** `drawValue` walked
   an `@Set` descriptor, found no entry in the component table, and returned
   `null` — so every Button received no action at all, and every click was
   inert. Found by probing what the card actually rendered (`Pincount 3`, no
   change after a click) rather than by reading the code. Fixed by handing
   action descriptors through untouched.
2. **My first test fixture was not a legal program.** A multi-line
   `Col([...])` violates "one statement per physical line", which
   `OPENUI_LANGUAGE.md` states and the parser enforces (VZO125). The fixture was
   wrong, not the code; rewritten on one line each.

**Timing contract, pinned.** Values inside an action are frozen at render time,
so `Action([@Set($n, $n + 1), @Set($n, $n + 1)])` yields `n + 1`, not `n + 2`:
the later step wins but neither re-reads the other's write. That matches
upstream, and a test now holds it there.

**Browser verification** (`MANIFEST-P307.json`): set6 → `count 6`; reset →
`count 3`; combo → `count 2 step 5`; reload → both surfaces read `count 6 step 5`;
four clicks → **0 console entries**. T7 (session switching) and T8 (three card
generations replaying) are now PASS, closing both cases left NOT VERIFIED after
P3-06.

**The AGENTS.md §9 rule earned its place immediately.** The first hash check
found the profile still on the P3-06 bundle (`14D50389…` vs build `B2961F1C…`).
Synced, re-checked, and only then measured — the exact trap that cost most of
P3-06.

Also added, as agreed: three regression tests pinning the HTML cross-view
last-writer-wins behaviour, so the recorded risk is now a thing the suite would
notice changing.

**Numbers.** 637 passed / 15 failed / 652 (+27); failure set byte-identical;
both `tsc` exit 0; differential 31/31, 0 differences.

### Session 8 — 2026-11-03

P3-06: the turn tail now draws both backends through one descriptor reader.
State persistence had made a card *durable*; it did not make it *visible*, and
those are two acceptance conditions. The owner separated them, S04 was accepted
as PASS, and this phase closed the display half.

**The fix is four lines of intent.** `TurnCards` read cards with
`visualizeMetaFrom`, which rejects `kind: 'intelligent_ui'` and returns
undefined — so every OpenUI card was dropped and only the toolview copy inside
the fold remained. It now reads with `visualizationFrom` (the dispatcher the
toolview already used) and draws `Frame` or `OpenUICard` by discriminant. Both
surfaces derive their state key through `cardStateKey` / `stateKeyFor`, so the
same card mounted from either one is the same card with the same state.

No ADR: the unified descriptor was already the architecture. Updated
`SYSTEM_ARCHITECTURE.md` (a new "One card, two surfaces" section with the data
path), `STAGE.md` and this log instead.

**The measurement that mattered, and a mistake worth recording.** The first
browser round showed no OpenUI tail at all — and the HTML control card *did*
produce a tail. That contrast looked like a code defect in my own change. It was
not: `dsh plugin add file:...` copies `lib/` at install time, and the profile was
still serving the pre-P3-06 bundle. Found by comparing the installed
`lib/client.js` hash with the worktree build (4 matches for the new symbols vs 7).
After copying the fresh build in and re-running, every card had both surfaces.

The lesson is the one this repo keeps relearning: a "fails in browser, passes in
tests" reading must be checked against what the browser actually loaded before it
is reported as a code fault. It is recorded in
`evidence/browser-phase-3/MANIFEST-P306.json` under `defectFoundDuringVerification`.

**Verified with no CSS overrides.** The previous phase had to force
`content-visibility` on host containers to photograph a laid-out card. This phase
does not: the cards are genuinely outside the fold. T1–T6 pass — visible while
folded, 6 → 8 persisted through a reload, no duplication on expand, the HTML
control unchanged, and the acceptance step asserts no capture marker is left in
the DOM. T7 (session switching) and T8 (a genuine pre-fork card) are unit-tested
only, and are marked NOT VERIFIED rather than implied.

**Numbers.** 610 passed / 15 failed / 625 (+8, failure set byte-identical to the
stage-2 baseline); both `tsc` projects exit 0; the language differential re-ran
at 31/31 with 0 differences.

### Session 7 — 2026-11-02

Stage 3 implementation, state persistence only. ADR-006 finalised as **A′** and
P3-01…P3-05 built and verified.

**The decision, as ratified:** shared storage infrastructure, separate
per-backend keys; HTML keeps its key and `{t, s}` byte-for-byte; OpenUI writes
`{v, h, values}` under a `:openui` suffix. Two details the owner fixed are in
the ADR's decision table: a new key is **not** a new budget (same 16 KiB cap,
same total cap, same eviction), and `schemaHash` sees **names and kinds only**,
never a value — so `@Now()`/`@Today()` cannot make a card look like it migrated
on every reload. Case 18 pins that.

**Three defects found while building, all fixed:**

1. A merge-based write could resurrect a variable hydration had deliberately
   dropped, so the self-repair would never settle. `buildRecord` now validates
   exactly as a restore does.
2. `readRecord` silently discarded a persisted `{kind:'binding'}` descriptor
   instead of reporting it, which would have hidden a hostile write rather than
   cleaning it. Values are now read as `unknown` and refused *with a reason*.
3. The new spec was in neither tsconfig's DOM-test list, so the host project
   pulled `card-state.ts` into a DOM-free build. It failed on `window`; the fix
   is one entry in each list, matching how every other DOM spec is registered.

**Browser verification** (`evidence/browser-phase-3/MANIFEST.json`): a
model-drawn card's Slider went 3 → 6, and three separate reloads restored 6.
Record: `{"v":1,"h":"18bcb949","values":{"count":6}}` under the `:openui` key.

That run also produced two findings worth keeping:

- **The host folds a finished turn with `content-visibility: hidden`**, which
  keeps a laid-out subtree out of painting *and* out of the accessibility tree.
  The card measured 675×79 while appearing in neither a capture nor the a11y
  snapshot. The final screenshot forced that property on two host containers for
  the capture and reverted it; the measurement does not depend on it.
- **The turn tail does not re-show OpenUI cards.** `TurnCards` reads
  `visualizeMetaFrom` only, so only HTML cards repeat under the answer. Not
  fixed — it is a separate decision, now recorded in §6.

### Session 6 — 2026-11-02

Stage 3, design gate only: **ADR-006 proposed, no product code changed.** The
session opened with the suggestion to reuse `cardStates` with an `openui`
namespace inside one merged record. The audit accepted the reuse and rejected
the merge, on three facts read from source rather than from the docs:

1. `cleanState` caps **one plain JSON object at 16 KiB** per card
   (`card-state.ts:80-103`), so a merged record silently halves both backends'
   budgets.
2. `persist` treats `'{}'` as "delete the entry" (`:198-201`), so a cleared HTML
   card would leave a tombstone forever once an `openui` key existed beside it.
3. `read` hands `s` straight to the HTML frame (`:253`), so a merged record would
   let model-written script read another backend's state.

The recommendation is therefore **shared store, separate record shapes**: HTML
unchanged on today's key, OpenUI on `…:openui` with `{ v, h, values }`.

Two further findings worth carrying forward. `schemaHash` must be computed from
`stateDefaults` (`evaluate.ts:78-79`) and not from the program text, or a
reworded label wipes the reader's settings. And the evaluator reads `userState`
**without a type check** (`:302-308`), so hydration-time validation is a
security control, not tidiness.

Also recorded, and previously undocumented: two views of one card (toolview and
turn tail) share a state key but post whole maps under different tokens
(`TurnCards.tsx:245-251`), so last-writer-wins already applies to HTML cards.
Test case 16 and the write-merge rule exist because of it.

HTML baseline re-confirmed green before reuse: 25/25,
`evidence/phase-3/audit-card-state-baseline.txt`.

### Session 5 — 2026-11-02

Stage 2: the OpenUI language core is ported and differentially matched. 31
programs × 7 fields, 0 differences against the pinned upstream module. The
signature table is now generated from upstream (48 / 73, identical names and
order). Three defects in existing code fell out of the port: parse and tokenizer
diagnostics embedded the line in the message, and the client had a second,
cut-down evaluator. All three fixed.

In a real browser a bound Slider now drives other components — 3 → 6 changed a
sibling's `@Count` and grew the `@Each` list from 3 rows to 6. `$state`
persistence, Button actions and 40 unrendered components are the recorded gaps.

Also corrected: the "70 implementations" figure was wrong (a grep for
`Name(args) {` misses `Now()` and `Today()`); the real count is 72, plus `@Each`
in the evaluator, which accounts for all 73 signatures.

### Session 4 — 2026-11-02

Stage 1.3: closed B07 and B08 with browser evidence on an isolated profile
(`vizb78`; production untouched). Closing them found that **no CSS variable on
the OpenUI card had ever resolved** — the card used the HTML backend's frame
vocabulary, which only exists inside its iframe. The Button had no background,
no border and square corners for the whole of stage 1.2, and every unit test
passed. Five defects fixed (D3–D7), 3 regression tests added. B05 and B10 stay
NOT VERIFIED by scope.

### Session 3 — 2026-11-02

Stage 1.2: verified the OpenUI card in a real DSH web session on an isolated
profile (viztest12; production untouched). Found and fixed two defects that unit
tests could not catch — a bundle id that only fails at host load, and a flex
alignment default. B01–B11 recorded; three are NOT VERIFIED by scope.

### Session 2 — 2026-11-02

Git initialised; baseline commit `9341c8d`, then `2e5afc9` fixing an unanchored
`.gitignore` that had excluded upstream reference source. Upstream snapshots
committed as plain source. Stage 1.1: the OpenUI render loop closed on the host
and in the renderer, verified server-side.

### Session 1 — 2026-11-02

Fork created from `cf6b3a3`. Three upstream snapshots pinned. Stage 1 implemented
and accepted with the openui rendering gap. Fixed the nested-dispatch card loss
inherited from the base. Documentation system established.

