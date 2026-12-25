---
title: "ICFD-31k: A Large-Scale Dataset and Benchmark for Real-Time Conversational Fraud Detection"
short_name: "ICFD-31k"
cover: "blue"
blurb: "A large-scale benchmark for real-time conversational fraud detection."
description: "Published at IJCAI–ECAI 2026 (AI and Social Good). A large-scale Indian bilingual fraud-call benchmark with streaming labels and rationales."
tldr: "ICFD-31k introduces 31,000+ Indian English/Hinglish fraud-call transcripts with chunk-level streaming labels and slow-thinking rationales, plus RoBERTa baselines that reach 99.40 F1 in-domain and 92.97 F1 on unseen scam types."
abstract: "The proliferation of sophisticated telephone scams poses a significant societal and economic threat, impacting diverse linguistic contexts in a country like India. Furthermore, the lack of large-scale, publicly available datasets remains a critical barrier impacting research on robust, real-time countermeasures. In view of this, the proposed work introduces ICFD-31k, the first Indian Conversational Fraud Dataset, representing a new benchmark containing over 31,000 realistic conversational transcripts. ICFD-31k comprises systematically generated content, covering 10 distinct fraud umbrellas spanning from financial impersonation to job scams. ICFD-31k transcripts feature rich annotations comprising a final verdict, chunk-level streaming labels, and detailed “slow-thinking” rationales. In addition, the human-in-the-loop evaluation supports the ICFD-31k’s quality, achieving a mean pairwise Cohen’s Kappa of 0.534, indicating moderate inter-annotator agreement. Furthermore, the proposed work introduces two fine-tuned models based on RoBERTa: M1 for non-streaming data and M2 for streaming data. The comprehensive experiments with strong baselines (M1, M2) further demonstrate the ICFD-31k’s utility. The code and reproducibility materials are available at https://github.com/SPELLAILab/ICFD-31k."
takeaway: "A fine-tuned model nearly solves fraud calls of a familiar kind, but it loses accuracy when the type of scam is new."
figure:
  kind: steps
  steps:
    - { title: "Scenarios", text: "Ten categories of fraud with over 300 scenarios, ten agent personas, and ten customer personas" }
    - { title: "Prompts", text: "Each combination is set in an Indian context, in English and Hinglish, with policy rules" }
    - { title: "Calls", text: "Llama 3.3 70B writes 31,000 conversations" }
    - { title: "Labels", text: "A verdict for the whole call, one about every three seconds, and a written rationale" }
  caption: "How ICFD-31k is built. The calls are synthetic because recordings of real victims are sensitive and hard to share."
findings:
  - title: "New kinds of fraud are harder to detect"
    text: "A RoBERTa model trained on ten categories of fraud reaches an F1 score of 99.40 on new calls from those categories. On five categories it never saw, it reaches 92.97. We read the first number as an upper bound on synthetic data, and not as evidence that the problem is solved."
    figure:
      kind: dots
      row_label: "Type of fraud"
      series: ["F1 (%)"]
      decimals: 2
      ticks: [85, 90, 95, 100]
      rows:
        - { label: "Ten familiar categories", values: [99.40] }
        - { label: "Charity scams", values: [96.73] }
        - { label: "Tax impersonation", values: [93.01] }
        - { label: "Cryptocurrency", values: [92.46] }
        - { label: "Romance scams", values: [91.76] }
        - { label: "Investment fraud", values: [91.67] }
      caption: "F1 score of the fine-tuned RoBERTa model on familiar categories and on five unseen ones. The scale starts at 85%."
  - title: "Fraud can be flagged while the call is still going"
    text: "A second model reads each call as it unfolds and reaches an F1 score of 95.59 on partial transcripts. It detects 99.82% of the fraud cases, after 32.2 seconds on average."
    figure:
      kind: table
      columns: ["Time into the call", "F1 (%)", "Accuracy (%)", "Partial transcripts"]
      rows:
        - ["0–30 seconds", "95.78", "98.81", "23,833"]
        - ["30–60 seconds", "95.57", "96.34", "33,442"]
        - ["60–120 seconds", "94.57", "92.98", "46,832"]
        - ["Over 120 seconds", "97.12", "95.46", "25,009"]
      caption: "Performance of the streaming model at each stage of a call."
  - title: "A small general model misses most fraud"
    text: "Without fine-tuning, Gemma 2B is usually right when it raises an alarm, but it catches only 22.16% of the fraud calls. That is too few for a warning system, where a missed scam is the costly mistake."
    figure:
      kind: table
      columns: ["Model and task", "F1 (%)", "Precision (%)", "Recall (%)"]
      rows:
        - ["Gemma 2B, no fine-tuning", "35.83", "93.58", "22.16"]
        - ["RoBERTa, full call", "99.40", "99.22", "99.59"]
        - ["RoBERTa, unseen categories", "92.97", "98.49", "88.03"]
        - ["RoBERTa, streaming", "95.59", "95.50", "95.67"]
      caption: "Baselines on each task in the benchmark."
