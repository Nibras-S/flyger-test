"use client";
import { useLang } from "./LangProvider";

export default function LangToggle() {
  const { lang, setLang } = useLang();

  return (
    <div
      className="lang-toggle-wrap fixed top-3 sm:top-5 right-4 sm:right-6 z-50 flex rounded-full overflow-hidden border border-silver/20 backdrop-blur-md"
      style={{ background: "rgba(0,28,84,0.55)" }}
    >
      {(["en", "ar"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`px-3 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-[11px] font-semibold tracking-widest uppercase transition-all duration-300 cursor-pointer ${
            lang === l
              ? "bg-silver/20 text-silver-bright"
              : "text-silver/50 hover:text-silver/80"
          }`}
          aria-pressed={lang === l}
          aria-label={`Switch to ${l === "en" ? "English" : "Arabic"}`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
