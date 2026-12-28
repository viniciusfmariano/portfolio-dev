"use client";

import { profile } from "@/data/profile";
import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./Reveal";

export function FocusAreas() {
  const { lang } = useLanguage();
  const data = profile.localized[lang];
  const t = data.ui.focusAreas;

  return (
    <section className="mx-auto max-w-6xl px-5 py-10">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          {t.eyebrow}
        </p>
      </Reveal>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {data.areas.map((area, i) => (
          <Reveal
            key={area.title}
            delay={i * 0.06}
            className="rounded-2xl border border-border bg-surface p-6 transition hover:border-accent/60"
          >
            <span className="font-mono text-xs text-accent">0{i + 1}</span>
            <h3 className="mt-3 font-display text-lg font-semibold">
              {area.title}
            </h3>
            <p className="mt-2 text-sm text-muted">{area.description}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
