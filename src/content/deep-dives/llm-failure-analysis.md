---
sources:
  - label: The Strawberry Problem · 字符级任务和子词切分
    url: https://aclanthology.org/2025.emnlp-main.1434/
  - label: From Early Encoding to Late Suppression · 字符计数中的中间层信息
    url: https://arxiv.org/abs/2604.00778
  - label: NVIDIA TensorRT-LLM · Prefill 与 Decode
    url: https://nvidia.github.io/TensorRT-LLM/features/disagg-serving.html
  - label: OpenAI o1 · 训练计算和推理计算
    url: https://openai.com/index/learning-to-reason-with-llms/
  - label: Dell’Acqua 等 · 不同任务上的 AI 辅助效果
    url: https://doi.org/10.1287/orsc.2025.21838
---
## 从失败现象到可检验的解释

先记录看见了什么，再提出可能的原因。一个失误可能同时涉及输入表示、知识或检索、目标和约束、推理、工具执行以及结果验证。把这些视为排查角度。同一个错答可能对应几种解释，需要对照才能区分。

## 可以继续深挖的问题

| 方向 | 先留一个可测的问题 |
| --- | --- |
| Tokenization 与字符操作 | 用未见过的字符串比较原样输入、逐字符分隔、调用计数工具。分别记录模型的答案和工具的结果，再追问表示方式改变了哪一步。 |
| 目标、约束与捷径 | 给洗车和相似的短途任务各做一组变体，保留距离，改变「车是否必须到场」。观察答案是否随任务约束而变化。 |
| Prefill、Decode 与推理预算 | 分开记录首字时间、输出速度和总耗时。固定模型，每次只改变输入长度、输出长度或推理预算中的一个条件。 |
| 能力画像与模型选型 | 用自己关心的任务比较模型。例如把会议摘要拆成说话人归因、行动项、否定信息和事实一致性，按每项错误率比较。 |

## 和现有笔记怎么接上

**Pass@k** 可以回答给更多候选后，有没有正确解可选。若想知道部署后的表现，还要测系统最终选中了什么。**Scaling Curve** 可以用来追踪增加预算后，正确率与耗时各自怎样变。另一个待查的问题是训练、推理预算和外部工具各能解决哪类失败。遇到确实需要解释模型内部机制的案例，再沿表征、信息提取和输出计算去读相关的可解释性研究。
