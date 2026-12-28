"use client";

import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./Reveal";

export function Contact() {
  const { lang } = useLanguage();
  const t = profile.localized[lang].ui.contact;
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable: mailto link remains active
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-20">
      <Reveal className="rounded-3xl border border-border bg-surface p-8 text-center sm:p-14">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          {t.eyebrow}
        </p>
        <h2 className="mx-auto mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-5xl">
          {t.heading}
        </h2>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition hover:brightness-110"
          >
            <Mail className="h-4 w-4" />
            {profile.email}
          </a>
          <button
            type="button"
            onClick={copy}
            className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm transition hover:border-accent hover:text-accent"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? t.copied : t.copyEmail}
          </button>
        </div>
        <div className="mt-8 flex items-center justify-center gap-5 text-muted">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm transition hover:text-accent"
          >
            <GithubIcon className="h-5 w-5" /> GitHub
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm transition hover:text-accent"
          >
            <LinkedinIcon className="h-5 w-5" /> LinkedIn
          </a>
        </div>
      </Reveal>
    </section>
  );
}
