"use client";

import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { projectsByLang } from "@/data/projects";
import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./Reveal";

export function Projects() {
  const { lang } = useLanguage();
  const t = profile.localized[lang].ui.projects;
  const projects = projectsByLang[lang];

  const statusLabel = {
    concluido: t.statusCompleted,
    "em-andamento": t.statusInProgress,
  } as const;

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-20">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          {t.eyebrow}
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          {t.heading}
        </h2>
      </Reveal>

      {projects.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-dashed border-border p-10 text-center text-muted">
          {t.empty}
        </p>
      ) : (
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal
              key={p.slug}
              delay={i * 0.06}
              className={`flex flex-col rounded-2xl border bg-surface p-6 transition hover:border-accent/60 ${
                p.featured ? "border-accent/40" : "border-border"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-muted">{p.year}</span>
                <span className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted">
                  {statusLabel[p.status]}
                </span>
              </div>
              <h3 className="mt-3 font-display text-xl font-semibold">{p.title}</h3>
              <p className="mt-1 text-sm text-accent">{p.role}</p>
              <p className="mt-3 text-muted">{p.summary}</p>
              {p.highlights && p.highlights.length > 0 && (
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}
              <div className="mt-4 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-md bg-surface-2 px-2 py-1 font-mono text-xs text-muted"
                  >
                    {s}
                  </span>
                ))}
              </div>
              {(p.repoUrl || p.liveUrl) && (
                <div className="mt-5 flex gap-4 text-sm">
                  {p.repoUrl && (
                    <a
                      href={p.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-accent hover:underline"
                    >
                      {t.code} <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-accent hover:underline"
                    >
                      {t.demo} <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              )}
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
