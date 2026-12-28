"use client";

import { motion } from "motion/react";
import { ArrowDown, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { AsciiBackground } from "./AsciiBackground";
import { useLanguage } from "./LanguageProvider";

export function Hero() {
  const { lang } = useLanguage();
  const data = profile.localized[lang];
  const t = data.ui.hero;

  return (
    <section id="top" className="relative isolate overflow-hidden">
      <AsciiBackground />
      <div className="relative mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-center px-5 py-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface/80 px-3 py-1 font-mono text-xs text-muted"
        >
          <span className="h-2 w-2 rounded-full bg-accent" />
          {profile.name}
          <span className="text-border">|</span>
          <MapPin className="h-3.5 w-3.5" />
          {data.location}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
        >
          {t.prefix}{" "}
          <span className="font-serif font-normal italic text-accent">
            {t.highlight1}
          </span>{" "}
          {t.middle}{" "}
          <span className="font-serif font-normal italic text-accent">
            {t.highlight2}
          </span>{" "}
          {t.suffix}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 max-w-2xl text-lg text-muted"
        >
          {data.shortBio}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-wrap gap-3"
        >
          <a
            href="#projects"
            className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition hover:brightness-110"
          >
            {t.ctaProjects}
          </a>
          <a
            href="#contact"
            className="rounded-full border border-border px-6 py-3 text-sm font-semibold transition hover:border-accent hover:text-accent"
          >
            {t.ctaContact}
          </a>
        </motion.div>

        <a
          href="#stack"
          aria-label={t.scrollLabel}
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-muted md:block"
        >
          <ArrowDown className="h-5 w-5 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
