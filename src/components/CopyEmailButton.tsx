"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyEmailButtonProps {
  email: string;
}

/** Minimal rectangular clipboard trigger with transient confirmation state. */
export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex cursor-pointer items-center gap-2 border border-structure bg-chassis px-4 py-3 text-xs font-bold uppercase tracking-widest text-muted transition-colors hover:border-indicator hover:text-signal"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-green-500" />
          <span className="text-signal">Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 text-indicator" />
          <span>Copy Email</span>
        </>
      )}
    </button>
  );
}
