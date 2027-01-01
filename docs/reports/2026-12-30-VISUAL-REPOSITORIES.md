# 两个 DSH 可视化仓库的源码调研

2026-12-30。研究对象是多图讲解的顺序、局部修改和参数恢复。
流式预览仍暂停。本文记录源码和独立测试，桌面兼容性待实测。

| 仓库 | 本地副本 | 分支与提交 |
| --- | --- | --- |
| VIE 0.35.0 | `tmp/stream-research/dsh-visual-intelligence-engine` | main [6802fbd](https://github.com/alccs/dsh-visual-intelligence-engine/tree/6802fbd8a9a12dfdfb912b6d55dbca53b3388565) |
| dsh-visualizer 0.9.0 | `tmp/stream-research/dsh-visualizer` | master [af61080](https://github.com/abiddotdev/dsh-visualizer/tree/af61080a04babd75feb7dc8eac0986b266ea8fdb) |

VIE 完整克隆。之前读的是 0.32.0，本次在 0.35.0 重新核对。
dsh-visualizer 完整历史传输中断，改用 `git clone --depth 1 --filter=blob:none --sparse --no-tags`
和 `git sparse-checkout set src tests vendor`。两个副本都在项目忽略的
`tmp/` 目录，受 Git 跟踪的文件干净。测试使用本地 Node 和项目的 Vitest，
没有向 DSH 安装这两个插件。

## 先看矩形窗修改

用户说“左图补上窗外的零点”时，模型需要知道改哪张图、修改哪一段、
怎样保留滑块状态，以及修改后的图放在哪里。当前插件的 `update` 已能
匹配唯一旧文本，验证候选片段，再写回原路径。滑块状态使用会话和路径，
同一轮内按路径去重。跨轮修改会产生新一轮的结果，旧轮仍由原来的元数据
回放。现有 `update` 的难点是让模型拿到准确的目标文本，以及跨轮定位。
[更新处理](../../src/core/legacy-tool.ts) · [精确匹配](../../src/fragment.ts) ·
[状态键](../../src/client/card-state.ts) · [轮内去重](../../src/client/TurnCards.tsx)

VIE 将这几个职责分开。模型使用 `visualId` 和 `baseRevision`，在
`changes` 中给出原始文档的块索引。结构化图表可改已有字段，自定义图形
按整块替换。修改在副本上执行，整份候选通过校验后才保存并递增版本。
失败的修订保留上一个有效版本。每个会话保留最近四份修改基线，持久结果
仍包含完整图形。块索引是原文档的索引，长段落拆成多行后仍有效。
[文档修改](https://github.com/alccs/dsh-visual-intelligence-engine/blob/6802fbd/src/document-tool.js)
· [基线存储](https://github.com/alccs/dsh-visual-intelligence-engine/blob/6802fbd/src/mode.js)

VIE 的 `anchorCallId` 让后续修订回到原始图的位置。客户端忽略旧版本
以及迟到的参数，修订失败时仍显示上一版图。共享控件只恢复同一场景中
仍存在且通过新约束的值。自定义图形内容变化时，独立的局部状态可能重置。
[原图定位](https://github.com/alccs/dsh-visual-intelligence-engine/blob/6802fbd/src/view/flow-answer.js)
· [状态恢复](https://github.com/alccs/dsh-visual-intelligence-engine/blob/6802fbd/src/client.js)

dsh-visualizer 的错误按钮把标题、资源加载错误、脚本报错和行号组成
修复请求。用户还能点选元素或框选区域，附上选择器、文字、片段和评论。
发送动作会提交新一轮消息，修复结果是一张新卡片。状态按标题存储，
同名卡片会共用命名空间。这里适合借鉴选中元素后如何描述目标。
[修复提示](https://github.com/abiddotdev/dsh-visualizer/blob/af61080/src/client/fix-prompt.ts)
· [选区描述](https://github.com/abiddotdev/dsh-visualizer/blob/af61080/src/client/annotate.ts)
· [提交](https://github.com/abiddotdev/dsh-visualizer/blob/af61080/src/client/bridge-actions.ts)
· [存储](https://github.com/abiddotdev/dsh-visualizer/blob/af61080/src/client/widget-storage.ts)

## 多图讲解

VIE 为每张图建立一个独立的聊天节点。工具返回后，模型可以先用原生
正文解释这一张图，再调用下一张。历史回放时根据同一步里图和文字的
顺序确定锚点。折叠处理中间回复时，插件根据宿主设置补回中间正文，
跳过已经可见的最终回答。这比把一轮所有图收集到末尾更适合多步讲解。
[图文顺序](https://github.com/alccs/dsh-visual-intelligence-engine/blob/6802fbd/src/view/flow-answer.js)

dsh-visualizer 用步骤级节点接收 `assistant/chunk`。完整文档进入预览帧，
到 `tool/call` 时隐藏预览节点，工具行接手。轮尾是另一个挂载点。
本项目依赖的 DSH 0.4 使用 `assistant/live-chunk`，需单独核对宿主行为。
[流式节点](https://github.com/abiddotdev/dsh-visualizer/blob/af61080/src/client/stream-node.ts)
· [正式卡片](https://github.com/abiddotdev/dsh-visualizer/blob/af61080/src/client/SettledDoc.tsx)

## 可复核的检查

VIE 的 25 项公开源码检查通过。额外使用同一个文档执行器提交图形和
说明，单改说明，随后提交过期版本与无效内容。两者均被拒绝，下一次
仍能以第 2 版为基线成功生成第 3 版，原图和初始调用 ID 一致。
dsh-visualizer 的 7 个相关测试文件共 51 项通过，覆盖预览调度、参数解析、
回放、轮尾、评论、修复提示和存储。测试使用仓库内置的宿主快照。
[命令与输出](../../evidence/dsh-0.4-desktop/related-repos.log)

## 下一步建议

先用现有 `visualize.update` 验证“改左图、保留右图和 N=21”。让模型
拿到稳定的块 ID 和当前目标片段，使用原路径、标题和模式做一次精确
替换。过期文本、重复目标或校验失败时保留旧卡。单独检查跨轮回放时
是否仍保留原图位置。若需要原位置更新，再研究 VIE 的调用锚点。
分步讲解用两张图之间夹一段正文的例子检验顺序、折叠和重开会话。
