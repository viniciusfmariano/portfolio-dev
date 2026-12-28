"use client";

import { profile } from "@/data/profile";
import { useLanguage } from "./LanguageProvider";

export function Footer() {
  const { lang } = useLanguage();
  const t = profile.localized[lang].ui.footer;

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-8 text-sm text-muted sm:flex-row">
        <p>
          © {profile.currentYear} {profile.name}
        </p>
        <p className="font-mono text-xs">{t.builtWith}</p>
      </div>
    </footer>
  );
}
