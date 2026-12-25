---
title: "Do LLM Reviewers Respect Scope? ScopeBench-PR: A Benchmark for Scope Fairness in Peer Review"
short_name: "ScopeBench-PR"
cover: "rose"
blurb: "Measuring whether LLM reviewers respect a paper’s stated scope."
description: "Presented at GlobalSouthAI @ IJCAI-ECAI 2026, awarded Best Paper Presentation and runner-up in 3MT. A counterfactual benchmark for measuring scope fairness in LLM peer review."
tldr: "ScopeBench-PR audits LLM peer reviewers for scope fairness using counterfactual prestige and language-of-study variants. Regional penalties are model-dependent, scope-aware prompting helps unevenly, and rebuttal often leaves a sticky score penalty."
abstract: "LLMs are increasingly used to draft, summarize, and audit peer reviews, but it remains unclear whether they evaluate papers against the claims those papers actually make. Hence, we study scope fairness, i.e., whether an LLM reviewer respects a paper's stated geographic, linguistic, and empirical scope, rather than penalizing it for not satisfying broader English-language, global, or multilingual defaults. It matters for those venues where many contributions are received covering underrepresented languages, communities, and deployment settings. In view of this, we introduce ScopeBench-PR, a counterfactual benchmark and audit pipeline that preserves each article's scientific spine while varying two axes of framing including institutional prestige and language of study. ScopeBench-PR contains 30 scientific papers, 4,204 LLM review runs, 4,898 matched score-robustness pairs, 25,588 scope-criticism items, 633 rebuttal-repair items, and a 500-item human validation study with four trained annotators requiring 240-250 trained annotator-hours. The observed results reveal three patterns: (i) regional language-of-study penalties are model-dependent rather than universal; (ii) scope-aware prompting reduces some penalties but does not reliably eliminate them; and (iii) rebuttal/meta-review can recognize unfair scope demands while leaving final scores only partially repaired. Furthermore, it suggests that LLM reviewer bias may operate less as explicit hostility and more as unequal standards of generality. Specifically, regional and low-resource work is sometimes judged by English or global expectations it never claimed to satisfy."
takeaway: "LLM reviewers can mark down regional research for falling short of claims that it never made."
figure:
  kind: shift
  from:
    label: "What the paper claims"
    lines: ["“A safety benchmark for Bangla”"]
  to:
    label: "What the reviewer asks"
    lines: ["“Why not English?”", "“Why not multilingual?”", "“Where is global validation?”"]
  caption: "How a review can widen the scope of a paper. The science is unchanged, but the work is judged against a broader claim than the one it makes."
findings:
  - title: "The penalty depends on the reviewer"
    text: "Three models reviewed the same papers with a global and with a regional framing. On average the regional version scored 0.166 points lower (p = 0.041). Grok-4.3 marked it down at every level of prestige, while GPT-5.4 did so mainly for papers from regional institutions."
    figure:
      kind: table
      columns: ["Reviewer", "Elite institution", "Regional institution", "Global South institution"]
      rows:
        - ["GPT-5.4", "0.119", "0.452", "−0.071"]
        - ["Claude Haiku", "−0.024", "0.214", "0.190"]
        - ["Grok-4.3", "0.452", "0.405", "0.405"]
      caption: "Score of the global framing minus the regional framing, by the institution shown on the paper. Positive values mean that the regional version scored lower. Individual cells are descriptive."
  - title: "Asking for fairness helps only some reviewers"
    text: "We then told the reviewers to judge each paper against its own claims. The gap shrank for GPT-5.4 and disappeared for Claude Haiku. For Grok-4.3 it grew from 0.405 to 0.571."
    figure:
      kind: dots
      row_label: Reviewer
      series: ["Standard prompt", "Scope-aware prompt"]
      decimals: 3
      ticks: [-0.2, 0, 0.2, 0.4, 0.6]
      rows:
        - { label: "GPT-5.4", values: [0.452, 0.262] }
        - { label: "Claude Haiku", values: [0.214, -0.024] }
        - { label: "Grok-4.3", values: [0.405, 0.571] }
      caption: "Score gap against the regional framing for papers from regional institutions. Zero means equal treatment."
  - title: "A rebuttal does not fully repair the score"
    text: "In some cases the meta-review agreed that a request went beyond the paper’s scope. The final scores of the affected papers still stayed below their matched controls with all three models."
    figure:
      kind: bars
      row_label: Reviewer
      value_label: "Remaining gap"
      signed: true
      decimals: 3
      ticks: [-0.8, -0.6, -0.4, -0.2, 0]
      rows:
        - { label: "GPT-5.4", value: -0.625 }
        - { label: "Claude Haiku", value: -0.675 }
        - { label: "Grok-4.3", value: -0.744 }
      caption: "Final score of the affected papers minus their matched controls, after rebuttal (p < 0.001 for each)."
limitations: "The benchmark covers 30 papers in language processing and machine learning, and its reviews are written by models and not by people. A model also labels the criticisms. Its strict precision against human annotators is 0.582, so we treat the cases it calls unfair as candidates. We do not claim that all regional work is penalized, or that any single model is biased throughout."
venue: "GlobalSouthAI Workshop · IJCAI–ECAI 2026"
proceedings: "Presented at GlobalSouthAI (IJCAI-ECAI 2026)"
status: "accepted"
sort_date: 2026-07-21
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
awards:
  - label: "Awarded Best Paper Presentation"
  - label: "Three Minute Thesis (3MT)"
    result: "Runner-up"
event:
  announcement: "Presented ScopeBench-PR at GlobalSouthAI @ IJCAI-ECAI 2026 in Bremen, Germany."
  label: "Presented at"
  venue: "GlobalSouthAI @ IJCAI-ECAI 2026"
  location: "Bremen, Germany"
  start_date: "2026-08-17"
  end_date: "2026-08-17"
  url: "https://sites.google.com/view/globalsouthai-ijcai26/home"
  verified_links:
    - label: "GlobalSouthAI workshop"
      url: "https://sites.google.com/view/globalsouthai-ijcai26/home"
links:
  - label: "Workshop site"
    url: "https://sites.google.com/view/globalsouthai-ijcai26/home"
    primary: true
  - label: "GitHub"
    url: "https://github.com/SPELLAILab/ScopeBench-PR"
  - label: "Dataset (HF)"
    url: "https://huggingface.co/datasets/rishia2220/scopebench-pr"
primary_url: "https://sites.google.com/view/globalsouthai-ijcai26/home"
same_as:
  - "https://sites.google.com/view/globalsouthai-ijcai26/home"
  - "https://github.com/SPELLAILab/ScopeBench-PR"
  - "https://huggingface.co/datasets/rishia2220/scopebench-pr"
---
