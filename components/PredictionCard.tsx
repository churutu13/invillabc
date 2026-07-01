"use client";

import { Eye, ShieldCheck } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { AnimatedButton } from "./AnimatedButton";
import type { Member, Prediction } from "@/lib/types";

type PredictionCardProps = {
  prediction: Prediction;
  author?: Member;
  canReveal: boolean;
  onReveal: () => void;
};

export function PredictionCard({ prediction, author, canReveal, onReveal }: PredictionCardProps) {
  const hidden = !prediction.revealed;

  return (
    <motion.div
      layout
      initial={{ opacity: 0.94, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-[30px] border border-pearl/12 bg-gradient-to-br from-pearl/[0.09] to-pearl/[0.035] p-4 shadow-[inset_0_1px_0_rgba(255,247,232,0.08)]"
    >
      <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-vermilion/18 blur-2xl" />
      <div className="relative flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-pearl">{author?.name ?? "Membro"}</p>
          <p className="text-[11px] uppercase tracking-[0.2em] text-lilac/70">{hidden ? "Sigillata" : "Rivelata"}</p>
        </div>
        <div className="grid h-11 w-11 place-items-center rounded-2xl border border-pearl/12 bg-black/22">
          <ShieldCheck size={19} className={hidden ? "text-lilac" : "text-cyanSoft"} />
        </div>
      </div>

      <div className="relative mt-4 rounded-2xl border border-pearl/10 bg-black/20 p-4">
        <AnimatePresence mode="wait">
          <motion.p
            key={hidden ? "hidden" : "revealed"}
            initial={{ opacity: 0, y: 6, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: hidden ? "blur(5px)" : "blur(0px)" }}
            exit={{ opacity: 0, y: -6 }}
            className={`text-sm leading-relaxed ${hidden ? "select-none text-pearl/62" : "text-pearl/82"}`}
          >
            {prediction.text}
          </motion.p>
        </AnimatePresence>
        {hidden && <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-pearl/12 to-transparent" />}
      </div>

      {hidden && (
        <AnimatedButton
          variant="ghost"
          disabled={!canReveal}
          onClick={onReveal}
          className="relative mt-4 w-full"
        >
          <Eye size={16} />
          {canReveal ? "Rivela predizione" : "Si apre a fine libro"}
        </AnimatedButton>
      )}
    </motion.div>
  );
}
