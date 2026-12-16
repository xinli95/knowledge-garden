---
title: Agentic Post-training
summary: 用完整的任务过程和可验证的反馈训练模型，让它学会选择行动并根据结果调整。
topic: 软件工程 Agent
order: 4
takeaway: 看 Coding Agent 的进步时，同时追踪训练环境、行动轨迹和验证信号。它们决定了哪些工作过程能重复练习。
sources:
  - label: SWE-Gym · 原始论文
    url: https://arxiv.org/abs/2412.21139
  - label: SWE-bench Verified · 评测说明
    url: https://openai.com/index/introducing-swe-bench-verified/
related:
  - concept: multi-harness-rl
    reason: 同一模型换一套工具，成绩为何相差近一倍？轮换训练能改变什么？
  - concept: scaling-curve
    reason: 训练经验增加之后，性能是否还在增长？
  - concept: forecast-calibration
    reason: 评测集上的增长怎样转成可以验证的产品判断？
---
## 从一道软件工程任务开始

给 Agent 一个问题、一份可运行的代码仓库和测试。Agent 读代码、修改实现、运行测试，再按反馈调整。整个过程可以留下训练轨迹。SWE-Gym 提供训练环境和轨迹，SWE-bench Verified 提供一组经过人工筛查的评测任务。

## 对 Agent Harness 的后续问题

分享对话提出了一个延伸假设：更多任务规划和纠错策略可能逐步由模型学会。权限、工具执行、状态保存等系统职责仍由应用处理。可以用固定任务比较不同模型与同一套 Harness 的表现，观察变化来自哪里。
