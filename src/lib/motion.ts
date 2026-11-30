/** Motion tokens. One place to tune how the interface moves. */
export const spring = {
  /** Card lift on hover. */
  card: { type: "spring", stiffness: 400, damping: 30 },
  /** Cards re-flowing when the filter changes, and the sliding filter pill. */
  layout: { type: "spring", stiffness: 500, damping: 40 },
  /** Magnetic buttons following the pointer. */
  magnetic: { stiffness: 250, damping: 18, mass: 0.5 },
} as const;

/** How far a magnetic button may travel, in pixels. */
export const MAGNETIC_RANGE = 6;
