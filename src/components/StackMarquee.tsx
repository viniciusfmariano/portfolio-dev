"use client";

import { profile } from "@/data/profile";
import { useLanguage } from "./LanguageProvider";

export function StackMarquee() {
  const { lang } = useLanguage();
  const stack = profile.localized[lang].stack;
  const items = [...stack.core, ...stack.ai, ...stack.learning];
  const loop = [...items, ...items];

  return (
    <section
      id="stack"
      aria-label="Stack"
      className="relative my-6 scroll-mt-16 overflow-hidden py-10"
    >
      <div className="-rotate-2 border-y border-border bg-surface py-4">
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap font-mono text-sm uppercase tracking-widest text-muted">
          {loop.map((item, i) => (
            <span key={`${item}-${i}`} className="flex items-center gap-10">
              {item}
              <span className="text-accent">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
