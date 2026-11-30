'use client';

import { useState } from 'react';

export default function LearnCodeBlock({
  title,
  lang,
  raw,
  html,
}: {
  title?: string;
  lang: string;
  raw: string;
  html: string; // pre-rendered shiki HTML, dual-theme (CSS vars)
}) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(raw);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ponytail: silent fail, native copy unavailable on some mobile browsers
    }
  };

  return (
    <div className="my-5 overflow-hidden rounded-lg border border-border/60 bg-muted/20">
      {(title || lang) && (
        <div className="flex items-center justify-between border-b border-border/40 bg-muted/50 px-3 py-1.5 text-xs">
          <span className="font-mono text-muted-foreground">{title ?? lang}</span>
          <button
            type="button"
            onClick={copy}
            className="rounded px-2 py-0.5 text-muted-foreground transition hover:bg-muted hover:text-foreground"
            aria-label="Copy code"
          >
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      )}
      <div
        className="learn-code overflow-x-auto px-4 py-3 text-sm leading-relaxed"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
