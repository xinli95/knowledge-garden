---
title: 从同一模型的两份成绩单到多 Harness 训练
summary: 同一模型换个界面就差了近一倍。沿着一次读表任务，追问怎样记录模型的选择、奖励更短的解法，以及怎样检验迁移。
order: 4
sources:
  - label: FineEnvs · The ultimate guide to multi-harness RL
    url: https://huggingface.co/spaces/FineEnvs/multi-harness-rl
  - label: 四种 Harness 联合训练 · 评测明细
    url: https://huggingface.co/FineEnvs/LFM2.5-2.6B-multiharness-RL
  - label: OpenCode 单独训练 · 评测明细
    url: https://huggingface.co/FineEnvs/LFM2.5-2.6B-opencode-RL
concepts:
  - concept: multi-harness-rl
    reason: 让同一个模型在不同的工具和交互规则下练习，收益落在哪里？
  - concept: agentic-post-training
    reason: 把一连串动作、观察和最终判分变成训练数据。
  - concept: pass-at-k
    reason: 区分训练时组内比较的八次尝试和用户实际得到的第一次回答。
  - concept: llm-failure-analysis
    reason: 区分没读到数据、算错和没能提交，设计下一轮对照。
---
## 先把模型固定住

读 FineEnvs 的文章，最初的问题是「他们用了哪些训练技巧？」但在训练开始前，就有一组值得停下来的数字。同一个小模型在 Claude Code 里只答对约三分之一，在 Mini-SWE-Agent 里却接近三分之二。模型没换，是什么变了？

假设用户问已付款订单的平均金额。读表工具换成终端后，沿用旧的调用方式可能连表都打不开。一次错答里，工具使用和数学推理纠缠在一起。之前在 Agentic Post-training 留下的[模型与 Harness 各贡献了什么](../../concepts/agentic-post-training/deep-dive/#模型与-harness-各贡献了什么)，在这里有了可以动手做的对照。

## 再问训练器究竟看见了什么

软件可以改写历史、重试，甚至悄悄修正了一次调用。只看任务结束时的记录，很难还原当时的选择。各套软件都要向模型发请求，这就给了训练器一个[记录原始决定的位置](../../concepts/multi-harness-rl/deep-dive/#怎样录下模型真正做过的决定)。

记录完整还有下一关。假如八次都算出了 30 元，其中七次反复读表，哪一次值得鼓励？[把效率奖励放在答对这个条件里](../../concepts/multi-harness-rl/deep-dive/#八次都做对了还能学什么)，可以区分同样答对的轨迹，也避免给立刻交错卷的行为加分。

## 最后把平均分拆开

乍看 54.2% 和 52.3%，两种训练差别很小。可只要问一句「我平时用哪套软件」，[分环境的成绩](../../concepts/multi-harness-rl/deep-dive/#平均分掩盖了哪几次反转)就会改变选择。在 OpenCode 里，专门练它的模型领先；在 Codex 和 Claude Code 里，轮换练习的模型领先。

下一步值得留出一套完全没练过的软件。假如换了工具名字后，模型会先读新说明、再按新格式调用，连第一次尝试被拒的比例也下降了，这才是支持它学会适应陌生接口的更直接证据。