limitations: "All calls are synthetic text, so speech recognition errors, noise, and accents are not covered, and fraud is more common here than in real traffic. Experts agreed moderately on the labels, with a mean Cohen’s kappa of 0.534. The models are meant to warn a person and not to block calls on their own."
venue: "IJCAI–ECAI 2026 · AI for Social Good Special Track"
proceedings: "IJCAI–ECAI 2026"
status: "published"
sort_date: 2026-04-30
published_date: 2026-08-15
page_updated: 2026-12-25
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
affiliations:
  - id: 1
    name: "Department of Information Technology, National Institute of Technology Jalandhar"
award: "Awarded IJCAI–AIJ grant"
event:
  announcement: "Presented at IJCAI–ECAI 2026 in Bremen. Now published in the IJCAI proceedings."
  label: "Presented at"
  venue: "IJCAI-ECAI 2026"
  location: "Bremen, Germany"
  start_date: "2026-08-15"
  end_date: "2026-08-21"
  url: "https://2026.ijcai.org/"
  verified_links:
    - label: "proceedings"
      url: "https://www.ijcai.org/proceedings/2026/786"
    - label: "IJCAI-ECAI 2026 venue"
      url: "https://2026.ijcai.org/"
links:
  - label: "Paper"
    url: "https://www.ijcai.org/proceedings/2026/786"
    primary: true
  - label: "PDF"
    url: "https://www.ijcai.org/proceedings/2026/0786.pdf"
  - label: "Code"
    url: "https://github.com/SPELLAILab/ICFD-31k"
  - label: "Dataset"
    url: "https://huggingface.co/datasets/rishia2220/icfd-31k"
  - label: "Conference site"
    url: "https://2026.ijcai.org/"
bibtex: |
  @inproceedings{ijcai2026p786,
    title     = {ICFD-31k: A Large-Scale Dataset and Benchmark for Real-Time Conversational Fraud Detection},
    author    = {Ahuja, Rishi and Prateek, Kumar and Singh, Simranjit},
    booktitle = {Proceedings of the Thirty-Fifth International Joint Conference on
                 Artificial Intelligence, {IJCAI-26}},
    publisher = {International Joint Conferences on Artificial Intelligence Organization},
    editor    = {Diego Calvanese},
    pages     = {7065--7073},
    year      = {2026},
    month     = {8},
    note      = {AI and Social Good},
    doi       = {10.24963/ijcai.2026/786},
    url       = {https://doi.org/10.24963/ijcai.2026/786},
  }
citation:
  doi: "10.24963/ijcai.2026/786"
  booktitle: "Proceedings of the Thirty-Fifth International Joint Conference on Artificial Intelligence, IJCAI-26"
  publisher: "International Joint Conferences on Artificial Intelligence Organization"
  publisher_short: "IJCAI"
  isbn: "978-1-956792-09-6"
  first_page: 7065
  last_page: 7073
primary_url: "https://www.ijcai.org/proceedings/2026/786"
same_as:
  - "https://www.ijcai.org/proceedings/2026/786"
  - "https://doi.org/10.24963/ijcai.2026/786"
  - "https://github.com/SPELLAILab/ICFD-31k"
  - "https://huggingface.co/datasets/rishia2220/icfd-31k"
  - "https://2026.ijcai.org/"
---
