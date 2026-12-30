"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "th";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("portfolio-lang");
      if (saved === "th" || saved === "en") {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem("portfolio-lang", next);
      document.documentElement.lang = next;
    } catch {
      // ignore storage errors
    }
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className="inline-flex items-center rounded-full border border-cyan-900/70 bg-[#061526]/80 p-0.5 text-[11px] font-medium"
      role="group"
      aria-label="Language switcher"
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        className={`cursor-pointer rounded-full px-2.5 py-1 transition ${
          lang === "en"
            ? "bg-cyan-400 text-[#030b14]"
            : "text-slate-400 hover:text-cyan-200"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("th")}
        className={`cursor-pointer rounded-full px-2.5 py-1 transition ${
          lang === "th"
            ? "bg-cyan-400 text-[#030b14]"
            : "text-slate-400 hover:text-cyan-200"
        }`}
      >
        TH
      </button>
    </div>
  );
}
