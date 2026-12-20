---
title: "Decodable, Redundant, Unused: Auditing Latent Thinking Slots in Vision-Language Models"
short_name: "Decodable, Redundant, Unused"
is_new: true
cover: "sage"
blurb: "A separate reader can extract scene facts from hidden “thinking” slots. Do the models themselves need those slots to answer?"
lede: "If you can read a fact from a model’s hidden state, does that mean the model uses it? The paper tests that distinction by changing the hidden slots while keeping the visual question fixed."
description: "A WSDM 2027 short paper testing what hidden thinking slots encode and whether two released vision-language models need them to answer."
tldr: "On 4,001 held-out SAT-v2 questions, scene information could be read from the slots and from nearby prompt positions. Editing the slots changed the two released models’ accuracy by at most 0.1 percentage points; applying a comparable edit to the image tokens cost about 19 points."
abstract: "We distinguish information that can be decoded from a model’s latent thinking slots from information the model relies on for its answer. On held-out SAT-v2 visual questions, equal-sized probes recover scene facts from the slots and from the preceding prompt positions. Across two released Mull-Tokens checkpoints, disrupting the slots barely changes accuracy, while altering the image-token representations causes a marked drop. Supplying the slots to a model deprived of the image does not recover its accuracy. Additional training can make slots look more distinct without making their contents necessary on this benchmark."
venue: "WSDM 2027 · Short Paper"
proceedings: "WSDM 2027 Short Papers"
status: "accepted"
sort_date: 2026-12-20
authors:
  - name: "Rajeev Ranjan Dwivedi"
    is_corresponding: true
    profile: "https://rajeev-dw9.github.io/"
    email: "rajeev22@iiserb.ac.in"
    affiliations: [1]
  - name: "Vanshika Gupta"
    profile: "https://vnshiee.github.io/"
    email: "vanshikag23@iiserb.ac.in"
    affiliations: [1]
  - name: "Rishi Ahuja"
    is_me: true
    profile: "https://openreview.net/profile?id=~Rishi_Ahuja1"
    email: "rishia.it.24@nitj.ac.in"
    affiliations: [2]
  - name: "Vinod Kumar Kurmi"
    profile: "https://vinodkkurmi.github.io/"
    email: "vinodkk@iiserb.ac.in"
    affiliations: [1]
affiliations:
  - id: 1
    name: "Visual Data Computing Group (VisDom)"
    detail: "Department of Data Science and Engineering, IISER Bhopal"
    url: "https://visdomlab.github.io/"
  - id: 2
    name: "Department of Information Technology, National Institute of Technology Jalandhar"
citation:
  accepted_only: true
links:
  - label: "Conference"
    url: "https://www.wsdm-conference.org/2027/"
    primary: true
bibtex: |
  @unpublished{dwivedi2027latentslots,
    title  = {Decodable, Redundant, Unused: Auditing Latent Thinking Slots in Vision-Language Models},
    author = {Dwivedi, Rajeev Ranjan and Gupta, Vanshika and Ahuja, Rishi and Kurmi, Vinod Kumar},
    year   = {2027},
    note   = {Accepted, WSDM 2027 Short Papers}
  }
---

## Three questions that sound like one

Some vision-language models insert a block of hidden positions, or *slots*, between the question and the answer. We can train a small reader on those positions and ask what it can recover. That tests whether a fact is **decodable**. Two other questions remain: could we recover the same fact from positions already in the prompt, and would the model give a different answer if we changed the slots?

## A reader can find the answer without finding the reason

On the Stage 2 checkpoint, a reader looking at the slots predicts answers to other questions about the same scene with 89.4% accuracy. A reader of the 20 prompt positions just before them reaches 86.8%. The comparison matters: a fact that is present in the slots need not have been worked out there.

## Change what the model can use

The authors test two released Mull-Tokens checkpoints on 4,001 held-out SAT-v2 questions. They reorder slots, replace their states, swap them between images or remove the entire block. Under these slot edits, accuracy shifts by at most **0.1 percentage points**, and at most **0.4% of individual answers** change. By contrast, replacing the Stage 2 model’s image-token states with their mean costs **19.4 percentage points**. Transferring slots from a run with the image into a run without it does not recover the accuracy either.

## What “unused” means here

The result concerns these checkpoints, these edits and these questions, not every form of latent reasoning. On the separate BLINK benchmark, the model can switch individual answers even while overall accuracy barely moves. And in a separately trained variant, removing the whole slot block hurts even when replacing its contents has little effect. Needing the block’s format and relying on the information inside it are different claims.
