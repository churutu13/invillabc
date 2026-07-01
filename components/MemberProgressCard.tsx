"use client";

import { motion } from "framer-motion";
import type { Member } from "@/lib/types";

type MemberProgressCardProps = {
  member: Member;
  pages: number;
  editable?: boolean;
  onChange?: (page: number) => void;
};

export function MemberProgressCard({ member, pages, editable, onChange }: MemberProgressCardProps) {
  const value = Math.round((member.page / pages) * 100);

  return (
    <motion.div
      layout
      whileTap={{ scale: 0.99 }}
      className="rounded-[26px] border border-pearl/12 bg-pearl/[0.06] p-4 shadow-[inset_0_1px_0_rgba(255,247,232,0.07)]"
    >
      <div className="flex items-center gap-3">
        <div
          className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-sm font-black text-ink"
          style={{ background: member.color }}
        >
          {member.avatar}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3">
            <p className="font-semibold text-pearl">{member.name}</p>
            <p className="text-xs text-pearl/52">
              p. {member.page} / {pages}
            </p>
          </div>
          <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-black/24">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${value}%` }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-gradient-to-r from-vermilion via-cyanSoft to-pearl shadow-[0_0_22px_rgba(255,90,31,0.28)]"
            />
          </div>
        </div>
      </div>
      {editable && (
        <input
          aria-label={`Pagina raggiunta da ${member.name}`}
          type="range"
          min={0}
          max={pages}
          value={member.page}
          onChange={(event) => onChange?.(Number(event.target.value))}
          className="mt-4 w-full"
        />
      )}
    </motion.div>
  );
}
