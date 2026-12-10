---
title: Scaling Curve
summary: 随着训练数据、算力或推理预算增加，观察某项能力怎样变化。
topic: 研究方法
order: 3
takeaway: 读一条增长曲线时，记下横轴增加了什么、纵轴衡量什么，以及外推需要哪些条件。
sources:
  - label: SWE-Gym · 训练环境与实验
    url: https://arxiv.org/abs/2412.21139
  - label: Learning to reason with LLMs · 训练与推理扩展
    url: https://openai.com/index/learning-to-reason-with-llms/
related:
  - concept: agentic-post-training
    reason: 看看软件工程任务怎样提供可扩充的训练经验。
  - concept: forecast-calibration
    reason: 把实验范围内的观察转成一个有期限的预测。
---
## 为什么关注斜率

在 SWE-Gym 的故事里，作者关注的是增加训练经验后的收益。即使当时的 Coding Agent 成绩还低，实验范围内的增长也让他愿意预测更大规模投入会有明显回报。

## 怎么判断这条曲线能走多远

先看数据能否继续扩大、训练成本是否可承受、评测设置是否一致。斜率来自已经测过的区间。把曲线延伸到未来，需要说明你预期哪些条件会继续成立。
