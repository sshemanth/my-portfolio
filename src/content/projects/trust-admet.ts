import type { Project } from "../types";

/** Source: sshemanth/trust-admet README (benchmark and external validation tables). */
export const trustAdmet: Project = {
  slug: "trust-admet",
  index: "04",
  domain: "molecular-ai",
  title: "TRUST-ADMET: molecular property prediction that reports its own reliability",
  cardTitle: "ADMET predictions that say when not to trust them",
  summary:
    "An open-source framework that benchmarks six model families on ADMET tasks and attaches calibration, applicability domain and uncertainty to every prediction.",
  status: "Zenodo DOI",
  year: "2026",
  context: "Research software · archived on Zenodo",
  metric: { value: "0.912", label: "External AUROC on B3DB, Random Forest" },
  cardFigure: {
    kind: "bars",
    title: "External validation on B3DB, AUROC",
    rows: [
      { label: "Random Forest", value: 0.912, highlight: true },
      { label: "XGBoost", value: 0.888 },
    ],
  },
  tags: ["PyTorch", "PyTorch Geometric", "RDKit", "ChemBERTa", "FastAPI", "Docker"],
  links: [
    { label: "Code", href: "https://github.com/sshemanth/trust-admet" },
    { label: "Software DOI", href: "https://doi.org/10.5281/zenodo.20997791" },
  ],
  facts: [
    { value: "6", label: "model families" },
    { value: "6", label: "benchmark datasets" },
    { value: "1,325", label: "train-overlap molecules removed" },
    { value: "6,482", label: "external molecules scored" },
  ],
  problem: [
    "High predictive accuracy alone is not enough for a molecular decision. Two molecules with the same predicted probability can differ sharply in reliability: one may sit outside the training chemical space, come from a poorly calibrated model, or split the models that score it.",
    "Benchmark repositories that report only AUROC or RMSE hide that difference.",
  ],
  approach: [
    {
      title: "Three representations, six models",
      body: "Morgan fingerprints feed Random Forest, XGBoost and an MLP; molecular graphs feed GCN and GIN; SMILES tokens feed ChemBERTa. All are evaluated on scaffold splits with fixed seeds.",
    },
    {
      title: "Trust as an output",
      body: "Every prediction is scored for calibration, applicability domain, conformal prediction, uncertainty from Monte Carlo dropout and ensemble disagreement, and explanations from SHAP, Integrated Gradients and GNNExplainer.",
    },
    {
      title: "External validation with the overlap removed",
      body: "Models trained on BBBP are tested on the independent B3DB set after removing the 1,325 molecules that also appear in the training data, which leaves 6,482 of 7,807.",
    },
    {
      title: "Shipped as tools",
      body: "The framework runs as a command-line interface, a FastAPI service and a Gradio interface, with Docker support.",
    },
  ],
  results: {
    lede: "No model family wins everywhere, which is the case for comparing them. Classical models lead on blood-brain barrier classification; the graph network leads on both regression tasks.",
    figures: [
      {
        kind: "bars",
        title: "External validation: BBBP-trained models on B3DB, AUROC",
        rows: [
          { label: "Random Forest", value: 0.912, highlight: true },
          { label: "XGBoost", value: 0.888 },
        ],
        note: "N = 6,482 after removing 1,325 molecules that overlap the training set.",
      },
      {
        kind: "bars",
        title: "BBBP scaffold split, test AUROC, mean across seeds",
        rows: [
          { label: "Random Forest", value: 0.874, highlight: true },
          { label: "MLP", value: 0.866 },
          { label: "XGBoost", value: 0.866 },
          { label: "ChemBERTa, 1 seed", value: 0.826 },
          { label: "GIN", value: 0.823 },
          { label: "GCN, 1 seed", value: 0.71 },
        ],
      },
      {
        kind: "table",
        title: "Regression on scaffold splits, RMSE, lower is better",
        columns: ["Model", "Lipophilicity", "Solubility"],
        rows: [
          ["GIN", "0.748", "1.843"],
          ["XGBoost", "0.890", "1.893"],
          ["MLP", "0.903", "1.950"],
          ["ChemBERTa, 1 seed", "0.912", "Not reported"],
          ["Random Forest", "0.966", "2.024"],
        ],
      },
    ],
  },
  limits: [
    "The 0.912 belongs to the Random Forest. XGBoost scored 0.888 on the same external set.",
    "External validation is reported for one task, blood-brain barrier permeability, and two classical models.",
    "ChemBERTa and GCN results come from a single seed.",
    "GIN varies widely across seeds on BBBP: AUROC 0.823 ± 0.069.",
  ],
};
