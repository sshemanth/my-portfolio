import type { DomainId, LinkItem } from "./types";

/**
 * Who the site is about. Sources: the GitHub profile, the profile README
 * (github.com/sshemanth/sshemanth) and the previous version of this site.
 */

export const site = {
  name: "Sri Sai Hemanth Bollepalli",
  /** Citation form, used where the full name does not fit. */
  shortName: "S. S. H. Bollepalli",
  role: "Medical image analysis",
  title: "Sri Sai Hemanth Bollepalli · Medical AI, tested where it fails",
  description:
    "Medical image segmentation and detection, checked on external hospitals, hidden test sets and simple baselines. MICCAI 2026 author, Master of AI at UTS Sydney, open to PhD positions.",
  /** Deployed origin plus base path, no trailing slash. Social cards and the sitemap resolve against it. */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://sshemanth.github.io/my-portfolio",
  email: "sshemanthbollepalli@gmail.com",
  location: "Sydney, Australia",
  affiliation: "University of Technology Sydney",
  status: "Open to PhD positions",
  github: "https://github.com/sshemanth",
  source: "https://github.com/sshemanth/my-portfolio",
  year: "2026",
} as const;

export const profiles: LinkItem[] = [
  { label: "GitHub", href: "https://github.com/sshemanth" },
  { label: "ORCID", href: "https://orcid.org/0009-0009-8684-6763" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sshemanth/" },
];

export const sections = [
  { id: "work", label: "Work" },
  { id: "research", label: "Research" },
  { id: "archive", label: "Archive" },
  { id: "about", label: "About" },
] as const;

export const domains: Record<DomainId, string> = {
  "medical-imaging": "Medical imaging",
  "clinical-signals": "Clinical signals",
  "molecular-ai": "Molecular AI",
  systems: "Systems",
  "applied-ml": "Applied ML",
};

/** Order of the filter chips. "Applied ML" exists only in the archive, so it has no chip. */
export const filterDomains: DomainId[] = ["medical-imaging", "clinical-signals", "molecular-ai", "systems"];

export const hero = {
  eyebrow: "Sri Sai Hemanth Bollepalli",
  headline: ["Medical AI,", "tested where", "it fails."],
  lede: "I build segmentation and detection models for medical imaging, then check what they learned: external hospitals, hidden test sets, and simple baselines that are hard to beat.",
  meta: [
    { key: "Status", value: "Open to PhD positions" },
    { key: "Based", value: "Sydney, Australia" },
    { key: "Now", value: "Master of AI, UTS · coursework completed" },
  ],
  /** Three results, each linking to the case study that explains it. */
  proof: [
    {
      from: "0.238",
      value: "0.586",
      label: "Resection cavity instance F1 against a standard nnU-Net, official BraTS 2026 validation platform",
      href: "/work/brain-metastasis/",
    },
    {
      value: "0.880",
      label: "Macro AUC on the RSNA 2026 knee MRI hidden test set, trained with no expert image labels",
      href: "/work/knee-mri/",
    },
    {
      value: "0.912",
      label: "External AUROC on B3DB (Random Forest) after removing 1,325 molecules that overlap the training set",
      href: "/work/trust-admet/",
    },
  ],
};

export const about = {
  heading: "Has the model learned the pathology, or a correlate of it?",
  body: [
    "I work on medical image segmentation and detection, weak supervision from clinical text, and validation under distribution shift. The question running through most of it is narrow. When a model performs well on held-out data, has it learned the pathology, or the scanner, the hospital and the referral pattern that travel with it?",
    "Each project here is an attempt to answer that for one task, using external validation, attribution testing and deliberately strong simple baselines. Where the honest answer is that a shortcut wins, that is reported as the finding.",
    "Alongside the research I build software where correctness is the product: a ledger whose records can be verified offline, and an accounting engine that never stores money as a float.",
  ],
  education: [
    {
      years: "2025 to 2027",
      title: "Master of Artificial Intelligence",
      detail: "University of Technology Sydney · expected 2027, coursework completed",
    },
    {
      years: "2020 to 2024",
      title: "B.Tech in Computer Science",
      detail: "Jawaharlal Nehru Technological University Kakinada",
    },
  ],
  /** Tools named in the profile README and the project READMEs. */
  stack: [
    { title: "Core", items: ["Python", "PyTorch", "nnU-Net v2", "MONAI", "timm", "scikit-learn"] },
    { title: "Models", items: ["ConvNeXt", "Primus V3-S", "MedGemma", "Qwen", "ChemBERTa", "PyTorch Geometric"] },
    {
      title: "Reliability",
      items: ["Conformal prediction", "Calibration", "Applicability domain", "Integrated Gradients", "SHAP", "Grad-CAM"],
    },
    { title: "Engineering", items: ["Docker", "FastAPI", "Weights & Biases", "TypeScript", "Node.js", "SQLite", "Terraform"] },
  ],
};

export const contact = {
  heading: "Open to PhD positions in medical image analysis.",
  body: "If your group works on segmentation, validation under distribution shift or uncertainty in clinical models, I would be glad to talk.",
};

/** Research interests, as stated in the profile README. */
export const interests =
  "Medical image segmentation and detection; weak supervision from clinical text; robustness and validation of machine learning under distribution shift; uncertainty quantification, calibration and conformal prediction; explainability tested for faithfulness.";
