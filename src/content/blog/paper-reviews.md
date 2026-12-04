---
title: "Local and Private AI: Efficient and Scalable Systems for Intelligence at the Edge"
slug: "paper-reviews"
pubDate: 2026-10-02
tags: ["Tech"]
---


### The Theme

For a course, I need to read papers and write reviews. I wanted all eight papers to fit one theme:

**Local and Private AI: Efficient and Scalable Systems for Intelligence at the Edge**

| # | Direction |
|---|-----------|
| 1 | Small but Capable Models |
| 2 | Quantization & Model Compression |
| 3 | Sparse & Efficient Architectures |
| 4 | AI-Native Chips |
| 5 | Hardwired Model Chips |
| 6 | Edge-Cloud Collaborative Inference |
| 7 | Federated Learning |
| 8 | Privacy-Preserving ML |

### Review 1: Small but Capable Models

#### [Qwen3 Technical Report](https://arxiv.org/abs/2505.09388)

I chose this paper because I am interested in how much intelligence can fit into a model small enough to run locally on a laptop or phone. The Qwen3 family is widely regarded as one of the strongest open-weight model families at small scale, and its 0.6, 1.7, and 4 billion parameter models are explicitly described by the authors as edge-side models. Reading its technical report is a good way to understand where small language models stand today and which technical ideas make that level of capability possible.

### Review 2: Quantization & Model Compression

#### [Deep Compression: Compressing Deep Neural Networks with Pruning, Trained Quantization and Huffman Coding](https://arxiv.org/abs/1510.00149)

I chose Deep Compression (ICLR 2016) because it is a foundational work in the area of model compression. It combines pruning, quantization, and Huffman coding to compress models dozens of times without loss of accuracy. It takes energy consumption as its starting point so that models can run efficiently on edge devices, which is highly consistent with this topic.

### Review 3: Sparse & Efficient Architectures

#### [Switch Transformers: Scaling to Trillion Parameter Models with Simple and Efficient Sparsity](https://arxiv.org/abs/2101.03961)

I chose Switch Transformer because it is the foundational work behind sparse architectures: it established the Mixture-of-Experts design now widely adopted by DeepSeek, Qwen, and GPT. I want to understand how a model can hold a very large number of parameters while activating only a small subset of them for each token, which is exactly the trade-off that lets a large language model run locally under a tight compute budget.

### Review 4: AI-Native Chips

#### [In-Datacenter Performance Analysis of a Tensor Processing Unit](https://arxiv.org/abs/1704.04760)

I chose this paper because I want to understand local AI from the hardware perspective, and the TPU is a classic example of a chip dedicated to inference. Although it was built for datacenters rather than edge devices, it faces the same core question as local AI: what can a chip gain by giving up generality and doing only neural network inference? It also connects directly to Deep Compression. The TPU computes on 8-bit integers, relying on the same insight that neural networks tolerate low precision, so reading the two papers together shows how a software idea like quantization becomes a saving in silicon.

### Review 5: Hardwired Model Chips

#### [Hardwired-Neurons Language Processing Units as General-Purpose Cognitive Substrates](https://arxiv.org/abs/2508.16151)

I chose this paper because it pushes the TPU's idea of specialization to the extreme: instead of building a chip for neural networks in general, it hardwires the weights of one specific LLM into the chip, so the chip itself becomes the model. Since the weights never need to be fetched from memory, the biggest cost of LLM inference disappears. I first became interested in this direction through Taalas, a startup that etched Llama 3.1 8B into silicon and that AMD announced it would acquire in 2026. The paper targets a 120B model in the cloud, but the same approach applied to small models could make fast, low-power, and private AI chips for local devices.

### Review 6: Edge-Cloud Collaborative Inference

#### [Apple Intelligence Foundation Language Models: Tech Report 2025](https://arxiv.org/abs/2507.13575)

I chose this report because Apple Intelligence is a real product that splits work between the device and the cloud: a roughly 3B on-device model handles simple tasks with low latency, and a larger server model on Private Cloud Compute takes over complex ones, while the cloud side is still designed to protect user privacy. I interned at Apple and use these features every day, so I wanted to see how they work underneath. The report also ties back to earlier reviews, with 2-bit quantization on the device and a Mixture-of-Experts model on the server.

### Review 7: Federated Learning

#### [MARS-VFL: A Unified Benchmark for Vertical Federated Learning with Realistic Evaluation](https://neurips.cc/virtual/2025/poster/121843)

I chose this paper because it is our own work, and I am the second author. Federated learning keeps raw data on each device or company and only shares embeddings or gradients, so it connects directly to the theme: training happens locally, data stays private, and on edge devices the communication cost and convergence speed decide whether it can really be deployed. MARS-VFL builds a benchmark for vertical federated learning from 12 real-world datasets, where features naturally come from different devices, domains, or modalities, and evaluates methods on efficiency, robustness, and security.

### Review 8: Privacy-Preserving ML

#### [Deep Learning with Differential Privacy](https://arxiv.org/abs/1607.00133)

I chose this paper because federated learning keeps raw data on each device, but the shared gradients and the final model can still leak private information. Differential privacy gives a formal guarantee against this, and this paper (CCS 2016) is the classic work that makes it practical for deep learning. It introduces DP-SGD, which clips each example's gradient and adds Gaussian noise before every update, and the moments accountant, which tracks the total privacy cost much more tightly so a model can train for many epochs under the same budget. It is the last piece of the theme: even a model trained on personal data and deployed on a phone should reveal very little about any one user.

### Conclusion
