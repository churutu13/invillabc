"use client";

import { Star } from "lucide-react";
import { motion } from "framer-motion";
import type { RatingKey } from "@/lib/types";

type RatingCardProps = {
  label: string;
  ratingKey: RatingKey;
  value: number;
  average: number;
  onChange: (key: RatingKey, value: number) => void;
};

export function RatingCard({ label, ratingKey, value, average, onChange }: RatingCardProps) {
  return (
    <motion.div layout className="rounded-[26px] border border-pearl/12 bg-pearl/[0.06] p-4">
      <div className="mb-3 flex items-center justify-between">
        <p className="font-semibold text-pearl">{label}</p>
        <p className="text-xs text-pearl/48">media {average.toFixed(1)}</p>
      </div>
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <motion.button
            key={star}
            type="button"
            whileTap={{ scale: 0.78, rotate: -8 }}
            whileHover={{ y: -2 }}
            onClick={() => onChange(ratingKey, star)}
            className="grid h-10 w-10 place-items-center rounded-xl bg-pearl/[0.055]"
            aria-label={`${label}: ${star}`}
          >
            <Star
              size={21}
              fill={star <= value ? "#ff5a1f" : "transparent"}
              className={star <= value ? "text-vermilion drop-shadow" : "text-pearl/26"}
            />
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
