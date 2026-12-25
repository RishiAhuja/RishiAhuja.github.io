---
title: "Decodable, Redundant, Unused: Auditing Latent Thinking Slots in Vision-Language Models"
short_name: "Decodable, Redundant, Unused"
is_new: true
cover: "sage"
blurb: "Testing whether vision-language models use latent thinking slots."
description: "A WSDM 2027 short paper testing what hidden thinking slots encode and whether two released vision-language models need them to answer."
tldr: "On 4,001 held-out SAT-v2 questions, scene information could be read from the slots and from nearby prompt positions. Editing the slots changed the two released models’ accuracy by at most 0.1 percentage points; applying a comparable edit to the image tokens cost about 19 points."
abstract: "We distinguish information that can be decoded from a model’s latent thinking slots from information the model relies on for its answer. On held-out SAT-v2 visual questions, equal-sized probes recover scene facts from the slots and from the preceding prompt positions. Across two released Mull-Tokens checkpoints, disrupting the slots barely changes accuracy, while altering the image-token representations causes a marked drop. Supplying the slots to a model deprived of the image does not recover its accuracy. Additional training can make slots look more distinct without making their contents necessary on this benchmark."
takeaway: "Facts about an image can be read from a model’s hidden thinking slots, yet two released models answer just as well when those slots are erased."
figure:
  kind: bars
  row_label: "Edit"
  value_label: "Change (points)"
  signed: true
  decimals: 1
  ticks: [-20, -15, -10, -5, 0]
  rows:
    - { label: "Average the slots", value: -0.1 }
    - { label: "Shuffle the slots", value: 0 }
    - { label: "Use another image’s slots", value: 0 }
    - { label: "Use an untrained token", value: 0 }
    - { label: "Remove the slots", value: 0 }
    - { label: "Average the image tokens", value: -19.4, comparison: true }
  caption: "Change in accuracy, in percentage points, after each edit to the Stage 2 Mull-Tokens checkpoint on held-out SAT-v2 questions. The edit in the last row is a control that shows the method works. It uses every fourth question."
findings:
  - title: "What the slots hold is already in the prompt"
    text: "A small reader trained on the slots answers other questions about the same image with 89.4% accuracy. The same reader reaches 86.8% from the ordinary prompt tokens just before the slots. Being able to read a fact from the slots therefore does not show that the model worked it out there."
    figure:
      kind: dots
      row_label: "What the reader sees"
      series: ["Accuracy (%)"]
      decimals: 1
      ticks: [60, 70, 80, 90, 100]
      rows:
        - { label: "Thinking slots", values: [89.4] }
        - { label: "Prompt tokens just before them", values: [86.8] }
        - { label: "One hidden state before them", values: [80.4] }
        - { label: "Image tokens", values: [71.3] }
        - { label: "Question and options only", values: [70.5] }
      caption: "Accuracy of a trained reader on held-out images, using the last layer of the Stage 2 checkpoint. The scale starts at 60%."
  - title: "The slots do not stand in for the image"
    text: "Without the image, accuracy falls from 94.2% to 71.5%. Handing over the slots that the model computed while it could see the image leaves accuracy at 71.3%, so whatever they hold, the rest of the model does not use it to recover the scene."
    figure:
      kind: bars
      row_label: "What the model receives"
      value_label: "Accuracy (%)"
      decimals: 1
      ticks: [0, 25, 50, 75, 100]
      rows:
        - { label: "Question and image", value: 94.2 }
        - { label: "Question only", value: 71.5, comparison: true }
        - { label: "Question and saved slots", value: 71.3, comparison: true }
      caption: "Accuracy of the Stage 2 checkpoint with and without the image."
  - title: "Training the slots changes their shape and not their use"
    text: "We also trained slots to answer the other questions asked about each image. They became far more varied, but the model was no more accurate, and editing their contents still moved accuracy by at most 0.1 points. Removing the whole block did cost 7.2 points, so this model depends on the format and not on what the slots contain."
    figure:
      kind: table
      columns: ["Training", "Similarity between slots", "Accuracy (%)", "Change when averaged", "Change when removed"]
      rows:
        - ["Answers only", "0.71", "83.0", "−0.7", "−0.8"]
        - ["Written reasoning", "0.74", "87.4", "−0.2", "−0.2"]
        - ["Supervised slots", "0.12", "82.4", "+0.1", "−7.2"]
      caption: "Three models trained from the same base and data. Changes are in percentage points."
limitations: "The results cover two released checkpoints and our own matched models on visual question answering, under a fixed set of edits. They do not rule out useful hidden reasoning in other models or tasks. On the separate BLINK benchmark, individual answers changed more often even when overall accuracy barely moved."
venue: "WSDM 2027 · Short Paper"
proceedings: "WSDM 2027 Short Papers"
status: "accepted"
sort_date: 2026-12-20
page_updated: 2026-12-25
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
