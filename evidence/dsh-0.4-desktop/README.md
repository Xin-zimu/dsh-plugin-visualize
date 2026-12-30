# DSH Desktop 0.4.0-rc.1 实测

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
