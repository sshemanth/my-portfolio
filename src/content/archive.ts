import type { ArchiveItem } from "./types";

/** Smaller public repositories. Descriptions and figures come from each repository's README. */
export const archive: ArchiveItem[] = [
  {
    repo: "multimodal-lesion-diagnosis",
    name: "Multimodal skin lesion diagnosis",
    domain: "medical-imaging",
    description:
      "Eleven lesion classes from clinical and dermoscopic images plus patient metadata, for MILK10k / ISIC. Official score 0.515 from a 70/30 ConvNeXt-Base and EfficientNet-B0 ensemble. Swin backbones and external pretraining scored higher locally and lower on the hidden test.",
    tags: ["PyTorch", "ConvNeXt", "EfficientNet", "Docker"],
    year: "2026",
    href: "https://github.com/sshemanth/multimodal-lesion-diagnosis",
  },
  {
    repo: "metal-surface-defect-detection",
    name: "Industrial surface defect inspection",
    domain: "applied-ml",
    description:
      "YOLOv8 defect localisation on the NEU dataset across six defect classes, with a Streamlit operator dashboard, batch and video workflows and PDF quality reports.",
    tags: ["PyTorch", "YOLOv8", "Streamlit"],
    year: "2026",
    href: "https://github.com/sshemanth/metal-surface-defect-detection",
  },
  {
    repo: "abalone-age-classification",
    name: "Neuro-fuzzy age classification",
    domain: "applied-ml",
    description:
      "Abalone age in three classes, comparing feedforward networks, self-constructing neuro-fuzzy inference (SONFIN), XGBoost, LightGBM, CatBoost and a stacking ensemble. Stacking reaches 0.808.",
    tags: ["XGBoost", "SONFIN", "Streamlit"],
    year: "2026",
    href: "https://github.com/sshemanth/abalone-age-classification",
  },
  {
    repo: "chat-analyzer",
    name: "Chat analyzer",
    domain: "applied-ml",
    description:
      "Message volume, activity timelines, word frequency and sentiment trends from an exported chat log.",
    tags: ["Python", "Streamlit", "NLTK"],
    year: "2024",
    href: "https://github.com/sshemanth/chat-analyzer",
  },
];
