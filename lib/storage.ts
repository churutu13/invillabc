"use client";

import { demoState } from "./demo-data";
import type { ClubState } from "./types";

const STORAGE_KEY = "bookclub-companion-state-v1";

export function loadClubState(): ClubState {
  if (typeof window === "undefined") return demoState;

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return demoState;
    const parsed = JSON.parse(stored) as Partial<ClubState>;
    return { ...demoState, ...parsed, clubName: "InVillaBC" } as ClubState;
  } catch {
    return demoState;
  }
}

export function saveClubState(state: ClubState) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
