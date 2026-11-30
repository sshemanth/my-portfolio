import type { Project } from "../types";

/** Sources: sshemanth/brats2026 and sshemanth/brats-mets-primus-rc READMEs, and the MICCAI 2026 paper. */
export const brainMetastasis: Project = {
  slug: "brain-metastasis",
  index: "01",
  domain: "medical-imaging",
  title: "Region-aware segmentation of post-treatment brain metastases",
  cardTitle: "Finding the resection cavities a standard nnU-Net misses",
  summary:
    "A region-aware nnU-Net for post-treatment brain metastasis MRI that more than doubled resection cavity detection on the official BraTS 2026 validation platform.",
  status: "MICCAI 2026",
  year: "2026",
  context: "BraTS-METS 2026 challenge · MICCAI 2026 Workshops and Challenges",
  metric: { from: "0.238", value: "0.586", label: "Resection cavity instance F1, official validation platform" },
  cardFigure: {
    kind: "pairs",
    title: "Official BraTS 2026 validation platform",
    legend: ["Standard nnU-Net", "This work"],
    rows: [
      { label: "Cavity, instance F1", from: 0.238, to: 0.586 },
      { label: "Cavity, Dice", from: 0.459, to: 0.578 },
      { label: "Tumour core, Dice", from: 0.659, to: 0.713 },
      { label: "Enhancing tumour, Dice", from: 0.656, to: 0.698 },
      { label: "Whole tumour, Dice", from: 0.636, to: 0.663 },
    ],
  },
  tags: ["PyTorch", "nnU-Net v2", "Primus V3-S", "Segmentation", "Docker"],
  links: [
    { label: "Paper", href: "https://papers.miccai.org/miccai-2026-sat/paper/BraTS_METS_008.pdf" },
    { label: "Abstract", href: "https://papers.miccai.org/miccai-2026-sat/BraTS_METS_008.html" },
    { label: "Code", href: "https://github.com/sshemanth/brats2026" },
    { label: "Follow-up code", href: "https://github.com/sshemanth/brats-mets-primus-rc" },
  ],
  facts: [
    { value: "1,296", label: "training cases from eight institutions" },
    { value: "4", label: "regions predicted jointly" },
    { value: "5", label: "folds averaged as probabilities" },
    { value: "137.59 → 88.10 mm", label: "resection cavity HD95" },
  ],
  problem: [
    "After a brain metastasis is removed, the resection cavity has to be outlined on MRI together with whatever tumour remains. Cavities are small, low-contrast, irregular in shape and underrepresented in the training data, and a standard nnU-Net delineates them poorly.",
    "On the official BraTS 2026 validation platform, a standard nnU-Net reached an instance F1 of 0.238 on resection cavities, against 0.74 to 0.76 on the three tumour regions.",
  ],
  approach: [
    {
      title: "One network, four regions",
      body: "A Residual Encoder U-Net (Large) in nnU-Net v2 predicts whole tumour, tumour core, enhancing tumour and resection cavity together from four co-registered MRI sequences: T1, T1ce, T2 and FLAIR.",
    },
    {
      title: "A loss that prices the rare region",
      body: "Each region gets an asymmetric Tversky term (0.75) and a weighted cross-entropy term (0.25). The cavity carries the highest region weight, 3.0, and its positive voxels count three times in the cross-entropy term.",
    },
    {
      title: "Five folds, averaged as probabilities",
      body: "Five independently trained folds are averaged before any threshold is applied. Tumour regions use a threshold of 0.50 and the cavity 0.45, both chosen on validation data.",
    },
    {
      title: "Rules that keep the label map consistent",
      body: "Enhancing tumour and cavity are constrained to lie inside the whole tumour, and cavity components smaller than 100 voxels are removed.",
    },
  ],
  results: {
    lede: "Scored on the official BraTS 2026 validation platform against a standard nnU-Net submitted to the same platform. The cavity gained the most; the three tumour regions improved by smaller margins.",
    figures: [
      {
        kind: "pairs",
        title: "Instance F1 by region",
        legend: ["Standard nnU-Net", "This work"],
        rows: [
          { label: "Resection cavity", from: 0.238, to: 0.586 },
          { label: "Tumour core", from: 0.744, to: 0.817 },
          { label: "Enhancing tumour", from: 0.759, to: 0.814 },
          { label: "Whole tumour", from: 0.745, to: 0.788 },
        ],
      },
      {
        kind: "pairs",
        title: "Lesion-wise Dice by region",
        legend: ["Standard nnU-Net", "This work"],
        rows: [
          { label: "Resection cavity", from: 0.459, to: 0.578 },
          { label: "Tumour core", from: 0.659, to: 0.713 },
          { label: "Enhancing tumour", from: 0.656, to: 0.698 },
          { label: "Whole tumour", from: 0.636, to: 0.663 },
        ],
      },
      {
        kind: "table",
        title: "HD95 in mm, lower is better",
        columns: ["Region", "Standard nnU-Net", "This work"],
        rows: [
          ["Resection cavity", "137.59", "88.10"],
          ["Tumour core", "87.10", "60.76"],
          ["Enhancing tumour", "84.65", "60.21"],
          ["Whole tumour", "87.71", "73.75"],
        ],
      },
      {
        kind: "table",
        title: "Instance F1 on lesions smaller than 27 mm³",
        columns: ["Region", "Standard nnU-Net", "This work"],
        rows: [
          ["Enhancing tumour", "0.443", "0.437"],
          ["Tumour core", "0.436", "0.442"],
          ["Whole tumour", "0.359", "0.308"],
          ["Resection cavity", "0.000", "0.000"],
        ],
        note: "The gains did not carry over to very small lesions.",
      },
    ],
  },
  followUp: {
    title: "Follow-up: recovering the cavities it still missed",
    lede: "The cavity was still the weakest region, so a second study changed what the model sees instead of the loss. A Primus V3-S transformer trains with the same loss, draws cavity cases twice as often and centres half of its forced-foreground patches on a cavity. Its probabilities are then averaged with the challenge model. This was a UTS research project supervised by Associate Professor Steve Ling.",
    figures: [
      {
        kind: "bars",
        title: "Resection cavity Dice, one fold of 260 held-out cases",
        rows: [
          { label: "Standard nnU-Net", value: 0.184 },
          { label: "Challenge model", value: 0.428 },
          { label: "Primus V3-S with cavity sampling", value: 0.495, highlight: true },
        ],
      },
      {
        kind: "bars",
        title: "Cavities found, lesion-level F1",
        rows: [
          { label: "Challenge model", value: 0.741, display: "0.741 · 30 of 45" },
          { label: "CNN and transformer ensemble", value: 0.8, display: "0.800 · 34 of 45", highlight: true },
        ],
      },
      {
        kind: "table",
        title: "Found and missed by cavity size",
        columns: ["Cavity volume", "Found", "Missed"],
        rows: [
          ["27 to 100 mm³", "3", "3"],
          ["100 to 1,000 mm³", "8", "10"],
          ["1,000 to 10,000 mm³", "13", "1"],
          ["Over 10,000 mm³", "7", "0"],
        ],
        note: "This breakdown counts 31 found and 14 missed, and was taken before the last post-processing change. Ten of the 14 missed cavities had a predicted probability below 0.1, too low for any threshold to recover. Three had been found by the model and then removed by the rule that kept cavities inside the whole tumour. The final post-processing drops that rule, and the 34 of 45 above is counted after that change.",
      },
    ],
    closing:
      "The ensemble's gain in cavity Dice over the challenge model is +0.032, with a patient-level bootstrap 95% interval of 0.005 to 0.065. These numbers come from one cross-validation fold and cannot be compared with the official validation scores above.",
  },
  limits: [
    "Lesions smaller than 27 mm³ did not improve. Cavity instance F1 at that size is 0.000 for both the baseline and this model.",
    "Cavity performance is still modest in absolute terms: an instance F1 of 0.586.",
    "No controlled ablation separates the loss, the backbone and the post-processing.",
    "The follow-up uses one fold, and its post-processing was tuned and tested on that same fold, so the tuned numbers are slightly optimistic.",
    "The original folds were not grouped by patient: 147 of the 260 validation cases come from patients with another scan in training. Those cases did not score higher than unseen patients. Patient-grouped splits are published in the follow-up repository.",
    "Generalisation beyond the official BraTS validation set is untested.",
  ],
  image: {
    src: "figures/brats-framework",
    width: 1600,
    height: 893,
    alt: "Framework diagram. Four MRI sequences pass through preprocessing into a residual encoder U-Net trained with a region-aware loss over five folds. At inference the folds are averaged, region-specific thresholds are applied and rule-based post-processing produces the final segmentation.",
    caption:
      "Framework figure from the paper. Training uses the region-weighted loss over five folds; inference averages the folds, applies a threshold per region and enforces the BraTS label hierarchy.",
  },
};
