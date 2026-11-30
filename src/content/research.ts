import type { LinkItem } from "./types";

/** Sources: the profile README (publications, software, method notes, code availability) and the previous site. */

export const publication = {
  year: "2026",
  title: "Region-Aware Residual Encoder nnU-Net for Multi-Region Brain Metastasis Segmentation",
  authors: "Bollepalli, S. S. H.",
  venue:
    "Medical Image Computing and Computer Assisted Intervention, MICCAI 2026 Workshops and Challenges. Lecture Notes in Computer Science, vol. 17253. Springer Nature Switzerland.",
  links: [
    { label: "Paper", href: "https://papers.miccai.org/miccai-2026-sat/paper/BraTS_METS_008.pdf" },
    { label: "Abstract", href: "https://papers.miccai.org/miccai-2026-sat/BraTS_METS_008.html" },
    { label: "Code", href: "https://github.com/sshemanth/brats2026" },
  ] satisfies LinkItem[],
  caseStudy: "/work/brain-metastasis/",
  bibtex: `@inproceedings{bollepalli2026regionaware,
  title     = {Region-Aware Residual Encoder nnU-Net for Multi-Region Brain Metastasis Segmentation},
  author    = {Bollepalli, Sri Sai Hemanth},
  booktitle = {Medical Image Computing and Computer Assisted Intervention -- MICCAI 2026 Workshops and Challenges},
  series    = {Lecture Notes in Computer Science},
  volume    = {17253},
  publisher = {Springer Nature Switzerland},
  year      = {2026},
  url       = {https://papers.miccai.org/miccai-2026-sat/BraTS_METS_008.html}
}`,
};

export const software = [
  {
    title: "TRUST-ADMET",
    detail: "Trust-aware molecular property prediction. Zenodo, 2026.",
    doi: "10.5281/zenodo.20997791",
    href: "https://doi.org/10.5281/zenodo.20997791",
    caseStudy: "/work/trust-admet/",
  },
  {
    title: "AF-ECG-XAI",
    detail: "Code for the manuscript “Deep ECG Atrial Fibrillation Detectors Rely on Absent P-Waves Rather Than RR Irregularity”. Zenodo, v1.0.0, 2026.",
    doi: "10.5281/zenodo.24052057",
    href: "https://doi.org/10.5281/zenodo.24052057",
    caseStudy: "/work/af-ecg/",
  },
];

export const currentWork = {
  status: "In progress",
  title: "Lesion-level guarantees for brain metastasis segmentation",
  body: [
    "A better model still misses some lesions, and an average Dice score does not say which ones. I am applying conformal prediction to post-treatment brain metastasis MRI from BraTS-METS 2026, so that the model gives per-lesion statistical guarantees on what it detects and what it may miss.",
    "New models are being trained from scratch for this on patient-grouped splits only, so no patient appears in both training and testing. Coverage guarantees are the objective here, not yet a result.",
  ],
};

export const experience = [
  {
    years: "2026",
    title: "Research project, brain metastasis segmentation",
    detail:
      "University of Technology Sydney, supervised by Associate Professor Steve Ling. Cavity-focused transformer segmentation, missed-lesion analysis and patient-grouped splits.",
    href: "/work/brain-metastasis/",
  },
];

/** How every result on this site was produced. */
export const methodNotes = [
  {
    title: "External data stays external",
    body: "External test data is never used for training, threshold selection or model selection. Thresholds and seeds are fixed before the test set is touched, and each evaluation is fingerprinted with a SHA-256 hash of the model files.",
  },
  {
    title: "Splits follow the patient",
    body: "Splits are grouped by patient, with longitudinal checks and explicit removal of train overlap where the data permit it.",
  },
  {
    title: "Baselines are meant to be hard to beat",
    body: "Every result is reported against a simple baseline, and negative results are kept.",
  },
];

/** Reusable pieces published under an open licence. */
export const artifacts: LinkItem[] = [
  {
    label: "nnU-Net v2 trainer with the region-aware Tversky and BCE objective",
    href: "https://github.com/sshemanth/brats-mets-primus-rc/blob/main/nnunet_trainers/nnUNetTrainerCoreCavityV3ResEncL.py",
  },
  {
    label: "Primus V3-S trainer with cavity-weighted patch oversampling",
    href: "https://github.com/sshemanth/brats-mets-primus-rc/blob/main/nnunet_trainers/nnUNetTrainerPrimusV3S_RegionAwareRC.py",
  },
  {
    label: "Five-fold BraTS-METS splits grouped by patient",
    href: "https://github.com/sshemanth/brats-mets-primus-rc/blob/main/results/fold0/splits_final_grouped.json",
  },
  {
    label: "Rule-based knee MRI report labeller, six languages, with negation handling",
    href: "https://github.com/sshemanth/knee-mri-weak-supervision/blob/main/labelling/regex_labeler.py",
  },
  {
    label: "Applicability domain, conformal prediction and uncertainty modules",
    href: "https://github.com/sshemanth/trust-admet/tree/main/src/trust_admet/trust",
  },
];
