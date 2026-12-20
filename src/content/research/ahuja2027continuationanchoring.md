---
title: "Continuation Anchoring: Multimodal Assistants Keep Misreadings That Their Own Likelihoods Flag"
short_name: "Continuation Anchoring"
is_new: true
cover: "clay"
blurb: "A model can find a chart reading unlikely and still carry it into its answer. The same reading gets checked more often when it comes from the user."
lede: "A chart shows Q2 above Q3, but the assistant’s draft says the opposite. If the chart is still in view, does the assistant trust the picture or its own words?"
description: "A WSDM 2027 short paper on when multimodal assistants preserve or correct a planted chart misreading."
tldr: "Across nine models, continuing a flawed chart reading corrected 17–53% of planted errors. When the user quoted the same reading, eight of the nine corrected 68–99%. Spotting a mismatch in a model’s scores is not the same as knowing that it will fix it."
abstract: "We study what happens after a chart-reading error is already in a multimodal assistant’s draft. Across paired generated charts and nine open vision-language models, a model is less likely to correct a planted error when continuing the draft than when responding to the same draft quoted by the user. The models assign lower likelihood to chart values that contradict the evidence, but those scores do not reliably predict which errors will be corrected. A selective recheck reduces extra generation on labeled charts when errors are rare. This result does not extend to the models’ own misreadings of unlabeled charts in the three-model test."
venue: "WSDM 2027 · Short Paper"
proceedings: "WSDM 2027 Short Papers"
status: "accepted"
sort_date: 2026-12-20
authors:
  - name: "Rishi Ahuja"
    is_me: true
    is_corresponding: true
    profile: "https://openreview.net/profile?id=~Rishi_Ahuja1"
    email: "rishia.it.24@nitj.ac.in"
    affiliations: [1]
  - name: "Zhixiang Wang"
    profile: "https://bagcilab.com/people/zhixiang-wang-ph-d"
    email: "zhixiang.wang@northwestern.edu"
    affiliations: [2]
  - name: "Ulaş Bağcı"
    profile: "https://bagcilab.com/people/ulas-bagci-phd"
    email: "ulas.bagci@northwestern.edu"
    affiliations: [2]
affiliations:
  - id: 1
    name: "Department of Information Technology, National Institute of Technology Jalandhar"
  - id: 2
    name: "Machine and Hybrid Intelligence Lab (MHI Lab)"
    detail: "Department of Radiology, Northwestern University, Chicago"
    url: "https://bagcilab.com/"
citation:
  accepted_only: true
links:
  - label: "Conference"
    url: "https://www.wsdm-conference.org/2027/"
    primary: true
bibtex: |
  @unpublished{ahuja2027continuationanchoring,
    title  = {Continuation Anchoring: Multimodal Assistants Keep Misreadings That Their Own Likelihoods Flag},
    author = {Ahuja, Rishi and Wang, Zhixiang and Bağcı, Ulaş},
    year   = {2027},
    note   = {Accepted, WSDM 2027 Short Papers}
  }
---

## One draft, two charts

In one example, the chart shows **Q2: 20%, Q3: 3%**, but the draft says **Q2: 8%, Q3: 15%**. Those numbers are not arbitrary: they are correct for a sibling chart where the answer flips. The study builds 500 such chart families and uses cases where the model can first read both charts correctly. That separates failing to see a value from failing to correct a value already in the conversation.

## The same words in a different turn

The researchers either make the draft the start of the assistant’s own reply or quote it in a user message. All nine models correct more planted errors in the user-quote condition. The largest difference is not simply about whose name sits above the draft: models tend to keep a reading they must continue even when someone else is said to have written it.

## Could the model check only when needed?

Given the chart, the model usually assigns lower likelihood to the incorrect values. That signal separates matching from mismatching drafts much better than it predicts whether the **next answer** will be correct.

The authors use the signal to decide when to add a short cue: “Wait,”. On labeled charts, when the evaluation is reweighted so that 5% of drafts are wrong, selectively cueing a recheck comes within 0.7 percentage points of always cueing, or does better, on seven of eight tested models. It uses roughly a tenth of the **extra generated tokens**, not a tenth of the total compute.

## Where the result stops

On three models’ own misreadings of unlabeled charts, quoting the draft or adding the cue recovered only 0–6% of errors. Prompting can help a model revisit evidence it could already read; these experiments do not show that it fixes the underlying visual mistake.
