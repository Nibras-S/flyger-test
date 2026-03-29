"use client";

import { useCallback } from "react";

export const useHaptics = () => {
  const trigger = useCallback((style: "light" | "medium" | "heavy" = "light") => {
    if (typeof window !== "undefined" && "vibrate" in navigator) {
      const patterns = {
        light: [10],
        medium: [20],
        heavy: [35],
      };
      navigator.vibrate(patterns[style]);
    }
  }, []);

  return { trigger };
};
