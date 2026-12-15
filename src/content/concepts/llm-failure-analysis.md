---
title: LLM 能力边界与失效分析
summary: 用任务级评测和小型对照实验，判断模型在哪里容易失手，以及什么改动能改善结果。
topic: 研究方法
order: 6
takeaway: 把一次失败记成「任务、条件、症状、待验证的原因」。每次只改一个条件，再用几个有判分标准的新例子验证。
sources:
  - label: B 站访谈 · 08:04–09:56 模型能力边界与选择
    url: https://www.bilibili.com/video/BV1v4kBz4Emg/
  - label: Dell’Acqua 等 · Navigating the Jagged Technological Frontier
    url: https://doi.org/10.1287/orsc.2025.21838
related:
  - concept: pass-at-k
    reason: 区分单次可靠性、多次尝试的覆盖和最后能否选中正确答案。
  - concept: scaling-curve
    reason: 比较推理预算等投入变化时，同一批任务的结果怎样变化。
  - concept: agentic-post-training
    reason: 比较模型与工具、执行环境各自对任务结果的贡献。
---
## 先看是哪类问题

数字母考查信息表示和精确计数。去洗车时推荐步行，可能是忽略了「车也要到店」这个任务约束。回答慢则要先看是等首个 token 久，还是开始输出后的生成速度慢。这几个现象各自需要不同的验证方法。

## 下次怎么用

先把失败写成可以重现的任务，记录模型、问法和工具。再根据症状选择一个变量，例如显式写出目标、把字符分开，或提供一个验证器。把这项改动放到同类新例子里测，再决定它是否值得加入实际流程。
