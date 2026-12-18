"use client";

import { useEffect, useState } from "react";
import {
  calculateRoleMonths,
  calculateTotalExperienceMonths,
  formatDuration,
  formatPeriodLabel,
  type ExperienceRange,
} from "@/lib/experience";

interface LiveTotalExperienceProps {
  ranges: ExperienceRange[];
  variant?: "short" | "long";
}

/**
 * Computes combined experience across all companies at runtime in the visitor's
 * browser so static deployments always stay accurate month over month.
 */
export function LiveTotalExperience({
  ranges,
  variant = "short",
}: LiveTotalExperienceProps) {
  const [label, setLabel] = useState(() =>
    formatDuration(calculateTotalExperienceMonths(ranges), variant)
  );

  useEffect(() => {
    const update = () => {
      setLabel(
        formatDuration(calculateTotalExperienceMonths(ranges, new Date()), variant)
      );
    };
    update();
    const timer = setInterval(update, 60 * 60 * 1000);
    return () => clearInterval(timer);
  }, [ranges, variant]);

  return <span suppressHydrationWarning>{label}</span>;
}

interface LiveRolePeriodProps {
  startDate: string;
  endDate: string | null;
}

/** Displays "APR 2025 :: PRESENT · 1 Yr 8 Mos" with live client duration. */
export function LiveRolePeriod({ startDate, endDate }: LiveRolePeriodProps) {
  const range: ExperienceRange = { startDate, endDate };
  const [duration, setDuration] = useState(() =>
    formatDuration(calculateRoleMonths(range), "short")
  );

  useEffect(() => {
    setDuration(
      formatDuration(calculateRoleMonths({ startDate, endDate }, new Date()), "short")
    );
  }, [startDate, endDate]);

  return (
    <span suppressHydrationWarning>
      {formatPeriodLabel(startDate, endDate)} · {duration}
    </span>
  );
}
