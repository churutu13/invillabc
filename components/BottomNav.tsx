"use client";

import { Home, MessageCircle, Sparkles, TrendingUp, Users } from "lucide-react";
import { motion } from "framer-motion";

export type Tab = "home" | "progress" | "discussions" | "predictions" | "club";

type BottomNavProps = {
  active: Tab;
  onChange: (tab: Tab) => void;
};

const tabs: Array<{ id: Tab; label: string; icon: typeof Home }> = [
  { id: "home", label: "Home", icon: Home },
  { id: "progress", label: "Progress", icon: TrendingUp },
  { id: "discussions", label: "Discussioni", icon: MessageCircle },
  { id: "predictions", label: "Predizioni", icon: Sparkles },
  { id: "club", label: "Club", icon: Users }
];

export function BottomNav({ active, onChange }: BottomNavProps) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 w-full max-w-[390px] px-4 pb-[calc(env(safe-area-inset-bottom)+14px)] sm:mx-auto">
      <div className="glass grid grid-cols-5 rounded-[30px] p-2 shadow-[0_18px_70px_rgba(0,0,0,0.46)]">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const selected = active === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChange(tab.id)}
              className="relative flex h-14 flex-col items-center justify-center gap-1 rounded-[23px] text-[10px] font-bold text-pearl/52"
              aria-label={tab.label}
            >
              {selected && (
                <motion.span
                  layoutId="active-tab"
                  className="absolute inset-0 rounded-[23px] bg-pearl/13 shadow-glow"
                  transition={{ type: "spring", stiffness: 430, damping: 32 }}
                />
              )}
              {selected && (
                <motion.span
                  layoutId="active-dot"
                  className="absolute top-1.5 h-1 w-5 rounded-full bg-vermilion"
                  transition={{ type: "spring", stiffness: 500, damping: 35 }}
                />
              )}
              <motion.span animate={selected ? { y: -1, scale: 1.05 } : { y: 0, scale: 1 }}>
                <Icon size={19} className={`relative ${selected ? "text-pearl" : "text-pearl/45"}`} />
              </motion.span>
              <span className={`relative max-w-full truncate px-1 ${selected ? "text-pearl" : ""}`}>
                {tab.id === "discussions" ? "Chat" : tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
