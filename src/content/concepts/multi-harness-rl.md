---
title: Multi-Harness RL
summary: 让同一个模型轮流在多套 Agent 软件里练习，用任务结果教它如何使用各自的工具。
topic: 软件工程 Agent
order: 7
takeawayTitle: 同一个模型，为什么换个工具就从 33% 做到了 62%？
takeaway: 模型决定下一步想做什么，Harness 决定它看见什么、能调用哪些工具、失败后还有几次机会。换掉这层软件，即使模型权重不变，一道题也可能从「第一步就卡住」变成「顺利做完」。
sources:
  - label: FineEnvs · The ultimate guide to multi-harness RL
    url: https://huggingface.co/spaces/FineEnvs/multi-harness-rl
  - label: 四种 Harness 联合训练 · 最终评测与奖励公式
    url: https://huggingface.co/FineEnvs/LFM2.5-2.6B-multiharness-RL
  - label: 只在 OpenCode 训练 · 最终评测
    url: https://huggingface.co/FineEnvs/LFM2.5-2.6B-opencode-RL
related:
  - concept: agentic-post-training
    reason: 一次读文件、运行程序、修正答案的过程，怎样变成可学习的经验？
  - concept: pass-at-k
    reason: 训练时每题尝试八次，为什么评测只看第一次？
  - concept: llm-failure-analysis
    reason: 答错时，怎样判断是模型不会算、工具没执行，还是结果没传回来？
---
## 连文件都没读到，怎么判断模型会不会算？

假设要算一张订单表里已付款订单的平均金额。第一套软件提供读文件工具，模型传入文件名就能看到表头。第二套只给终端，模型得先写一条命令。要是它沿用上次的读文件工具名，调用就会被拒绝。两次的数学题完全相同，第二次连数字都没看到。

这是一个示意例子。实际实验中，同一个 LFM2.5-2.6B 在 Claude Code 里首次答对约 33% 的数据分析题，在 Mini-SWE-Agent 里约为 62%。这两个数字描述的是模型和软件的组合。要定位具体原因，还得回看每一步的记录。

## 你准备把模型用在哪里？

在 OpenCode 里评测，只用 OpenCode 训练的模型以 58.0% 领先联合训练的 49.6%。换到 Codex，结果反过来，联合训练以 53.6% 领先 43.2%。如果只看到两者相差 1.9 个百分点的总平均，就会错过这个选择依据。

**下次读 Agent 榜单，先找三样东西：评测用什么 Harness、训练时见过哪些 Harness、每道题能用多少次尝试。**
