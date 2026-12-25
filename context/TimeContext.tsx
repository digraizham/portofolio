"use client";

import React, { createContext, useContext, useMemo, useSyncExternalStore } from "react";
import { getJakartaDateIso, getYearFromIso } from "@/lib/time";

export interface TimeContextValue {
  /** Current calendar date in Asia/Jakarta (WIB) as YYYY-MM-DD */
  todayIso: string;
  /** Current calendar year in Asia/Jakarta (WIB) */
  currentYear: number;
}

const FALLBACK_TODAY_ISO = "2026-12-25";

let cachedTodayIso: string = FALLBACK_TODAY_ISO;

function getClientTodayIso(): string {
  const latest = getJakartaDateIso(new Date());
  if (latest !== cachedTodayIso) {
    cachedTodayIso = latest;
  }
  return cachedTodayIso;
}

function getServerTodayIso(): string {
  return FALLBACK_TODAY_ISO;
}

function subscribeToDayChange(onStoreChange: () => void): () => void {
  const checkDate = () => {
    const latest = getJakartaDateIso(new Date());
    if (latest !== cachedTodayIso) {
      cachedTodayIso = latest;
      onStoreChange();
    }
  };

  const intervalId = window.setInterval(checkDate, 60_000);
  const handleVisibilityChange = () => {
    if (document.visibilityState === "visible") {
      checkDate();
    }
  };

  document.addEventListener("visibilitychange", handleVisibilityChange);

  return () => {
    window.clearInterval(intervalId);
    document.removeEventListener("visibilitychange", handleVisibilityChange);
  };
}

const TimeContext = createContext<TimeContextValue>({
  todayIso: FALLBACK_TODAY_ISO,
  currentYear: getYearFromIso(FALLBACK_TODAY_ISO),
});

export function TimeProvider({ children }: { children: React.ReactNode }) {
  const todayIso = useSyncExternalStore(
    subscribeToDayChange,
    getClientTodayIso,
    getServerTodayIso
  );

  const value = useMemo<TimeContextValue>(
    () => ({
      todayIso,
      currentYear: getYearFromIso(todayIso),
    }),
    [todayIso]
  );

  return <TimeContext.Provider value={value}>{children}</TimeContext.Provider>;
}

export function useTime(): TimeContextValue {
  return useContext(TimeContext);
}
