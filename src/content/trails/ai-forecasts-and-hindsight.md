---
title: 作者预测与事后验证
summary: 从博客里的两次技术判断出发，追问什么时候该相信眼前的瓶颈，什么时候该留意增长曲线。
order: 1
sources:
  - label: 作者预测与事后验证 · ChatGPT 分享对话
    url: https://chatgpt.com/share/6b1a3cb3-ff58-83e8-bff9-3f4792f02e6f
  - label: DeepSeekMath · 原始论文
    url: https://arxiv.org/abs/2402.03300
  - label: OpenAI o1 · 发布文章
    url: https://openai.com/index/learning-to-reason-with-llms/
  - label: SWE-Gym · 原始论文
    url: https://arxiv.org/abs/2412.21139
  - label: SWE-bench Verified · 评测说明
    url: https://openai.com/index/introducing-swe-bench-verified/
  - label: Claude 4 · 发布文章与评测设置
    url: https://www.anthropic.com/news/claude-4
concepts:
  - concept: forecast-calibration
    reason: 把读完这两段故事的收获变成一套可重复的记录方法。
  - concept: pass-at-k
    reason: 看懂数学 RL 那条预测是从什么指标出发的。
  - concept: scaling-curve
    reason: 理解作者为什么从低分里看到了增长潜力。
  - concept: agentic-post-training
    reason: 了解 SWE-Gym 提供了什么训练环境和反馈。
---
## 触发点

一篇博客回顾了作者学生时代做过的两次预测。这次聊天从一个具体问题开始：作者当时分别预测了什么，后来又观察到什么？

## 数学与 RL · 2024

**当时的预测。** 作者看到 DeepSeekMath 的实验中较大 k 下 Pass@k 提升有限。他推测 RL 主要会提高模型生成已有正确解的概率。加上他对当时预训练进展的判断，他预计 LLM 短期内很难解决复杂数学与推理问题。

**事后回看。** 同年的 o1 展示了增加 RL 训练算力和推理算力带来的表现提升，促使作者修正了对进展速度的判断。要复核较大 k 下的能力覆盖范围，仍需同一基础模型和采样设置的对照实验。

## Coding Agents · 2024–2025

**当时的预测。** 尽管当时 SWE-bench Verified 的成绩仍低，作者在 SWE-Gym 里看到了快速增长。他预判扩大预训练与 agentic post-training 规模后，Agent 有机会在约一年内解决评测中的大多数任务。

**事后回看。** 2025 年 5 月，Anthropic 报告 Claude Sonnet 4 在 SWE-bench Verified 上取得 72.7%。这给「能解决评测中的多数任务」提供了一个具体的观察点。跨模型比较时，要核对工具配置、采样次数和推理预算。对现实仓库的外推还要考虑任务分布和验证环境。

## 留下的判断

同一条观察可以写成「实验里发生了什么」和「我认为未来会发生什么」。把两句话分开记，复盘时就能分辨是数据变了、外推过头，还是遗漏了另一条进展路径。

## 下次想验证

找一个现在表现仍低、但在固定条件下已经出现明显增长的方向。先写下一条有时间窗口和评测指标的预测，等有新结果再回到这页。
