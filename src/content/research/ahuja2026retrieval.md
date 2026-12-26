---
title: "Retrieval Mechanisms Surpass Long-Context Scaling in Time Series Forecasting"
short_name: "Temporal Retrieval"
cover: "sand"
blurb: "Selective retrieval for time-series forecasting beyond long-context scaling."
description: "Published at the ICLR 2026 TSALM Workshop. A paper arguing that selective retrieval beats brute-force long context in time-series forecasting."
tldr: "On ETTh1, extending PatchTST’s input from 720 to 3,000 steps raises its error by 68%. Retrieval with a 720-step window reaches the lowest error (MSE 0.379, against 0.385 for PatchTST with the same window) for a fraction of the long window’s training time."
abstract: "Time Series Foundation Models (TSFMs) have borrowed the long context paradigm from natural language processing under the premise that feeding more history into the model improves forecast quality. But in stochastic domains, distant history is often just high-frequency noise, not signal. Hence, the proposed work tests whether this premise actually holds by running continuous context architectures (PatchTST included) through the ETTh1 benchmark. The obtained results contradict the premise: an inverse scaling law shows up clearly, with forecasting error rising as context gets longer. A 3,000-step window causes performance to drop by over 68%, evidence that attention mechanisms are poor at ignoring irrelevant historical volatility. Retrieval-Augmented Forecasting (RAFT) is evaluated as an alternative. RAFT achieves a mean squared error (MSE) of 0.379 with a fixed 720-step window and selective retrieval, outperforming both long-context configurations and zero-shot foundation models (Chronos, Moirai) despite requiring far less computation. In addition, the retrieval step injects only the most relevant historical segments as dynamic exogenous variables, which gives the model a context-informed inductive bias it cannot build on its own from raw sequences. Therefore, foundation models going forward need to shift architecturally toward selective retrieval."
takeaway: "For noisy time series, retrieving the few past segments that matter can work better than giving a model a longer history."
figure:
  kind: dots
  row_label: Model
  series: ["720 steps", "3,000 steps"]
  decimals: 3
  ticks: [0.2, 0.4, 0.6, 0.8, 1.0, 1.2, 1.4]
  rows:
    - { label: "Vanilla Transformer", values: [0.441, 1.323] }
    - { label: "PatchTST", values: [0.385, 0.647] }
    - { label: "RAFT, with retrieval", values: [0.379, null] }
  caption: "Test error on ETTh1 with a short and a long input window (MSE, lower is better). RAFT, from Han et al. (2025), keeps the short window and retrieves similar segments from earlier history."
findings:
  - title: "A longer window made forecasts worse on every dataset"
    text: "Under the same training schedule, extending PatchTST’s input from 720 to 3,000 steps raised its error by 68% on ETTh1, 73% on ETTh2, and 277% on Exchange Rate. The model’s attention became almost uniform at the longest window, which suggests that it could not tell useful history from noise."
    figure:
      kind: table
      columns: ["Dataset", "Model", "720 steps", "3,000 steps", "Change"]
      rows:
        - ["ETTh1", "PatchTST", "0.385", "0.647", "+68%"]
        - ["ETTh2", "PatchTST", "0.307", "0.533", "+73%"]
        - ["Exchange Rate", "PatchTST", "0.093", "0.350", "+277%"]
        - ["ETTh1", "Vanilla Transformer", "0.441", "1.323", "+200%"]
      caption: "Test error (MSE) for 96-step forecasts with a short and a long input window."
  - title: "Retrieval helps most at longer horizons"
    text: "For forecasts 96 steps ahead, retrieval and PatchTST are almost level when both use the short window, at 0.379 and 0.385. The difference is clearer for forecasts 336 and 720 steps ahead."
    figure:
      kind: dots
      row_label: "Forecast horizon"
      series: ["PatchTST", "RAFT"]
      decimals: 3
      ticks: [0.35, 0.4, 0.45, 0.5, 0.55]
      rows:
        - { label: "96 steps", values: [0.385, 0.379] }
        - { label: "336 steps", values: [0.503, 0.438] }
        - { label: "720 steps", values: [0.517, 0.474] }
      caption: "Test error on ETTh1 with the same 720-step input window (MSE, lower is better)."
  - title: "Retrieval is also cheaper to train"
    text: "RAFT trained in about two minutes, close to PatchTST with the same window. PatchTST with the long window took 18 minutes and the vanilla Transformer 83, and both were less accurate."
    figure:
      kind: table
      columns: ["Model", "Input window", "Error (MSE)", "Training time (min)"]
      rows:
        - ["RAFT", "720", "0.379", "2.13"]
        - ["PatchTST", "720", "0.385", "2.90"]
        - ["PatchTST", "3,000", "0.647", "18.33"]
        - ["Vanilla Transformer", "720", "0.441", "7.42"]
        - ["Vanilla Transformer", "1,440", "0.484", "22.00"]
        - ["Vanilla Transformer", "3,000", "1.323", "83.47"]
      caption: "Accuracy and training time on ETTh1 for 96-step forecasts, measured on a single GPU."
