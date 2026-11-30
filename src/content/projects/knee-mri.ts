import type { Project } from "../types";

/** Source: sshemanth/knee-mri-weak-supervision README. */
export const kneeMri: Project = {
  slug: "knee-mri",
  index: "02",
  domain: "medical-imaging",
  title: "Knee MRI abnormality detection from report-derived labels",
  cardTitle: "Twelve knee findings, no expert image labels",
  summary:
    "Radiology reports in six languages become the training labels for a 2.5D ConvNeXt that detects twelve knee abnormalities on MRI.",
  status: "RSNA 2026",
  year: "2026",
  context: "RSNA 2026 Knee Abnormality Detection · Kaggle",
  metric: { value: "0.880", label: "Macro AUC on the hidden test set" },
  cardFigure: {
    kind: "bars",
    title: "Report readers, macro AUC vs 58 expert-labelled studies",
    rows: [
      { label: "Rule-based", value: 0.683 },
      { label: "MedGemma-4B", value: 0.768 },
      { label: "Qwen 27B, local", value: 0.858 },
      { label: "Average of three", value: 0.87, highlight: true },
    ],
  },
  tags: ["PyTorch", "ConvNeXt", "timm", "MedGemma", "Qwen", "Ollama"],
  links: [{ label: "Code", href: "https://github.com/sshemanth/knee-mri-weak-supervision" }],
  facts: [
    { value: "12", label: "findings detected per study" },
    { value: "6", label: "report languages" },
    { value: "58", label: "expert-labelled studies, never trained on" },
    { value: "0.863", label: "macro AUC on the expert-labelled set" },
  ],
  problem: [
    "Expert image labels are scarce, while almost every scan comes with a report. In this challenge the reports are free text in Spanish, English, German, Dutch, French and Italian, and only 58 studies carry expert labels.",
    "The question was whether twelve findings, from ACL tears to fractures, can be detected on MRI when no expert-labelled image is ever used for training.",
  ],
  approach: [
    {
      title: "Three independent report readers",
      body: "A rule-based labeller with a negation check, MedGemma-4B, and a 27B Qwen fine-tune served locally with Ollama on a laptop each turn every report into twelve scores between 0 and 1.",
    },
    {
      title: "Soft labels by averaging",
      body: "The three scores are averaged into one soft label per finding. Where the rule-based reader finds no mention, its blank is skipped.",
    },
    {
      title: "A 2.5D image model with one attention map per finding",
      body: "Each study becomes a fixed stack of 64 slices across five view slots. Windows of three neighbouring slices pass through an ImageNet-pretrained ConvNeXt-Tiny, and every finding has its own attention over all windows.",
    },
    {
      title: "Expert labels only choose the epoch",
      body: "The 58 expert-labelled studies are never used for training. They select the best epoch and score the report readers.",
    },
  ],
  results: {
    lede: "The quality of the labels set the ceiling. Adding the third report reader raised the hidden-test AUC from 0.842 to 0.865, more than any change to the image model.",
    figures: [
      {
        kind: "bars",
        title: "Report readers, macro AUC against 58 expert-labelled studies",
        rows: [
          { label: "Rule-based", value: 0.683 },
          { label: "MedGemma-4B", value: 0.768 },
          { label: "Qwen 27B, local", value: 0.858 },
          { label: "Average of three", value: 0.87, highlight: true },
        ],
      },
      {
        kind: "bars",
        title: "Image model, macro AUC on the hidden test set",
        rows: [
          { label: "Two-reader labels, 256 px", value: 0.842 },
          { label: "Two-reader labels, 384 px", value: 0.839 },
          { label: "Three-reader labels, 256 px", value: 0.865 },
          { label: "Three-reader labels, 384 px", value: 0.88, highlight: true },
        ],
      },
      {
        kind: "table",
        title: "Changes that did not help",
        columns: ["Change to the three-reader model", "Macro AUC, expert set"],
        rows: [
          ["Reference: three-reader labels, 256 px", "0.854"],
          ["Refined Qwen prompt", "0.849"],
          ["Left and right knee alignment", "0.848"],
          ["ConvNeXt-Small backbone", "0.806"],
          ["Agreement-weighted loss", "0.802"],
        ],
        note: "A larger backbone scored lower than the reference on the expert-labelled studies.",
      },
    ],
  },
  limits: [
    "Only 58 expert-labelled studies, so small differences between runs are uncertain.",
    "All test data come from the same challenge. There is no external test set.",
    "Scores are not calibrated, and the model may have learnt site-specific patterns.",
    "The model relies mostly on sagittal fluid-sensitive images, even for the MCL, which radiologists read on coronal images.",
    "A research prototype, not a diagnostic tool.",
  ],
};
