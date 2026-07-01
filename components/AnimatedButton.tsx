import { motion } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

type AnimatedButtonProps = HTMLMotionProps<"button"> & {
  children: ReactNode;
  variant?: "primary" | "ghost" | "danger";
};

export function AnimatedButton({
  children,
  className = "",
  variant = "primary",
  ...props
}: AnimatedButtonProps) {
  const variants = {
    primary: "shimmer bg-pearl text-ink shadow-glow",
    ghost: "border border-pearl/14 bg-pearl/[0.075] text-pearl shadow-[inset_0_1px_0_rgba(255,247,232,0.08)]",
    danger: "border border-vermilion/30 bg-vermilion/15 text-pink-50"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.018, y: -1 }}
      whileTap={{ scale: 0.94, y: 1 }}
      transition={{ type: "spring", stiffness: 520, damping: 30 }}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-[20px] px-4 py-3 text-sm font-black transition disabled:cursor-not-allowed disabled:opacity-45 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
