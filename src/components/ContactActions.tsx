"use client";

import { useState } from "react";
import { useLanguage } from "@/components/LanguageContext";
import { UI_TEXT } from "@/data/i18n";

const EMAIL = "nonpongyukaew@gmail.com";

export default function ContactActions() {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].contact;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex flex-wrap gap-3 text-xs">
      <a
        href="https://github.com/3071m"
        target="_blank"
        rel="noreferrer"
        className="rounded-full border border-cyan-900/80 bg-[#061526]/60 px-4 py-2 text-cyan-100 transition hover:border-cyan-500/50 hover:text-white"
      >
        GitHub ↗
      </a>
      <a
        href={`mailto:${EMAIL}`}
        className="rounded-full border border-cyan-900/80 bg-[#061526]/60 px-4 py-2 text-cyan-100 transition hover:border-cyan-500/50 hover:text-white"
      >
        {EMAIL}
      </a>
      <a
        href="tel:0917086519"
        className="rounded-full border border-cyan-900/80 bg-[#061526]/60 px-4 py-2 text-cyan-100 transition hover:border-cyan-500/50 hover:text-white"
      >
        091-708-6519
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="cursor-pointer rounded-full border border-cyan-500/30 bg-cyan-950/50 px-4 py-2 font-medium text-cyan-200 transition hover:border-cyan-400/60 hover:bg-cyan-900/50 hover:text-white"
      >
        {copied ? t.copied : t.copyEmail}
      </button>
    </div>
  );
}
