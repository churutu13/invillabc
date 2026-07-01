import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import type { Member, Quote as QuoteType } from "@/lib/types";

type QuoteCardProps = {
  quote: QuoteType;
  author?: Member;
};

export function QuoteCard({ quote, author }: QuoteCardProps) {
  return (
    <motion.div
      layout
      whileHover={{ y: -2 }}
      className="relative overflow-hidden rounded-[28px] border border-pearl/12 bg-pearl/[0.06] p-5 shadow-[inset_0_1px_0_rgba(255,247,232,0.07)]"
    >
      <div className="absolute -right-12 -top-12 h-28 w-28 rounded-full bg-vermilion/12 blur-3xl" />
      <Quote size={20} className="relative text-cyanSoft" />
      <p className="relative mt-4 text-lg font-semibold leading-snug text-pearl">“{quote.text}”</p>
      <div className="mt-5 flex items-center justify-between text-xs text-pearl/48">
        <span>{author?.name ?? "Club"}</span>
        <span>pagina {quote.page}</span>
      </div>
    </motion.div>
  );
}
