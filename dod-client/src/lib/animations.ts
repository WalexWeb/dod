import type { Variants } from "framer-motion";

export const lineReveal: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, delay: i * 0.08, ease: "linear" },
  }),
};

export const panelIn: Variants = {
  hidden: { opacity: 0, scale: 0.985 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: [0.2, 0.8, 0.2, 1] },
  },
};
