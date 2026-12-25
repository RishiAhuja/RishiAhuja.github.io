---
title: "Towards the Modern Transformer Architecture"
brief: "Tracing how the 2017 Transformer evolved into the recipes behind modern models, covering norms, activations, attention variants, RoPE, the KV cache, and more."
dateAdded: 2026-07-22T00:00:00.000Z
updated: 2026-12-25
hashnodeUrl: "https://rishi2220.hashnode.dev/towards-the-modern-transformer-architecture"
readTimeInMinutes: 36
cover: "peach"
author: "Rishi Ahuja"
tags: ["Machine learning", "Neural networks"]
---
Hi y'all, Long time no see! [Last post](/writings/you-dont-know-websockets-yet) was last year.

Everyone has likely read [*Attention Is All You Need*](https://proceedings.neurips.cc/paper_files/paper/2017/file/3f5ee243547dee91fbd053c1c4a845aa-Paper.pdf), understood everything around self-attention, and mapped out how encoders and decoders talk to each other. But the raw 2017 Transformer is barely used in modern frontier models anymore. Over the last few years, the community has converged on some highly optimized, tested recipes.

In this post, we are going to trace how we got here. We'll go through each major architectural change, look at why most modern models settled on it, and see how the old-school architecture slowly turned into the modern Transformer.

## Prerequisites

Before continuing, you should be comfortable with two things. The first is the original [Attention Is All You Need (Vaswani et al., 2017)](https://arxiv.org/abs/1706.03762) paper, specifically how self-attention works. The second is how a standard Feed-Forward Network (FFN) processes representations using linear layers and basic activation functions like ReLU or GELU.

## From Seq2Seq to Decoder only

As we all know, the original Transformer was built for machine translation. It was designed to take a sequence of tokens in one language (like English) and turn it into a sequence of tokens in another language (like French).

So it used an Encoder to read the English sentence all at once, and a Decoder to generate the French sentence one word at a time. The Decoder relied on Cross-Attention, which let it constantly look back at the Encoder's representations to make sure it was translating the right words. It's expected that we know this already.

![Original Transformer architecture with an encoder stack, decoder stack, and cross-attention between them.](https://cdn.hashnode.com/uploads/covers/66a2992853a702ac0b81f928/bebf5112-f1c0-4364-ad1d-5466c017b61a.png align="center")

We don't want to translate anything here, we want to generate text. That means we don't need an encoder, and without an encoder there is nothing for cross-attention to look at either. This realization is what bridged the gap between the 2017 baseline and GPT-1. Once you throw away the encoder and the cross-attention machinery, what's left is a pure, autoregressive stack.

However, while GPT-1 proved that the decoder-only idea works, it was still built from the internal components of the original 2017 Transformer. To appreciate how clean the modern upgrades are, let's write GPT-1 down mathematically. Going step by step from raw tokens to next-token probabilities helps us see exactly which parts were worth changing.

### GPT-1 Forward pass.

Here is what the GPT-1 forward pass looks like.

$$h_0 = U W_e + W_p$$

$$a_l = \text{LN}\left(h_{l-1} + \text{MHA}(h_{l-1})\right) \quad \text{for } l = 1 \dots n$$

$$h_l = \text{LN}\left(a_l + \text{FFN}(a_l)\right) \quad \text{for } l = 1 \dots n$$

$$P(U) = \text{Softmax}\left(h_n W_e^T\right)$$

And here is what happens inside each function.

$$\text{MultiHead}(h_{l-1}) = \text{Concat}(\text{head}_1, \dots, \text{head}_h) W^O$$

$$\text{head}_i = \text{Softmax}\left(\frac{(h_{l-1} W_i^Q)(h_{l-1} W_i^K)^T}{\sqrt{d_k}} + M\right)(h_{l-1} W_i^V)$$

$$\text{FFN}(a_l) = \text{GELU}(a_l W_1 + b_1) W_2 + b_2$$

I hope everything up to here makes sense. Here is a simple diagram of the GPT-1 architecture alongside the Vanilla Transformer.

![Diagram comparing the original encoder-decoder Transformer with the GPT-1 decoder-only architecture.](https://cdn.hashnode.com/uploads/covers/66a2992853a702ac0b81f928/af240d7b-dadd-485a-bd52-269478612c0e.png align="center")

Now that we have the full forward pass written out, let's look at it like researchers instead of readers. Everything here was a *choice* someone made in 2018, under 2018 constraints. None of these choices are sacred, and there is room to improve almost every block in these equations. Let's start with the positional embedding.

$$h_0 = U W_e + \boxed{W_p}$$

At this point it's just a learned lookup table, one row per position. Then we have LayerNorm, which is used twice per layer and placed in a very specific spot in each equation.

$$a_l = \boxed{\text{LN}}\left(h_{l-1} + \text{MHA}(h_{l-1})\right), \quad h_l = \boxed{\text{LN}}\left(a_l + \text{FFN}(a_l)\right)$$

The Multi-Head Attention block has quietly become one of the most re-engineered pieces of the entire architecture, mostly because of what it costs at inference time.

$$\text{head}_i = \text{Softmax}\left(\frac{(h_{l-1} W_i^Q)\boxed{(h_{l-1} W_i^K)}^T}{\sqrt{d_k}} + M\right)\boxed{(h_{l-1} W_i^V)}$$

And finally the activation function. A plain GELU FFN like this one has mostly given way to gated variants in newer language models.

$$\text{FFN}(a_l) = \boxed{\text{GELU}}(a_l W_1 + b_1) W_2 + b_2$$

Enough teasing. Let's go through them one by one.

## Pre-vs-post norm

By 2020-2021, essentially every major LM architecture had moved from post-norm to pre-norm, with BERT being the famous exception from before that shift. This is one of the most universally agreed-upon choices in the field, more consistent than the choice of activation, position embedding, or attention variant.

![Diagram comparing LayerNorm placement in pre-normalization and post-normalization Transformer blocks.](https://cdn.hashnode.com/uploads/covers/66a2992853a702ac0b81f928/6b3c56fc-dcac-4193-ac04-38dbbb55ad00.png align="center")

Images in this section are from [*Xiong 2020*](https://arxiv.org/pdf/2002.04745) and [*Nguyen and Salazar 2019*](https://arxiv.org/pdf/1910.05895).

In post-norm, the LayerNorm sits after the residual addition.

$$x_{l+1} = \text{LN}(x_l + F_l(x_l))$$

When you compute the gradient (the backward pass) to send the error signal from layer $l+1$ down to layer $l$, it has to pass *through* the LayerNorm derivative.

$$\frac{\partial \text{Loss}}{\partial x_l} = \frac{\partial \text{Loss}}{\partial x_{l+1}} \cdot \frac{\partial \text{LayerNorm}}{\partial(\dots)} \cdot \left(I + \frac{\partial \text{SubLayer}}{\partial x_l}\right)$$

The derivative of LayerNorm involves dividing by the standard deviation of its input. That input is $x_l$ plus the sublayer's output, so it is a bit larger than the normalized $x_l$ we started with, and dividing by it shrinks the gradient a little. Once is harmless. But there is a LayerNorm after *every single sublayer*, so the gradient gets shrunk, and shrunk again, and the effect multiplies with depth. By the time it reaches the first layers there is very little of it left. This is the familiar vanishing gradient problem.

Pre-norm moves the LayerNorm inside the branch, so it only touches the sublayer's input.

$$x_{l+1} = x_l + \text{SubLayer}(\text{LayerNorm}(x_l))$$

Now look at what happens to the gradient during backpropagation.

$$\frac{\partial \text{Loss}}{\partial x_l} = \frac{\partial \text{Loss}}{\partial x_{l+1}} \cdot \left(\mathbf{I} + \frac{\partial (\text{SubLayer} \circ \text{LayerNorm})}{\partial x_l}\right)$$

If we expand that out, we get the gradient from the layer above, untouched, plus an extra piece.

$$\frac{\partial \text{Loss}}{\partial x_l} = \frac{\partial \text{Loss}}{\partial x_{l+1}} + (\text{Gradient from the SubLayer branch})$$

We can do the same thing across all $n$ layers instead of just one step.

$$\frac{\partial\text{Loss}}{\partial x_l} = \frac{\partial\text{Loss}}{\partial x_n} \cdot \prod_{k=l}^{n-1} \left( I + \frac{\partial(\text{SubLayer} \circ \text{LayerNorm})}{\partial x_k} \right)$$

Multiplying that product out term by term gives you this.

$$= \frac{\partial\text{Loss}}{\partial x_n} + \sum_{k=l}^{n-1} (\text{gradient contribution from branch } k) + (\text{higher-order cross terms})$$

Notice that the leading term is just `∂Loss/∂x_n` with a coefficient of exactly 1, and it doesn't depend on how many layers sit between $l$ and $n$. Every other term in that expansion carries at least one LayerNorm derivative inside it, but this one never does, no matter how deep you go. In post-norm, every factor in the same product is a LayerNorm derivative times something, so there is no term anywhere that comes through clean.

Let's see some graphs.

![Gradient expectation by layer: pre-LayerNorm stays nearly flat, while post-LayerNorm grows with depth at initialization.](https://cdn.hashnode.com/uploads/covers/66a2992853a702ac0b81f928/f39f36d1-12a2-4a48-b9fc-4121dcf55b9d.png align="center")

This graph measures how much gradient actually reaches one specific weight matrix (`W¹` in the FFN) in each of 6 layers, right at initialization.

In Post-LN (orange), layer 6 gets a gradient of about 1.27 and layer 1 gets about 0.06. That is more than a 20x gap between the top and bottom of a 6-layer network, before any training has happened. This is exactly what we just derived. Layer 6's gradient passes through very few LayerNorm derivatives on its way back from the loss, while layer 1's has to pass through all of them. Pre-LN (blue) stays flat at around 0.2 across all six layers.

![English-Vietnamese BLEU curves: pre-normalization variants learn faster and outperform the post-normalization baseline.](https://cdn.hashnode.com/uploads/covers/66a2992853a702ac0b81f928/c143cd66-2372-4f10-8554-63b21780d018.png align="center")

This one is a machine translation task on a vanilla Transformer. Look at `PostNorm+LayerNorm` at the very bottom (dotted purple). It learns more slowly from the start and stays below the other lines for almost the whole run, only getting close near the end. Every other line on that graph uses Pre-Norm. They all learn faster and end a little higher.

![Validation loss and BLEU curves comparing pre- and post-normalization, with and without warmup, plus a BERT loss comparison.](https://cdn.hashnode.com/uploads/covers/66a2992853a702ac0b81f928/94d27add-71a8-4c76-9ff4-61ada8598d8a.png align="center")

The same pattern shows up here. On IWSLT, post-norm *without* warmup is visibly worse than every pre-norm variant across all 15 epochs.

![Global gradient-norm curves comparing normalization variants across training iterations.](https://cdn.hashnode.com/uploads/covers/66a2992853a702ac0b81f928/e8d71c4e-364c-41a6-b8c7-3789b06e19a6.png align="center")

This last chart tracks the *global norm*, which is the size of all the gradients in the network put together.

<details data-node-type="hn-details-summary">
<summary>Global Norm</summary>
<latex-preview>\text{Global Norm} = \sqrt{\sum_{i=1}^{N} g_i^2}</latex-preview>
</details>

Post-norm (purple) keeps throwing tall spikes all the way through training, not just at the start. The pre-norm variants spike too, but they sit in a lower band and their spikes are smaller. Smaller surprises in gradient size mean more stable training.

## Double Norm (Sandwich Norm)

Pre-norm fixed the gradient problem by leaving the residual stream itself alone. Only the copy that feeds into attention or the FFN gets normalized. But this leaves the size of what attention or the FFN *outputs* uncontrolled.

$$x_{l+1} = x_l + \text{SubLayer}(\text{LayerNorm}(x_l))$$

Nothing in this equation limits how large the sublayer's output can be. It's just a stack of matrix multiplies, and whatever the current weights produce gets added straight onto the stream. Early in training this is not an issue, since the weights start small. But as training goes on, some particular combination of weights can occasionally spit out values far bigger than a typical layer's contribution. That gets added directly into the stream with no check in place, and it can turn into a loss spike or a diverged run.

Double norm (used in Gemma 2 and Grok) adds a second LayerNorm right after the sublayer, before the addition.

$$x_{l+1} = x_l + \text{LayerNorm}_{\text{out}}(\text{SubLayer}(\text{LayerNorm}_{\text{in}}(x_l)))$$

![Sandwich normalization block with normalization before and after the sublayer, before the residual addition.](https://cdn.hashnode.com/uploads/covers/66a2992853a702ac0b81f928/23be9484-8092-481d-a0db-319db42470b0.png align="center")

## RMSNorm

We all know LayerNorm, as used in GPT-1/2/3, OPT, GPT-J and BLOOM.

$$y = \frac{x - \mathbb{E}[x]}{\sqrt{\text{Var}[x] + \epsilon}} * \gamma + \beta$$

It computes two statistics per vector, the mean `E[x]`, which is subtracted off, and the variance, which is divided out. It also has two learned parameters, `γ` (a gain that rescales the result) and `β` (a bias that shifts it).

RMSNorm, used across LLaMA, PaLM, Chinchilla and T5, is simpler.

$$y = \frac{x}{\sqrt{\frac{1}{d}\|x\|_2^2 + \epsilon}} * \gamma$$

It drops the mean subtraction, so there is no `E[x]` term. It divides by the root-mean-square of `x` instead of the standard deviation, and it also drops `β`.

So what was LayerNorm's mean subtraction actually for? It gives you **re-centering invariance**. If you shift every value in your input vector up by some constant `c`, LayerNorm's output doesn't change at all, because `E[x]` shifts by `c` too and the two cancel out, `(x + c) - E[x + c] = x - E[x]`. The layer's output doesn't care about an arbitrary offset in its input.

The RMSNorm paper ([Zhang & Sennrich, 2019](https://arxiv.org/abs/1910.07467)) guessed that this wasn't the property doing the real work in LayerNorm. The one they believed mattered was re-scaling invariance, which is protection against the input being multiplied by some constant. RMSNorm keeps that one, since dividing by the RMS still cancels out any constant multiplied onto the input, and gives up the other.

They tested this directly by training models with RMSNorm instead of LayerNorm and found essentially the same quality. In other words, mean subtraction was solving a problem the network didn't really have.

### Why RMSNorm caught on

The usual argument for RMSNorm is that it's faster at effectively the same quality. Before accepting that, have a look at the operator breakdown from [Ivanov et al. 2020](https://arxiv.org/pdf/2007.00072), who profiled an actual Transformer.

| Operator class | % FLOPs |
| --- | --- |
| Tensor contraction (matmuls) | 99.80 |
| Stat. normalization | 0.17 |
| Element-wise | 0.03 |

Matrix multiplies are 99.8% of all the arithmetic a Transformer does. Normalization, the entire LayerNorm-vs-RMSNorm question, is 0.17%. Looking at this, it doesn't seem worth optimizing at all. It's a rounding error in our compute budget.

But the share of a program's FLOPs an operation uses and the share of its running time it uses are two completely different numbers.

| Operator class | % FLOPs | % Runtime |
| --- | --- | --- |
| Tensor contraction (matmuls) | 99.80 | 61.0 |
| Stat. normalization | 0.17 | 25.5 |
| Element-wise | 0.03 | 13.5 |

Normalization goes from 0.17% of FLOPs to 25.5% of runtime, which is 150 times more than its FLOP share suggests. Matrix multiplication, 99.8% of the arithmetic, accounts for only 61% of the actual time.

This happens because GPUs usually aren't limited by how much arithmetic they can do. They're limited by how fast they can move data between memory and the compute units. A matrix multiply loads a relatively small amount of data and then performs a lot of operations on it before writing the result back out. The compute units stay busy, and this is exactly what GPUs are built to be good at.

Normalization is the opposite. Computing a mean and variance requires reading every element of the vector, and the division that follows requires reading every element again and writing every element back out. There is very little arithmetic for each byte moved, so the GPU spends most of its time waiting on memory. In the same paper, LayerNorm does about 3.5 operations for each value it moves while attention does about 153, so attention gets roughly 44 times more work out of every trip to memory. That's why dropping even one small statistic is worth it.

[Narang et al. 2021](https://arxiv.org/pdf/2102.11972) compared it with other methods, and RMSNorm was not just the fastest but also had the lowest final loss.

![Results table comparing normalization methods, including RMSNorm.](https://cdn.hashnode.com/uploads/covers/66a2992853a702ac0b81f928/496ce2fe-6558-412d-9063-ae7c528cdaf6.png align="center")

## Dropping bias terms

Go back to the original FFN.

$$\operatorname{FFN}(x)=\max(0,xW_{1}+b_{1})W_{2}+b_{2}$$

There are two bias vectors here, $b_1$ and $b_2$. And it's not only the FFN. Many early Transformers, GPT-1 included, also put biases on the Q/K/V/O projections in attention, and LayerNorm has its own bias `β` (which we already killed off when we moved to RMSNorm). Most modern architectures drop them almost everywhere.

$$\operatorname{FFN}(x)=\operatorname{act}\left(xW_{1}\right)W_{2}$$

Now it's just the matmuls, with nothing added on top. There are two reasons for this. The first is that a bias isn't actually free, for the same reason LayerNorm's mean subtraction wasn't free. The second is that bias terms turned out to hurt optimization, not just do nothing.

[PaLM's authors](https://arxiv.org/abs/2204.02311) report that removing biases from all dense kernels and layer norms made training more stable for large models. So the bias term wasn't neutral. It was a small source of instability that nobody noticed at GPT-1 and GPT-2 sizes, because it takes enough layers and enough width for small effects to add up.

There is a plausible explanation for this. A bias is a constant added to every channel on every forward pass, regardless of the input. A weight scales with the input, so it is kept in check by however you normalize that input, but a bias has no such check. The optimizer can keep pushing it in one direction, and weight decay usually skips biases, so nothing pulls it back. Removing it takes away one more loose end from a network we're already trying to keep numerically well-behaved across 30+ layers in bf16.

We've changed the norms and dropped the biases. Next up is the activation.

$$\operatorname{FFN}(a_l) = \boxed{\operatorname{GELU}}\left(a_lW_1 + b_1\right)W_2 + b_2$$

### Activation Function

![Plot comparing activation functions used in feed-forward layers.](https://cdn.hashnode.com/uploads/covers/66a2992853a702ac0b81f928/73699c03-e11a-42ea-ab41-4502f01ae99f.png align="center")

So far, every FFN we have looked at has the same basic structure.

$$\operatorname{FFN}(x) = \phi(xW_{\text{up}})W_{\text{down}}$$

The input is projected into a larger hidden dimension, passed through an activation function, and then projected back into the model dimension. But that one projection is being asked to do two jobs. It has to produce useful candidate features, and it also has to decide which of those features should stay active.

GLUs separate the two. Instead of computing one projection, we compute two.

$$u = xW_{\text{up}}, \qquad g = xW_{\text{gate}}$$

The first branch, $u$, contains the candidate features. The second branch, $g$, decides how strongly each of them should be allowed through. The two are combined with an elementwise (Hadamard) multiplication, and the result is projected back into the residual-stream dimension.

$$\operatorname{FFN}_{\text{gated}}(x) = \left( xW_{\text{up}} \odot \phi(xW_{\text{gate}}) \right) W_{\text{down}}$$

A useful way to remember this is that the output is content times permission.

$$\boxed{\text{output}=\text{content}\times\text{permission}}$$

This should look familiar if you have studied LSTMs. An LSTM keeps a recurrent memory called the cell state, and uses learned gates to decide what should be forgotten, written, and exposed.

$$c_t = f_t \odot c_{t-1} + i_t \odot \widetilde{c}_t, \qquad h_t = o_t \odot \tanh(c_t)$$

The important part is that every piece of information is multiplied by a gate. The network doesn't just create information, it also separately computes how much of that information should survive. Gated FFNs borrow this same principle.

The original GLU used a sigmoid function for the gate.

$$\operatorname{GLU}(x) = (xW_{\text{up}}+b_{\text{up}}) \odot \sigma(xW_{\text{gate}}+b_{\text{gate}})$$

A sigmoid always lands between 0 and 1, so this branch behaves like a soft valve. When a gate value is close to 0, the matching candidate feature is suppressed, and when it is close to 1, the feature passes through. For one hidden coordinate $j$, it looks like this.

$$h_j = \left(xw_{\text{up},j}\right) \sigma\left(xw_{\text{gate},j}\right)$$

So the two projections can learn different jobs. One detects or constructs a feature, while the other learns when that feature is useful. GLUs were originally introduced [in gated convolutional language models](https://proceedings.mlr.press/v70/dauphin17a.html) as a simplified gating mechanism that is easy to run in parallel.

Let's trace what happens to a single token $x \in \mathbb{R}^{d_{\text{model}}}$ on its way through a gated FFN.

**1\. Construct candidate features.** The up projection $W_{\text{up}} \in \mathbb{R}^{d_{\text{model}}\times d_{\text{ff}}}$ takes the token into the larger hidden dimension.

$$u=xW_{\text{up}}, \qquad u\in\mathbb{R}^{d_{\text{ff}}}$$

**2\. Construct the gates.** The gate projection $W_{\text{gate}}$ has the same shape, so we get one gate value for every feature.

$$g=xW_{\text{gate}}, \qquad g\in\mathbb{R}^{d_{\text{ff}}}$$

**3\. Apply the gate activation.** The choice of $\phi$ here is what decides whether this is a GLU, ReGLU, GEGLU, or SwiGLU.

$$\widehat{g}=\phi(g)$$

**4\. Modulate the candidate features.** Each hidden feature gets its own scaling factor, which depends on the input.

$$h=u\odot\widehat{g}, \qquad h_j=u_j\widehat{g}_j$$

**5\. Project back down.** Finally $W_{\text{down}} \in \mathbb{R}^{d_{\text{ff}}\times d_{\text{model}}}$ brings us back to the model dimension.

$$y=hW_{\text{down}}, \qquad y\in\mathbb{R}^{d_{\text{model}}}$$

For a whole sequence $X\in\mathbb{R}^{T\times d_{\text{model}}}$, the same computation is applied to all $T$ tokens in parallel.

### GLU to ReGLU, GEGLU, and SwiGLU

The sigmoid function is not the only possible gate. [*Shazeer 2020*](https://arxiv.org/pdf/2002.05202) tested several alternatives inside Transformer FFNs and found that gated variants such as GEGLU and SwiGLU could outperform ordinary ReLU or GELU FFNs with a comparable number of parameters. Ignoring biases, these are the main ones.

$$\begin{aligned} \operatorname{GLU}(x) &= \sigma(xW_{\text{gate}}) \odot (xW_{\text{up}}) \\ \operatorname{ReGLU}(x) &= \operatorname{ReLU}(xW_{\text{gate}}) \odot (xW_{\text{up}}) \\ \operatorname{GEGLU}(x) &= \operatorname{GELU}(xW_{\text{gate}}) \odot (xW_{\text{up}}) \\ \operatorname{SwiGLU}(x) &= \operatorname{SiLU}(xW_{\text{gate}}) \odot (xW_{\text{up}}) \end{aligned}$$

They only differ in the function wrapped around the gate. The full SwiGLU FFN is then the following.

$$\boxed{ \operatorname{FFN}_{\text{SwiGLU}}(x) = \left[ \operatorname{SiLU}(xW_{\text{gate}}) \odot (xW_{\text{up}}) \right] W_{\text{down}} }$$

<details data-node-type="hn-details-summary">
<summary>SiLU</summary>
<p>SiLU (also called Swish) multiplies its input by the sigmoid of that same input.</p><latex-preview>\operatorname{SiLU}(z)=z\,\sigma(z), \qquad \sigma(z)=\frac{1}{1+e^{-z}}</latex-preview>
</details>

![Results comparing GLU feed-forward variants, including ReGLU, GEGLU, and SwiGLU.](https://cdn.hashnode.com/uploads/covers/66a2992853a702ac0b81f928/724c977c-d122-4e46-a7f2-1d38a8fe5386.png align="center")

The table above is from [Narang et al. 2021](https://arxiv.org/pdf/2102.11972), who backed up Shazeer's work by comparing different activation functions. The five lowest final losses all belong to GLU variants, with SwiGLU the lowest of them.

There is one catch. A normal FFN has two major weight matrices, $W_{\text{up}}$ and $W_{\text{down}}$, so it has about $2d_{\text{model}}d_{\text{ff}}$ parameters. A gated FFN has a third one, $W_{\text{gate}}$, which brings it to about $3d_{\text{model}}d_{\text{ff}}$ parameters. If we kept the same hidden width, the gated version would be about 50% larger. So for a fair comparison we shrink the hidden dimension until the two match.

$$3d_{\text{model}}d_{\text{ff,gated}} = 2d_{\text{model}}d_{\text{ff,standard}} \quad\Rightarrow\quad d_{\text{ff,gated}} = \frac{2}{3}d_{\text{ff,standard}}$$

The traditional Transformer commonly uses a hidden dimension of $4d_{\text{model}}$, which gives us the size for the gated one.

$$d_{\text{ff,gated}} = \frac{2}{3}(4d_{\text{model}}) = \frac{8}{3}d_{\text{model}} \approx 2.67d_{\text{model}}$$

This is why gated FFNs often have a strange-looking intermediate dimension instead of the clean $4d_{\text{model}}$ used by older Transformers.

### Putting it into the modern Transformer block

Once we combine bias-free projections, RMSNorm, pre-norm, and SwiGLU, the FFN part of a modern Transformer block looks like this.

$$z_l = \operatorname{RMSNorm}(x_l)$$

$$f_l = \left[ \operatorname{SiLU}(z_lW_{\text{gate}}) \odot (z_lW_{\text{up}}) \right] W_{\text{down}}$$

$$x_{l+1} = x_l+f_l$$

Compare that middle line with the GPT-1 FFN we started from.

$$\operatorname{FFN}_{\text{GPT-1}}(x) = \operatorname{GELU}(xW_1+b_1)W_2+b_2$$

## Huff! Next is Serial vs Parallel layers

We have already done so much. But there is another assumption hiding inside the Transformer block, which is that attention must finish before the FFN can begin. A normal pre-norm block arranges the two serially, as we all know.

$$\widetilde{x}_l = x_l + \operatorname{Attention} \left( \operatorname{Norm}(x_l) \right)$$

$$x_{l+1} = \widetilde{x}_l + \operatorname{FFN} \left( \operatorname{Norm}(\widetilde{x}_l) \right)$$

The important detail is that the FFN does not see the original $x_l$. It sees the version that attention has already modified. Writing the complete block in one line makes this easier to spot.

$$x_{l+1} = x_l + \operatorname{Attention} \left( \operatorname{Norm}(x_l) \right) + \operatorname{FFN} \left( \operatorname{Norm} \left[ x_l + \operatorname{Attention} \left( \operatorname{Norm}(x_l) \right) \right] \right)$$

The FFN's input contains the result of attention, so naturally it can't begin until attention has finished. Conceptually, this arrangement makes sense. We can roughly think of attention as tokens talking to each other, and of the FFN as each token thinking about what it just heard.

### Parallel formulation

The folks behind GPT-J introduced a layout where attention and the FFN receive the same input instead of being placed one after another. GPT-NeoX-20B later used nearly the same organization, and PaLM also adopted parallel blocks.

We normalize the residual stream once, send the same $n_l$ into both attention and the FFN, and add both updates back to the stream.

$$n_l = \operatorname{Norm}(x_l), \qquad a_l = \operatorname{Attention}(n_l), \qquad f_l = \operatorname{FFN}(n_l)$$

$$\boxed{ x_{l+1} = x_l+a_l+f_l }$$

Written out in full, there is no longer any attention inside the FFN's input.

$$x_{l+1} = x_l + \operatorname{Attention} \left( \operatorname{Norm}(x_l) \right) + \operatorname{FFN} \left( \operatorname{Norm}(x_l) \right)$$

Here is an illustration.

![Transformer block diagram with attention and feed-forward branches computed in parallel from a normalized input.](https://cdn.hashnode.com/uploads/covers/66a2992853a702ac0b81f928/c6d9cd02-b34b-464e-8a4a-70fc8618258d.png align="center")

[PaLM](https://arxiv.org/abs/2204.02311) reported roughly 15% faster training at large scale from this change, and the [GPT-NeoX paper](https://arxiv.org/abs/2204.06745) mentions the same 15% for the codebase behind GPT-J.

The cost in quality also looks small once the model is big enough. PaLM's authors saw a slight degradation at 8B parameters but none at 62B, and therefore used parallel layers in their 540B model. Large models seem able to make up for the fact that the FFN no longer sees the current block's attention output right away.

## Positional Information, From Absolute Embeddings to RoPE

Self-attention has no built-in understanding of order. If you shuffle the tokens a query is looking at, its output doesn't change. So the position has to come from somewhere else.

### Let's first revisit absolute positional encodings

The original Transformer used fixed sinusoidal positional encodings. For a token at position $pos$, the positional vector is generated like this.

$$PE_{(pos,2i)} = \sin\left( \frac{pos}{10000^{2i/d_{\text{model}}}} \right)$$

$$PE_{(pos,2i+1)} = \cos\left( \frac{pos}{10000^{2i/d_{\text{model}}}} \right)$$

Each pair of dimensions uses a different frequency, so some dimensions change rapidly with position and others change much more slowly. The positional vector is then added directly to the token embedding.

$$h_{pos} = e_{\text{token}} + PE_{pos}$$

GPT-1, GPT-2, and GPT-3 replaced the fixed sinusoidal vectors with learned ones, where $p_i$ is a trainable vector for position $i$.

$$h_i=e_i+p_i$$

### Relative positional information

In both of these, the model knows that a token is at position 8, but what usually matters is how far apart two tokens are. Suppose the query token is at position $i$ and it is attending to a key token at position $j$. The relationship we care about is $r=j-i$. If $i=8$ and $j=5$, then $r=-3$, which means the key lies three positions before the query.

A relative-position attention mechanism ([Shaw et al. 2018](https://arxiv.org/abs/1803.02155)) learns a representation $a^K_{j-i}$ for this distance and adds it to the key when computing the attention score.

$$e_{ij} = \frac{ q_i^\top \left( k_j+a^K_{j-i} \right) }{ \sqrt{d_k} }$$

If you expand the dot product, the score now contains two pieces.

$$\underbrace{q_i^\top k_j}_{\text{content compatibility}} + \underbrace{q_i^\top a^K_{j-i}}_{\text{relative-position compatibility}}$$

RoPE takes a third approach.

### Rotary Position Embeddings

Rotary Position Embeddings, or **RoPE** ([Su et al. 2021](https://arxiv.org/abs/2104.09864)), don't add anything to the token embedding. Instead, RoPE rotates the query and key vectors according to their positions. A query at position $m$ is rotated according to $m$, and a key at position $n$ is rotated according to $n$. When the two are compared, their dot product depends only on the difference between the rotations, which is $n-m$. It will be clearer in a second.

### Begin with ordinary attention

For the token at position $m$ we construct a query, and for the token at position $n$ we construct a key.

$$q_m=x_mW_Q, \qquad k_n=x_nW_K$$

Ordinary attention compares them with the dot product $q_m^\top k_n$. RoPE rotates both of them just before this step.

$$\widetilde q_m=R_mq_m, \qquad \widetilde k_n=R_nk_n$$

Here $R_m$ and $R_n$ are rotation matrices that depend on the position. Before going to many dimensions, let's understand what rotation means in two.

<details data-node-type="hn-details-summary">
<summary>How does multiplying by a rotation matrix rotate a vector?</summary>
<p>This is a quick revision from high school. Take a two-dimensional vector and the rotation matrix for an angle theta.</p><latex-preview>v= \begin{bmatrix} a\\ b \end{bmatrix}, \qquad R(\theta)= \begin{bmatrix} \cos\theta &amp; -\sin\theta \\ \sin\theta &amp; \cos\theta \end{bmatrix}</latex-preview><p>Multiplying the two gives us a new vector.</p><latex-preview>R(\theta)v = \begin{bmatrix} a\cos\theta-b\sin\theta\\ a\sin\theta+b\cos\theta \end{bmatrix}</latex-preview><p>To see why this is a rotation, write the original vector using its magnitude r and direction alpha, and put that into the result above.</p><latex-preview>v=r\begin{bmatrix}\cos\alpha \cr \sin\alpha\end{bmatrix}</latex-preview><latex-preview>R(\theta)v=r\begin{bmatrix}\cos\alpha\cos\theta-\sin\alpha\sin\theta \cr \cos\alpha\sin\theta+\sin\alpha\cos\theta\end{bmatrix}</latex-preview><p>The two rows are exactly the angle-addition identities for cosine and sine, so this simplifies nicely.</p><latex-preview>R(\theta)v=r\begin{bmatrix}\cos(\alpha+\theta)\cr\sin(\alpha+\theta)\end{bmatrix}</latex-preview><p>The original vector pointed in direction alpha, and the new one points in direction alpha + theta. So multiplying by the rotation matrix turns the vector by exactly theta. Its length stays the same, because the cross terms cancel when you square and add.</p><latex-preview>\left(a\cos\theta-b\sin\theta\right)^2+\left(a\sin\theta+b\cos\theta\right)^2=a^2+b^2</latex-preview><img alt="Geometry diagram of a vector rotated by an angle while preserving its length." class="rounded-lg max-w-full h-auto" src="https://cdn.hashnode.com/uploads/covers/66a2992853a702ac0b81f928/7d5d107f-a2f4-4a43-b472-130d7b05d1a6.png" isuploading="false" align="center">
</details>

### Make the rotation depend on position

Choose a rotational frequency $\theta$. A query at position $m$ is rotated by $m\theta$, and a key at position $n$ is rotated by $n\theta$.

$$\widetilde q_m = R(m\theta)q_m, \qquad \widetilde k_n = R(n\theta)k_n$$

So position 0 isn't rotated at all, position 1 is rotated by $\theta$, position 2 by $2\theta$, and so on. Each position ends up with a different orientation.

![Diagram showing rotary position embeddings applying different rotations at successive token positions.](https://cdn.hashnode.com/uploads/covers/66a2992853a702ac0b81f928/b7eb7b4f-67cb-4364-93f6-f68538784ff4.png align="center")

### Compare two rotated vectors

Attention now takes the dot product between the rotated query and the rotated key. Substitute their definitions and move the transpose inside.

$$\widetilde q_m^\top\widetilde k_n = \left( R(m\theta)q_m \right)^\top \left( R(n\theta)k_n \right) = q_m^\top R(m\theta)^\top R(n\theta) k_n$$

We need two facts about rotation matrices. Transposing one is the same as rotating backwards, and doing two rotations in a row adds up their angles.

$$R(\phi)^\top = R(-\phi), \qquad R(\alpha)R(\beta) = R(\alpha+\beta)$$

With these, the two matrices in the middle collapse into one.

$$R(m\theta)^\top R(n\theta) = R(-m\theta)R(n\theta) = R((n-m)\theta)$$

That leaves us with the central equation of RoPE.

$$\boxed{ \widetilde q_m^\top\widetilde k_n = q_m^\top R((n-m)\theta) k_n }$$

The query was rotated using its absolute position $m$, and the key was rotated using its absolute position $n$. But once the dot product is taken, the positional effect depends only on $n-m$, which is their relative distance.

### Geometric intuition

Suppose the original query points at an angle $\alpha$ and the original key points at an angle $\beta$. After applying RoPE, the query points at $\alpha+m\theta$ and the key at $\beta+n\theta$. The angle between them becomes the following.

$$(\beta+n\theta)-(\alpha+m\theta) = \underbrace{(\beta-\alpha)}_{\text{content}}+\underbrace{(n-m)\theta}_{\text{relative position}}$$

The first term is the original content relationship and the second is the relative position. So RoPE doesn't calculate a content score and a separate positional score. It changes the geometry of the query and key so that the dot product itself becomes position-aware.

### 2 dimensions examples to a full attention head

Everything so far happened in only two dimensions, but an actual query or key vector inside an attention head is much larger. Let's take $d_h=128$, so each query vector has 128 dimensions.

$$q_m= \begin{bmatrix} q_0 & q_1 & q_2 & q_3 & \cdots & q_{126} & q_{127} \end{bmatrix}^\top$$

We obviously can't picture a rotation in 128-dimensional space. RoPE gets around this by splitting the vector into neighbouring pairs, and treating each pair as its own two-dimensional vector. That gives us 64 separate planes.

$$(q_0,q_1),\quad (q_2,q_3),\quad (q_4,q_5),\quad \ldots,\quad (q_{126},q_{127})$$

RoPE then rotates every pair independently. This is what happens to pair $j$ at position $m$.

$$\begin{bmatrix} q'_{2j}\\ q'_{2j+1} \end{bmatrix} = \begin{bmatrix} \cos(m\theta_j) & -\sin(m\theta_j)\\ \sin(m\theta_j) & \cos(m\theta_j) \end{bmatrix} \begin{bmatrix} q_{2j}\\ q_{2j+1} \end{bmatrix}$$

Written out as two ordinary equations, it is just four multiplications and two additions.

$$\begin{aligned} q'_{2j} &= q_{2j}\cos(m\theta_j) - q_{2j+1}\sin(m\theta_j) \\ q'_{2j+1} &= q_{2j}\sin(m\theta_j) + q_{2j+1}\cos(m\theta_j) \end{aligned}$$

The key vector is rotated in exactly the same way, except that it uses the key's own position $n$.

### Every pair uses a different frequency

RoPE does not rotate all 64 pairs at the same speed. Each pair $j$ gets its own frequency.

$$\theta_j = 10000^{-2j/d_h}, \qquad j=0,1,\ldots,\frac{d_h}{2}-1$$

At position $m$, the first pair $(q_0,q_1)$ is rotated by $m\theta_0$, the second pair by $m\theta_1$, and so on. The first pairs turn quickly as the token position changes, while the later ones turn much more slowly. It's a bit like the hands of a clock. The fast ones tell nearby positions apart, and the slow ones keep track of long distances.

### A smaller four-dimensional worked example

Suppose we have a four-dimensional query. RoPE divides it into two pairs, rotates the first one using $\theta_0$, and the second one using $\theta_1$.

$$\begin{bmatrix} q'_0\\ q'_1 \end{bmatrix} = R(m\theta_0) \begin{bmatrix} q_0\\ q_1 \end{bmatrix}, \qquad \begin{bmatrix} q'_2\\ q'_3 \end{bmatrix} = R(m\theta_1) \begin{bmatrix} q_2\\ q_3 \end{bmatrix}$$

Stacking the four numbers back together gives us the rotated query. For a longer vector, we can collect all of these small rotations into one large block-diagonal matrix, where each block is the two-dimensional rotation we have been using.

$$R_m= \begin{bmatrix} R(m\theta_0) & 0 & 0 & \cdots\\ 0 & R(m\theta_1) & 0 & \cdots\\ 0 & 0 & R(m\theta_2) & \cdots\\ \vdots & \vdots & \vdots & \ddots \end{bmatrix}$$

This is the same $R_m$ we started with. Nobody builds this matrix in practice, since it is almost entirely zeros. The two short equations from before are all you need.

## Multi-Query and Grouped-Query Attention

As we know, Multi-head attention gives every head its own query, key, and value projections. This lets different heads search for and retrieve different kinds of information. However, this design becomes expensive when we generate text one token at a time.

At every Transformer layer, the keys and values of previous tokens are stored in the KV cache. In ordinary MHA, every head adds a separate key and value vector for every token. As the context grows, reading this cache over and over becomes a major memory-bandwidth bottleneck. Multi-Query Attention and Grouped-Query Attention change how many key and value heads there are to reduce this cost.

<details data-node-type="hn-details-summary">
<summary>Quick revision of prefill, decode, and the KV cache</summary>
<p>During the prefill phase, the complete prompt is already available, so all prompt tokens can be processed together using large matrix multiplications.</p><latex-preview>Q=XW_Q,\qquad K=XW_K,\qquad V=XW_V</latex-preview><p>The model is still causal, so a token cannot attend to future tokens, but all known prompt positions can be evaluated in parallel. After prefill, generation enters the decode phase, where the model produces one token at a time.</p><latex-preview>x_{n+1}\rightarrow x_{n+2}\rightarrow x_{n+3}\rightarrow\cdots</latex-preview><p>Without caching, the model would have to rebuild the keys and values of all previous tokens at every step. The KV cache avoids this by storing them at every attention layer. When a new token reaches a layer, the model only calculates the query, key and value for that one token, and appends the key and value to the cache.</p><latex-preview>q_t=x_tW_Q, \qquad K_{\text{cache}} \leftarrow [K_{\text{cache}};x_tW_K], \qquad V_{\text{cache}} \leftarrow [V_{\text{cache}};x_tW_V]</latex-preview><p>The new query then attends over all cached positions.</p><latex-preview>o_t= \operatorname{Softmax} \left( \frac{ q_tK_{\text{cache}}^\top }{ \sqrt{d_h} } \right) V_{\text{cache}}</latex-preview><p>Queries are not cached because an old query is never needed again. Future tokens produce their own queries and reuse the previous keys and values. The approximate cache size depends on the batch size B, the number of layers L, the context length T, the number of KV heads and the dimension of each head.</p><latex-preview>\text{KV-cache bytes} = 2BLTH_{KV}d_h \times \text{bytes per element}</latex-preview>
</details>

### Decoding is memory-bound

KV caching removes a large amount of repeated computation, but it introduces a different problem. The growing cache has to be read from GPU memory again and again.

During prefill, attention is made of large matrix multiplications, where each loaded value is reused across many operations. That's the kind of work GPUs are made for. During decoding there is only one new query per sequence, and it must be compared with all $t$ cached keys, which is closer to multiplying a vector by a matrix.

$$(1\times d_h)(d_h\times t)$$

A large cache is loaded, but each element takes part in very few operations. We saw the same idea with normalization, and it has a name. Arithmetic intensity measures how much computation is done for every unit of data moved from memory.

$$\text{Arithmetic intensity} = \frac{ \text{arithmetic operations} }{ \text{memory movement} }$$

High arithmetic intensity means the GPU does a lot of calculations with every value it loads. Low arithmetic intensity means its compute units spend more time waiting for data, and decoding is firmly in the second group.

### A rough arithmetic-intensity model

Let's put rough numbers on this, following [Shazeer 2019](https://arxiv.org/abs/1911.02150), the paper that introduced Multi-Query Attention. It ignores constant factors and implementation details, but it captures why MQA and GQA exist. We'll use these symbols.

| Symbol | Meaning |
| --- | --- |
| $b$ | batch size |
| $n$ | number of decoding steps |
| $d$ | model dimension |
| $H$ | number of query heads |
| $d_h$ | dimension of one head, usually $d/H$ |

Across $n$ decoding steps, the projections and feed-forward layers perform roughly $O(bnd^2)$ arithmetic operations. For ordinary multi-head attention, this is roughly how much memory gets moved.

$$O(bn^2d+nd^2)$$

The two terms come from different places. The first one, $bn^2d$, comes from reading the KV cache. At decoding step $t$ the model reads about $t$ cached positions, each with a total width proportional to $d$, so that step costs $O(btd)$. Adding this up over all steps gives us $bd(1+2+\cdots+n)$, which is $O(bn^2d)$. The cache itself only grows linearly with sequence length. The square appears because we read the whole growing cache at every step.

The second term, $nd^2$, comes from loading the model's weights at every step. The whole batch shares those weights, which is why there is no $b$ in it.

Dividing the operations by the memory movement gives us the arithmetic intensity.

$$\text{AI}_{\text{MHA}} \sim \frac{ bnd^2 }{ bn^2d+nd^2 } = O \left( \left( \frac{n}{d} + \frac{1}{b} \right)^{-1} \right)$$

This one expression explains a lot about decoding. As the context $n$ gets longer, $n/d$ grows and the intensity drops. As the batch $b$ gets bigger, $1/b$ shrinks and the intensity goes up, because the weights are reused more. But interactive serving can't always rely on large batches, and the context length is usually decided by the application. That leaves the KV cache itself as the thing to fix.

Here is an AI-generated image to illustrate.

![AI-generated illustration of memory bandwidth and the key-value cache during language-model inference.](https://cdn.hashnode.com/uploads/covers/66a2992853a702ac0b81f928/082677df-ce04-46a5-9705-9174090c450f.png align="center")

### Ordinary Multi-Head Attention

In ordinary Multi-Head Attention, every head has its own three projections and computes its own output.

$$Q_h=XW_Q^{(h)}, \qquad K_h=XW_K^{(h)}, \qquad V_h=XW_V^{(h)}$$

$$O_h= \operatorname{Softmax} \left( \frac{ Q_hK_h^\top }{ \sqrt{d_h} } \right) V_h$$

The head outputs are concatenated and projected back into the residual-stream dimension.

$$O= \operatorname{Concat} (O_1,O_2,\ldots,O_H)W_O$$

So there are as many key and value heads as there are query heads. If a model has 32 heads, every token adds 32 key vectors and 32 value vectors to the cache at every layer. Each head gets its own space to work in, but the KV cache grows with the full number of heads.

### Multi-Query Attention

Multi-Query Attention keeps all the query heads but gives them one shared key head and one shared value head. With 32 query heads, that means $H_Q=32$ and $H_{KV}=1$.

$$O_h= \operatorname{Softmax} \left( \frac{ Q_hK_{\text{shared}}^\top }{ \sqrt{d_h} } \right) V_{\text{shared}}$$

These are still 32 different heads, they just look things up in the same library of keys and values. Sharing doesn't force them to produce the same output, because each head still has its own query projection. Two heads with different queries get different scores against the same keys, so they end up with different attention patterns and pull out different mixtures of the same values.

### Reduction in memory movement by MQA

In ordinary MHA, the cached keys of all heads together have a width of $Hd_h=d$, and the same is true for the values. In MQA only one head of each is cached, so the width is $d_h=d/H$. The KV-cache traffic drops by a factor of $H$.

$$bn^2d \quad\longrightarrow\quad bn^2\frac{d}{H}$$

With 32 query heads, that is 32 times less cache traffic. Here is the full memory movement for MQA.

$$O \left( bnd + bn^2d_h + nd^2 \right)$$

The middle term is the single shared KV head being read at every step, and the last one is the model weights again. The first term, $bnd$, covers the other values that still have to move during decoding. It was there in MHA too, but it was too small to matter next to $bn^2d$. The arithmetic stays at about $O(bnd^2)$, so we can divide again.

$$\boxed{ \text{AI}_{\text{MQA}} \sim \frac{ bnd^2 }{ bnd+bn^2d_h+nd^2 } = O \left( \left( \frac{1}{d} + \frac{n}{dH} + \frac{1}{b} \right)^{-1} \right) }$$

The part that grows with context length went from $n/d$ to $n/(dH)$. That is the whole trick.

### Grouped-Query Attention

Grouped-Query Attention (a recent and easy to understand extension of MQA) uses more than one KV head, but fewer KV heads than query heads, so you can choose where to land between the two.

Suppose $H_Q=32$ and $H_{KV}=8$. The 32 query heads are divided into eight groups of four, and each group shares one KV head. If $g(h)$ is the group that query head $h$ belongs to, its output looks like this.

$$O_h= \operatorname{Softmax} \left( \frac{ Q_hK_{g(h)}^\top }{ \sqrt{d_h} } \right) V_{g(h)}$$

The query heads inside one group still have different query projections, so they still produce different attention patterns. They only share the keys and values they are searching through.

### Cache and bandwidth trade-off

With $H_{KV}$ key-value heads, the cached width per token is $H_{KV}d_h$ instead of $H_Qd_h$. So the size of the cache compared to ordinary MHA is just the ratio of the two.

$$\boxed{ \frac{ \text{GQA cache} }{ \text{MHA cache} } = \frac{H_{KV}}{H_Q} }$$

Here is what that looks like for 32 query heads.

| Query heads | KV heads | Architecture | Queries per KV head | KV cache relative to MHA |
| --- | --- | --- | --- | --- |
| 32 | 32 | MHA | 1 | 1 |
| 32 | 16 | GQA | 2 | 1/2 |
| 32 | 8 | GQA | 4 | 1/4 |
| 32 | 4 | GQA | 8 | 1/8 |
| 32 | 1 | MQA | 32 | 1/32 |

The cache traffic shrinks by the same ratio, which gives us one expression that covers all three designs.

$$\boxed{ \text{AI} = O \left( \left( \frac{1}{d} + \frac{nH_{KV}}{dH_Q} + \frac{1}{b} \right)^{-1} \right) }$$

So GQA turns the number of KV heads into a knob. Turning $H_{KV}$ up gives the model more independent keys and values to work with, but the cache gets bigger and more data has to move on every decoding step. Turning it down makes more query heads share the same keys and values, which costs a little flexibility and makes decoding cheaper and faster.

![Diagram comparing separate key-value heads in MHA with shared heads in MQA and grouped heads in GQA.](https://cdn.hashnode.com/uploads/covers/66a2992853a702ac0b81f928/2bc5a7bf-419a-4a23-a38b-454a6b65278e.png align="center")

MQA can hurt quality, but GQA is close to the best of both worlds. You can see it in this plot from [Ainslie et al. 2023](https://arxiv.org/pdf/2305.13245), where GQA lands almost as high as full MHA while taking about a fifth of the time per sample.

![Graph from the GQA study comparing quality and inference trade-offs for attention-head sharing.](https://cdn.hashnode.com/uploads/covers/66a2992853a702ac0b81f928/f71768b4-4dc6-46d3-842d-cb055ce73967.png align="center")

We've discussed too much today. Let's conclude.

## So, what actually changed?

We started with a GPT-1-style decoder-only Transformer, which still had most of the internal design choices of the original 2017 architecture. It used post-norm blocks, full LayerNorm, bias terms throughout its projections, a GELU-based FFN, serial attention and feed-forward sublayers, learned absolute positional embeddings, and ordinary Multi-Head Attention. Over time, almost every one of these was reconsidered.

Post-norm became pre-norm, so that the residual stream could give gradients a cleaner path through deep networks. Some architectures also added a second normalization after the sublayer, which is the sandwich or double norm. LayerNorm was often replaced by RMSNorm, which drops the mean subtraction and the bias, keeps the control over scale that seemed to matter most, and does less memory-bound work. Bias terms were removed from many other linear projections too, since they added little at scale and were reported to make some large training runs less stable.

The plain GELU FFN was replaced by gated variants such as SwiGLU. Instead of asking one projection to both build features and decide which ones survive, a gated FFN splits this into a content branch and a gate branch. The idea that attention must always finish before the FFN begins was relaxed as well. Parallel blocks let both work on the same normalized input at the same time, which makes better use of the hardware.

Absolute positional embeddings gave way to mechanisms like RoPE, which rotates queries and keys so that their dot product naturally depends on relative position. And Multi-Head Attention was reworked for efficient decoding, with MQA sharing one key-value head across all query heads and GQA offering an adjustable middle ground.

It's also important not to treat this as one universal architecture. Not every modern model uses every optimization discussed here. Some keep serial blocks, some use full MHA, some use GQA, and some add extra normalization or other positional mechanisms. Modern Transformer design is better understood as a collection of tested trade-offs than as one final standardized block.

### What We Can and Cannot Know

Most of what I covered here comes from research papers, technical reports, and code released for open-weight models. But the public record almost certainly lags behind the frontier labs. By the time an architectural choice appears in a paper, those labs may already have tested, modified, or abandoned it internally.

So we are studying the best architecture that has been made visible to us, not necessarily the most advanced one being trained behind closed doors. Frontier labs rarely say enough about their newest models for us to work out their normalization choices, attention patterns, positional methods, or training tricks with confidence.

### Where to Go Next

The Transformer block is only one part of building a modern language model. Several topics deserve their own post, including QK normalization, z-loss, long-context RoPE extensions, sliding-window and hybrid attention, Mixture-of-Experts layers, KV-cache quantization, FlashAttention, speculative decoding, initialization and residual scaling, and carrying hyperparameters across model sizes. Trying to fit all of them here would turn this article into an entire course.

## Conclusion

There is no single final modern Transformer. There is a family of architectures built from carefully chosen compromises between training stability, model quality, hardware efficiency, memory usage, and inference speed. This blog was long as always.

Feel free to connect with me on [X](https://x.com/rishi2220) or [LinkedIn](https://www.linkedin.com/in/rishi-ahuja-b1a224310/). Your thoughts and feedback are always appreciated!
