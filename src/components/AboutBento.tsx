"use client";

import { profile } from "@/data/profile";
import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./Reveal";

export function AboutBento() {
  const { lang } = useLanguage();
  const data = profile.localized[lang];
  const t = data.ui.about;
  const years = profile.currentYear - profile.startYear;

  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-20">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          {t.eyebrow}
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          {t.heading}
        </h2>
      </Reveal>

      <div className="mt-10 grid gap-4 md:grid-cols-6">
        <Reveal className="rounded-2xl border border-border bg-surface p-6 md:col-span-4 md:row-span-2">
          <h3 className="font-display text-lg font-semibold">{t.cardTitle}</h3>
          <div className="mt-3 space-y-4 text-muted">
            {data.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {data.studies.length > 0 && (
            <ul className="mt-6 space-y-1 border-t border-border pt-4 text-sm text-muted">
              {data.studies.map((s) => (
                <li key={s}>
                  <span className="text-accent">›</span> {s}{" "}
                  <span className="opacity-60">{t.studiesSuffix}</span>
                </li>
              ))}
            </ul>
          )}
        </Reveal>

        <Reveal
          delay={0.05}
          className="rounded-2xl border border-border bg-surface p-6 md:col-span-2"
        >
          <p className="font-display text-5xl font-semibold text-accent">
            {years}+
          </p>
          <p className="mt-2 text-sm text-muted">{t.yearsCaption}</p>
        </Reveal>

        <Reveal
          delay={0.1}
          className="rounded-2xl border border-border bg-surface p-6 md:col-span-2"
        >
          <p className="font-display text-5xl font-semibold text-accent">
            {t.levelValue}
          </p>
          <p className="mt-2 text-sm text-muted">{t.levelCaption}</p>
        </Reveal>

        <Reveal
          delay={0.15}
          className="rounded-2xl border border-border bg-surface-2 p-6 md:col-span-3"
        >
          <div className="flex items-center gap-2 text-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
            {t.availabilityTitle}
          </div>
          <p className="mt-2 text-sm text-muted">{t.availabilityMeta}</p>
        </Reveal>

        <Reveal
          delay={0.2}
          className="rounded-2xl border border-border bg-surface-2 p-6 md:col-span-3"
        >
          <p className="font-display text-lg font-semibold">{t.ctaTitle}</p>
          <a
            href="#contact"
            className="mt-3 inline-block text-sm text-accent underline-offset-4 hover:underline"
          >
            {t.ctaLink}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
