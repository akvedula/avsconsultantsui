import { useState } from "react";

export function CopyValue({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access can be blocked. The value is still selectable.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="min-h-11 rounded-full border-2 border-ink px-4 text-sm font-semibold hover:bg-ink hover:text-white"
    >
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      <span className="sr-only"> {label}</span>
    </button>
  );
}