limitations: "The size of the effect depends on training. With a longer schedule, PatchTST reaches 0.426 at 3,000 steps, which narrows the loss from the long window to about 8%, although RAFT stays ahead. We used three datasets and one random seed, so series with strong trends or seasons remain open."
venue: "ICLR 2026 · TSALM Workshop"
proceedings: "ICLR 2026"
status: "published"
sort_date: 2026-03-02
published_date: 2026-03-02
page_updated: 2026-12-26
authors:
  - name: "Rishi Ahuja"
    email: "rishia.it.24@nitj.ac.in"
    is_me: true
    profile: "https://openreview.net/profile?id=~Rishi_Ahuja1"
    affiliations: [1]
  - name: "Kumar Prateek"
    email: "kumarprateek@nitj.ac.in"
    profile: "https://openreview.net/profile?id=~Kumar_Prateek1"
    affiliations: [1]
  - name: "Simranjit Singh"
    email: "singhsimranjit@nitj.ac.in"
    is_corresponding: true
    profile: "https://openreview.net/profile?id=~Simranjit_Singh4"
    affiliations: [1]
  - name: "Vijay Kumar"
    email: "vijayk@nitj.ac.in"
    profile: "https://openreview.net/profile?id=~Dr_Vijay_Kumar1"
    affiliations: [1]
affiliations:
  - id: 1
    name: "Department of Information Technology, National Institute of Technology Jalandhar"
award: "Awarded ICLR 2026 grant"
award_amount: "$2,025"
event:
  announcement: "Recently presented this work as an ICLR 2026 TSALM Workshop poster. Awarded an ICLR 2026 grant."
  label: "Presented poster at"
  venue: "ICLR 2026 Workshop (TSALM)"
  location: "Rio de Janeiro, Brazil"
  start_date: "2026-04-26"
  end_date: "2026-04-27"
  url: "https://iclr.cc/Conferences/2026"
  verified_links:
    - label: "ICLR 2026 venue"
      url: "https://iclr.cc/Conferences/2026"
    - label: "workshop dates"
      url: "https://iclr.cc/Conferences/2026/Dates"
    - label: "paper forum"
      url: "https://openreview.net/forum?id=Qj96MlCmZw"
links:
  - label: "OpenReview"
    url: "https://openreview.net/forum?id=Qj96MlCmZw"
    primary: true
  - label: "PDF"
    url: "https://arxiv.org/pdf/2605.08217"
  - label: "arXiv"
    url: "https://arxiv.org/abs/2605.08217"
  - label: "Poster"
    url: "https://artifacts.rishia.in/research/ahuja2026retrieval/poster.pdf"
  - label: "Code & Data"
    url: "https://github.com/RishiAhuja/ahuja2026retrieval"
  - label: "ICLR Virtual"
    url: "https://iclr.cc/virtual/2026/10013856"
  - label: "TSALM Workshop"
    url: "https://tsalm-workshop.github.io/"
bibtex: |
  @inproceedings{
    ahuja2026retrieval,
    title={Retrieval Mechanisms Surpass Long-Context Scaling in Time Series Forecasting},
    author={Rishi Ahuja and Kumar Prateek and Simranjit Singh and Dr Vijay Kumar},
    booktitle={1st ICLR Workshop on Time Series in the Age of Large Models},
    year={2026},
    url={https://openreview.net/forum?id=Qj96MlCmZw}
  }
primary_url: "https://openreview.net/forum?id=Qj96MlCmZw"
same_as:
  - "https://arxiv.org/abs/2605.08217"
  - "https://openreview.net/forum?id=Qj96MlCmZw"
  - "https://iclr.cc/virtual/2026/10013856"
  - "https://github.com/RishiAhuja/ahuja2026retrieval"
---
