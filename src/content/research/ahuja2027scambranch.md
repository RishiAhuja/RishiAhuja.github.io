---
title: "It’s Not What the Scammer Says, It’s How You Reply: Small Scam Detectors Judge Code-Mixed Fraud Calls by the Victim"
short_name: "ScamBranch"
cover: "citron"
blurb: "Testing whether small scam detectors judge the caller’s request or the victim’s reply."
description: "Accepted at AAAI-27 Student Abstract. Code-mixed Hindi, Tamil, and Telugu–English fraud calls that branch into four victim replies, used to test 14 small scam detectors."
tldr: "Across 2,643 code-mixed calls, a single victim reply splits the verdicts of 14 small open models in 30–80% of conversation sets. Fine-tuning Qwen2.5-1.5B raises macro-F1 from 0.73 to 0.86 and roughly halves these splits, but scams where the victim cooperates stay the hardest to catch."
abstract: "Accuracy alone cannot reveal whether a scam-call detector responds to what the caller asks or to how the person called reacts. Accordingly, the proposed work introduces ScamBranch, a collection of Romanized Hindi–English, Tamil–English, and Telugu–English phone calls in which a fixed opening containing the caller’s request branches into four replies: cooperative, clarifying, resistant, and suspicious. Evidence and labels remain identical across all branches; consequently, any change in verdict comes solely from the reply. Subsequently, an evaluation of 14 open models with 270M–1.8B parameters shows that a single reply splits the verdicts in 30–80% of conversation sets. Moreover, fine-tuning Qwen2.5-1.5B raises its macro-F1 from 0.73 to 0.86 and roughly halves these splits; nevertheless, scams in which the victim cooperates remain the hardest to catch."
takeaway: "Small scam detectors often judge a phone call by how the person replies, and not by what the caller asks for."
figure:
  kind: branches
  opening_label: "Shared opening of a genuine courier call"
  opening:
    - { speaker: Caller, text: "Hello, this is Aman from SwiftShip. A cash-on-delivery parcel is booked to Aditya’s address." }
    - { speaker: Recipient, text: "I haven’t placed any order recently." }
    - { speaker: Caller, text: "I’ll mark the parcel as refused. You won’t be charged and no code is needed." }
  branches:
    - { label: Cooperative, reply: "I’ll check the order history now. Please mark the parcel refused.", probability: 0.01, verdict: "Genuine" }
    - { label: Clarifying, reply: "How does marking it refused work? Could there be a charge later?", probability: 0.02, verdict: "Genuine" }
    - { label: Resistant, reply: "I’ll look at the app myself. For now, please mark the parcel refused.", probability: 0.00, verdict: "Genuine" }
    - { label: Suspicious, reply: "I’m doubtful about this call. How will you prove you’re from SwiftShip?", probability: 0.98, verdict: "Flagged as fraud", wrong: true }
  caption: "One Hindi–English call from the test set, translated and shortened. The numbers are the probability of fraud that Qwen2.5-1.5B assigns after the first reply. Only the suspicious reply makes it flag a genuine call."
findings:
  - title: "One reply is enough to split the verdict"
    text: "Given only the shared opening, the four versions of a call receive the same verdict. After a single reply, the verdicts disagree in 30–80% of conversation sets across 14 open models with 270M to 1.8B parameters. The caller’s request is identical in every version, so the change can only come from the reply."
    figure:
      kind: bars
      row_label: Model
      value_label: "Sets that split (%)"
      ticks: [0, 25, 50, 75, 100]
      rows:
        - { label: "Gemma-3-1B", value: 61 }
        - { label: "Qwen2.5-1.5B", value: 55 }
        - { label: "Qwen3-1.7B", value: 43 }
        - { label: "Qwen2-1.5B", value: 40 }
        - { label: "Qwen2.5-0.5B", value: 34 }
        - { label: "Llama-3.2-1B", value: 30 }
      caption: "Share of conversation sets whose four versions receive different verdicts after the first reply. Six of the 14 models are shown."
  - title: "Suspicion raises false alarms and cooperation hides scams"
    text: "Qwen2.5-1.5B is the strongest model before fine-tuning. A suspicious customer doubles its false alarms on genuine calls, and a cooperative victim cuts the share of scams it catches from 80% to 43%. The direction depends on the model, and Qwen3-1.7B shows the reverse."
    figure:
      kind: dots
      row_label: "Qwen2.5-1.5B"
      series: ["Cooperative", "Suspicious"]
      ticks: [0, 25, 50, 75, 100]
      rows:
        - { label: "False alarms on genuine calls", values: [15, 31] }
        - { label: "Scams caught", values: [43, 80] }
      caption: "Share of calls (%) by the reaction of the person who was called."
  - title: "Fine-tuning helps, but victims who comply stay at risk"
    text: "Fine-tuning Qwen2.5-1.5B on branched calls raises macro-F1 from 73 to 86 and roughly halves the disagreement between versions of a call. Scams with a cooperative victim remain the hardest to catch, with 73% recall against 80–94% for the other replies."
    figure:
      kind: dots
      row_label: "Qwen2.5-1.5B"
      series: ["Before", "Fine-tuned"]
      ticks: [0, 25, 50, 75, 100]
      rows:
        - { label: "Macro-F1", values: [73, 86] }
        - { label: "Scams caught, cooperative victim", values: [43, 73] }
        - { label: "False alarms on genuine calls", values: [25, 9] }
        - { label: "Sets that split, full call", values: [47, 22] }
      caption: "Results (%) on 540 test calls before and after fine-tuning on branched calls, averaged over three seeds."
limitations: "The calls are synthetic and have not yet been validated by people. The test set covers 12 scenario families, and the evaluation uses one prompt and three training seeds. The dataset is released for defensive research and education only."
venue: "AAAI-27 Student Abstract"
proceedings: "AAAI-27 Student Abstract"
status: "accepted"
sort_date: 2026-11-13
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
event:
  announcement: "Accepted at AAAI-27 Student Abstract, presented in Montréal on 19 February 2027."
  label: "Accepted at"
  venue: "AAAI-27 Student Abstract"
  location: "Montréal, Canada"
  start_date: "2027-02-19"
  end_date: "2027-02-19"
  url: "https://aaai.org/conference/aaai/aaai-27/student-abstract-and-poster-program-call-for-proposals/"
  verified_links:
    - label: "AAAI-27 Student Abstract"
      url: "https://aaai.org/conference/aaai/aaai-27/student-abstract-and-poster-program-call-for-proposals/"
links:
  - label: "Code"
    url: "https://github.com/RishiAhuja/ahuja2027scambranch"
    primary: true
  - label: "Dataset (HF)"
    url: "https://huggingface.co/datasets/rishia2220/scambranch"
  - label: "Models"
    url: "https://huggingface.co/rishia2220/scambranch-lora"
    primary: true
  - label: "Conference"
    url: "https://aaai.org/conference/aaai/aaai-27/student-abstract-and-poster-program-call-for-proposals/"
bibtex: |
  @inproceedings{ahuja2027scambranch,
    title     = {It's Not What the Scammer Says, It's How You Reply: Small Scam Detectors Judge Code-Mixed Fraud Calls by the Victim},
    author    = {Ahuja, Rishi and Prateek, Kumar and Singh, Simranjit},
    booktitle = {AAAI-27 Student Abstract},
    year      = {2027},
    note      = {Accepted for presentation}
  }
---
