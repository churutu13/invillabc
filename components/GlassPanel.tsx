import { motion } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

type GlassPanelProps = HTMLMotionProps<"div"> & {
  children: ReactNode;
  delay?: number;
};

export function GlassPanel({ children, className = "", delay = 0, ...props }: GlassPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0.92, y: 10, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ y: -1 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`glass rounded-[30px] ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
