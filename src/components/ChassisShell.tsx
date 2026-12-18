import type { ReactNode } from "react";

interface ChassisShellProps {
  children: ReactNode;
}

/** Outer architectural grid canvas and 1px hairline-bordered 12-column chassis frame. */
export function ChassisShell({ children }: ChassisShellProps) {
  return (
    <div className="min-h-screen bg-void bg-grid-pattern px-3 py-4 sm:px-6 sm:py-8 md:px-10 md:py-12">
      <main className="mx-auto max-w-6xl border border-structure bg-structure shadow-[0_24px_80px_rgba(0,0,0,0.85)]">
        <div className="grid grid-cols-1 gap-px md:grid-cols-12">{children}</div>
      </main>
    </div>
  );
}

interface SectionDividerProps {
  icon: ReactNode;
  title: string;
  rightSlot?: ReactNode;
}

/** Full-width compact structural bar separating major chassis sections. */
export function SectionDivider({ icon, title, rightSlot }: SectionDividerProps) {
  return (
    <div className="col-span-1 flex items-center justify-between bg-chassis/95 px-4 py-3 sm:px-6 md:col-span-12">
      <div className="flex items-center gap-2.5">
        <span className="text-indicator" aria-hidden="true">
          {icon}
        </span>
        <h2 className="text-[11px] font-bold uppercase tracking-[0.22em] text-muted">
          {title}
        </h2>
      </div>
      {rightSlot}
    </div>
  );
}
