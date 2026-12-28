"use client";

import { Lightbulb } from "lucide-react";
import { profile } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { useLanguage } from "./LanguageProvider";
import { useTheme } from "./ThemeProvider";

export function Header() {
  const { lang, setLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const t = profile.localized[lang].ui.nav;

  const nav = [
    { href: "#projects", label: t.projects },
    { href: "#about", label: t.about },
    { href: "#stack", label: t.stack },
    { href: "#contact", label: t.contact },
  ];

  const themeLabel =
    lang === "en"
      ? theme === "light"
        ? "Switch to dark mode"
        : "Switch to light mode"
      : theme === "light"
        ? "Mudar para modo escuro"
        : "Mudar para modo claro";

  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <a href="#top" className="font-display text-lg font-semibold tracking-tight">
          {profile.firstName}
          <span className="text-accent">.</span>
        </a>
        <nav
          aria-label={t.ariaMain}
          className="hidden gap-1 rounded-full border border-border bg-surface/80 p-1 md:flex"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-1.5 text-sm text-muted transition hover:bg-surface-2 hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2.5 text-muted">
          <div
            role="group"
            aria-label="Language"
            className="flex items-center rounded-full border border-border bg-surface/80 p-0.5 font-mono text-xs"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`rounded-full px-2.5 py-1 transition ${
                lang === "en"
                  ? "bg-accent font-semibold text-accent-foreground"
                  : "text-muted hover:text-foreground"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("pt")}
              aria-pressed={lang === "pt"}
              className={`rounded-full px-2.5 py-1 transition ${
                lang === "pt"
                  ? "bg-accent font-semibold text-accent-foreground"
                  : "text-muted hover:text-foreground"
              }`}
            >
              PT
            </button>
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface/80 transition hover:border-accent"
          >
            <Lightbulb
              className={`h-4 w-4 transition ${
                theme === "light"
                  ? "fill-amber-400/30 text-accent"
                  : "text-muted"
              }`}
            />
          </button>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="transition hover:text-accent"
          >
            <GithubIcon className="h-5 w-5" />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="transition hover:text-accent"
          >
            <LinkedinIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
      <nav
        aria-label={t.ariaMobile}
        className="flex gap-1 overflow-x-auto px-5 pb-2 md:hidden"
      >
        {nav.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="shrink-0 rounded-full border border-border px-3.5 py-1 text-sm text-muted transition hover:text-foreground"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
