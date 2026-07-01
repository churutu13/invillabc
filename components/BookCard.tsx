"use client";

import Image from "next/image";
import { CalendarDays, MessageCircle, Sparkles, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedButton } from "./AnimatedButton";
import { GlassPanel } from "./GlassPanel";
import { ProgressRing } from "./ProgressRing";

type BookCardProps = {
  title: string;
  author: string;
  pages: number;
  cover: string;
  meeting: string;
  averageProgress: number;
  onProgress: () => void;
  onDiscuss: () => void;
  onPredict: () => void;
};

export function BookCard({
  title,
  author,
  pages,
  cover,
  meeting,
  averageProgress,
  onProgress,
  onDiscuss,
  onPredict
}: BookCardProps) {
  return (
    <GlassPanel className="min-w-0 overflow-hidden p-4">
      <div className="absolute -right-20 -top-16 h-44 w-44 rounded-full bg-vermilion/16 blur-3xl" />
      <div className="absolute left-6 top-0 h-px w-32 bg-gradient-to-r from-transparent via-pearl/35 to-transparent" />
      <div className="flex gap-4">
        <motion.div
          animate={{ y: [0, -5, 0], rotate: [0, -0.8, 0.4, 0] }}
          whileTap={{ scale: 0.97, rotate: -1.5 }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="relative h-44 w-28 shrink-0 overflow-hidden rounded-[24px] border border-pearl/18 shadow-glow"
        >
          <Image src={cover} alt="" fill priority sizes="112px" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/35 to-transparent" />
        </motion.div>

        <div className="flex min-w-0 flex-1 flex-col justify-between py-1">
          <div>
            <div className="mb-2 inline-flex rounded-full border border-pearl/12 bg-pearl/[0.075] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.24em] text-lilac/90">
              Libro attuale
            </div>
            <h1 className="break-words text-xl font-black leading-tight text-pearl">{title}</h1>
            <p className="mt-1 text-sm text-pearl/62">{author}</p>
            <p className="mt-3 text-xs text-pearl/48">{pages} pagine</p>
          </div>
          <div className="mt-4 flex items-center gap-2 rounded-full border border-pearl/10 bg-black/18 px-3 py-2 text-xs text-pearl/72">
            <CalendarDays size={15} className="text-cyanSoft" />
            {meeting}
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-[auto_1fr] items-center gap-4 rounded-[26px] border border-pearl/12 bg-black/20 p-4 shadow-[inset_0_1px_0_rgba(255,247,232,0.06)]">
        <ProgressRing value={averageProgress} />
        <div>
          <p className="text-sm font-black text-pearl">Progresso medio del gruppo</p>
          <p className="mt-2 text-xs leading-relaxed text-pearl/56">
            Il club sta leggendo con un ritmo solido. Mancano poche pagine alla prossima soglia condivisa.
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3">
        <AnimatedButton onClick={onProgress} className="min-w-0">
          <TrendingUp size={17} />
          Aggiorna progresso
        </AnimatedButton>
        <div className="grid grid-cols-2 gap-3">
          <AnimatedButton variant="ghost" onClick={onDiscuss} className="min-w-0 px-3 text-xs">
            <MessageCircle size={17} />
            Discussioni
          </AnimatedButton>
          <AnimatedButton variant="ghost" onClick={onPredict} className="min-w-0 px-3 text-xs">
            <Sparkles size={17} />
            Predizioni
          </AnimatedButton>
        </div>
      </div>
    </GlassPanel>
  );
}
