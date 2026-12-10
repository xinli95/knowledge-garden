---
title: Pass@k
summary: 给模型 k 次尝试，只要其中一次答对，这道题就计为解决。
topic: 评测指标
order: 2
takeaway: 看到「Pass@k 没涨」，先问采用了什么采样预算、题集和训练方案，再判断这条证据能外推多远。
sources:
  - label: DeepSeekMath · §5.2.2
    url: https://arxiv.org/abs/2402.03300
  - label: Learning to reason with LLMs · o1
    url: https://openai.com/index/learning-to-reason-with-llms/
related:
  - concept: forecast-calibration
    reason: 把指标观察和对未来的推断分别写下来。
  - concept: scaling-curve
    reason: 对照提高采样次数和增加推理算力这两种实验。
---
## 一次答对与多次找到答案

Pass@1 衡量一次尝试的成功率。Pass@10 衡量十次尝试中至少有一次成功的概率，在实践中可以用多道题的样本来估计。Maj@10 则统计把十个答案投票汇总后能否得到正确结果。

## 这次争论在哪里

DeepSeekMath 报告，在论文的实验设置下，强化学习提高了多数投票成绩，较大的 k 下 Pass@k 提升有限。博客作者据此形成了对近期数学推理进展的悲观预期。o1 发布后，作者重新评估了进展速度。要验证同一个基础模型在 RL 前后的大 k 表现，仍需要固定题集和采样设置做对照。
