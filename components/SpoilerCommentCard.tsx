"use client";

import { Lock, Unlock } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { AnimatedButton } from "./AnimatedButton";
import type { Comment, Member } from "@/lib/types";

type SpoilerCommentCardProps = {
  comment: Comment;
  author?: Member;
  currentPage: number;
  onUnlock: () => void;
};

export function SpoilerCommentCard({ comment, author, currentPage, onUnlock }: SpoilerCommentCardProps) {
  const locked = comment.page > currentPage && !comment.unlocked;

  return (
    <motion.div layout className="rounded-[26px] border border-pearl/12 bg-pearl/[0.06] p-4 shadow-[inset_0_1px_0_rgba(255,247,232,0.07)]">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-lilac text-xs font-black text-ink shadow-[0_0_22px_rgba(248,182,106,0.18)]">
            {author?.avatar ?? "BC"}
          </span>
          <div>
            <p className="text-sm font-semibold text-pearl">{author?.name ?? "Club"}</p>
            <p className="text-[11px] text-pearl/45">Pagina {comment.page}</p>
          </div>
        </div>
        {locked ? <Lock size={17} className="text-lilac" /> : <Unlock size={17} className="text-cyanSoft" />}
      </div>

      <AnimatePresence mode="wait">
        {locked ? (
          <motion.div
            key="locked"
            initial={{ opacity: 0.9, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, filter: "blur(8px)" }}
            className="rounded-2xl border border-lilac/22 bg-lilac/10 p-4 text-center"
          >
            <p className="font-black text-pearl">Spoiler nascosto</p>
            <p className="mt-1 text-xs text-pearl/50">Questo commento supera la tua pagina attuale.</p>
            <AnimatedButton variant="ghost" className="mt-3 min-h-9 px-3 py-2 text-xs" onClick={onUnlock}>
              Sblocca spoiler
            </AnimatedButton>
          </motion.div>
        ) : (
          <motion.p
            key="open"
            initial={{ opacity: 0, y: 8, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            className="text-sm leading-relaxed text-pearl/78"
          >
            {comment.text}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
