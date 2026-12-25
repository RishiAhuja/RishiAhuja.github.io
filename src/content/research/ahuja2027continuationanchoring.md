---
title: "Continuation Anchoring: Multimodal Assistants Keep Misreadings That Their Own Likelihoods Flag"
short_name: "Continuation Anchoring"
is_new: true
cover: "clay"
blurb: "When multimodal assistants retain chart errors they score as unlikely."
description: "A WSDM 2027 short paper on when multimodal assistants preserve or correct a planted chart misreading."
tldr: "Across nine models, continuing a flawed chart reading corrected 17–53% of planted errors. When the user quoted the same reading, eight of the nine corrected 68–99%. Spotting a mismatch in a model’s scores is not the same as knowing that it will fix it."
abstract: "Multimodal assistants often answer a chart question by first writing the values that they read. This paper asks what they do when one of these readings is wrong. A misreading is planted in the drafts of nine open vision-language models (2B–12B), and only the place of the draft and its stated author vary. A model that continues the draft in its own reply corrects only 17–53% of the errors; when the user turn quotes the same draft, eight of the nine models correct 68–99%. The stated author makes little difference while the model continues; in a new reply, the model rechecks another assistant’s draft but still partly trusts its own. The models register the error: given the chart, their own likelihoods mark the planted values as unlikely, but these likelihoods do not predict whether a model corrects the draft. A short cue such as “Wait,” makes them read the chart again, but it also changes some correct readings. The cue can instead be added only where a hidden-state probe or the likelihood flags an error. This gate, with 5% of drafts on labeled charts wrong, is as accurate as adding the cue everywhere (within 0.7 points), or more so, on seven of eight models, for about a tenth of the extra tokens. The cue rarely fixes values that the models misread themselves (at most 6% on unlabeled charts)."
takeaway: "Multimodal assistants often keep a chart misreading once it is in their own draft, even though their likelihoods mark it as wrong."
figure:
  kind: image
  src: /images/research/continuation-anchoring-overview.webp
  width: 2000
  height: 558
  narrow:
    src: /images/research/continuation-anchoring-overview-narrow.webp
    width: 1200
    height: 1398
  alt: "Three panels. First, a bar chart shows July at 8% and August at 26%, but the draft says 22% and 12%. The model keeps the error when it continues its own draft and answers July, and corrects it when the user quotes the same draft. Second, the model’s likelihoods and a probe both register the error, yet the answer stays July. Third, a flag adds the word Wait, and the model reads the chart again and answers August."
  caption: "Continuation anchoring on a real case from Qwen3-VL 4B, with replies shortened. The percentages are ranges over nine models, and the user-turn range covers eight of them."
findings:
  - title: "Models correct a quoted draft far more often than their own"
    text: "We planted the same misreading in two places. Models that continued it in their own reply corrected 17–53% of the errors. When the user quoted the identical draft, eight of the nine models corrected 68–99%. Telling the model that another assistant wrote the draft made little difference while it kept writing, so the position of the text matters more than its stated author."
    figure:
      kind: dots
      row_label: Model
      series: ["Own reply", "Quoted by user"]
      ticks: [0, 25, 50, 75, 100]
      rows:
        - { label: "Qwen3-VL 2B", values: [50, 85] }
        - { label: "Qwen3-VL 4B", values: [50, 94] }
        - { label: "Qwen3-VL 8B", values: [53, 99] }
        - { label: "Qwen2.5-VL 3B", values: [39, 45] }
        - { label: "Qwen2.5-VL 7B", values: [38, 96] }
        - { label: "InternVL3.5 4B", values: [39, 99] }
        - { label: "InternVL3.5 8B", values: [52, 98] }
        - { label: "Gemma 3 4B", values: [28, 84] }
        - { label: "Pixtral 12B", values: [17, 68] }
      caption: "Share of planted misreadings corrected (%), by where the draft appears. Each model is scored only on charts that it first read correctly."
  - title: "The model registers the error but does not act on it"
    text: "Given the chart, a model finds the planted values far less likely than the correct ones. A linear probe on its hidden state separates the two kinds of draft almost perfectly as well. Neither signal reveals whether the model will go on to fix the mistake, so a failure to correct is not a failure to detect."
    figure:
      kind: table
      columns: ["Signal", "Detects the planted error", "Predicts its correction"]
      rows:
        - ["Likelihood of the draft", "≥ 0.998", "0.39–0.62"]
        - ["Probe on the hidden state", "≥ 0.995", "0.42–0.49"]
      caption: "AUROC on labeled charts over eight models, where 1 is perfect and 0.5 is chance."
  - title: "A short cue, added only when needed, recovers most errors"
    text: "Adding the word “Wait,” to a draft recovers 75–100% of the planted errors, but it also disturbs some correct readings. We therefore add it only to drafts that the probe flags. When 5% of drafts are wrong, this gate matches the cue on every draft to within 0.7 points, or does better, on seven of eight models. It needs about a tenth of the extra tokens."
    figure:
      kind: table
      columns: ["Model", "No recheck", "Recheck every draft", "Recheck when flagged", "Extra tokens, every draft", "Extra tokens, when flagged"]
      rows:
        - ["Qwen3-VL 2B", "78.9", "89.9", "80.5", "53.0", "5.1"]
        - ["Qwen3-VL 4B", "96.7", "99.9", "99.2", "27.3", "3.0"]
        - ["Qwen3-VL 8B", "97.2", "99.9", "99.6", "41.8", "3.4"]
        - ["Qwen2.5-VL 3B", "87.0", "82.2", "88.6", "40.1", "2.3"]
        - ["Qwen2.5-VL 7B", "90.3", "86.9", "92.9", "43.4", "3.4"]
        - ["InternVL3.5 4B", "96.5", "99.6", "99.5", "35.9", "2.2"]
        - ["InternVL3.5 8B", "96.9", "99.5", "99.2", "28.9", "2.2"]
        - ["Pixtral 12B", "95.1", "92.9", "98.9", "28.3", "2.6"]
      caption: "Accuracy (%) when 5% of drafts contain a planted error, and the extra tokens generated per draft."
limitations: "We generated the charts and planted the errors ourselves, so the results describe how models respond to a misreading and not how often they make one. When three models misread unlabeled charts on their own, quoting the draft or adding the cue recovered at most 6% of the errors. We did not test closed models, reasoning models, or natural documents."
venue: "WSDM 2027 · Short Paper"
proceedings: "WSDM 2027 Short Papers"
status: "accepted"
sort_date: 2026-12-20
page_updated: 2026-12-25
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
  - label: "Project page"
    url: "https://nubagcilab.github.io/continuation-anchoring/"
    primary: true
  - label: "Code"
    url: "https://github.com/NUBagciLab/continuation-anchoring"
  - label: "Dataset"
    url: "https://github.com/NUBagciLab/continuation-anchoring/tree/main/data"
  - label: "Conference"
    url: "https://www.wsdm-conference.org/2027/"
bibtex: |
  @unpublished{ahuja2027continuationanchoring,
    title  = {Continuation Anchoring: Multimodal Assistants Keep Misreadings That Their Own Likelihoods Flag},
    author = {Ahuja, Rishi and Wang, Zhixiang and Bağcı, Ulaş},
    year   = {2027},
    note   = {Accepted, WSDM 2027 Short Papers}
  }
---
