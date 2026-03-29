"use client";

import { useState } from "react";
import { useLang } from "./LangProvider";

export default function EmailSectionNew() {
  const { t, lang } = useLang();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = () => {
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) {
      setError(true);
      setTimeout(() => setError(false), 2000);
      return;
    }
    const subject = encodeURIComponent(
      "Launch Notification Request – Flyger Aviation Services"
    );
    const body = encodeURIComponent(
      `Hello,\n\nPlease add me to launch notification list.\n\nEmail: ${email}\n\nThank you.`
    );
    window.location.href = `mailto:Ops@flyger.aero?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <div className="w-full max-w-md mx-auto animate-fade-in-up delay-900">
      <p className="text-[10px] sm:text-xs tracking-[3px] sm:tracking-[4px] uppercase text-silver/55 mb-3 sm:mb-4 text-center">
        {t("Get notified when we launch", "أخبرني عند الإطلاق")}
      </p>

      <div className="relative group">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          placeholder={t("Enter your email", "أدخل بريدك الإلكتروني")}
          dir={lang === "ar" ? "rtl" : "ltr"}
          className={`w-full px-6 py-4 rounded-full text-white text-sm sm:text-base bg-white/10 backdrop-blur-md border-2 transition-all duration-300 outline-none font-montserrat tracking-wide ${
            error
              ? "border-red-400/60 shadow-[0_0_20px_rgba(255,100,100,0.15)]"
              : "border-silver/30 focus:border-silver/60 focus:shadow-[0_0_30px_rgba(200,212,232,0.2)]"
          } placeholder:text-silver/40`}
          aria-label={t("Email address", "البريد الإلكتروني")}
          disabled={submitted}
        />
        
        <button
          onClick={handleSubmit}
          disabled={submitted}
          className={`absolute right-2 top-1/2 -translate-y-1/2 px-8 py-3 rounded-full font-bold text-sm sm:text-base tracking-[2px] transition-all duration-300 transform-gpu ${
            submitted
              ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-[0_4px_20px_rgba(16,185,129,0.4)]"
              : "bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 hover:shadow-[0_6px_25px_rgba(59,130,246,0.4)] active:scale-95"
          } disabled:cursor-default disabled:opacity-75`}
          aria-label={t("Notify Me", "أخبرني")}
        >
          <span className="flex items-center gap-2">
            {submitted ? (
              <>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-8-8a1 1 0 00-1.414-1.414l8-8z" clipRule="evenodd" />
                </svg>
                {t("✓ Notified", "✓ تم الإخطار")}
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22.37l4.12 4.12A2 2 0 0021 22.27L21 20a2 2 0 002-2v-8a2 2 0 00-2-2h-4a2 2 0 00-2 2v8a2 2 0 002 2h4a2 2 0 002-2v-8a2 2 0 00-2-2z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 17h10" />
                </svg>
                {t("Notify Me", "أخبرني")}
              </>
            )}
          </span>
        </button>
      </div>

      {submitted && (
        <p className="mt-3 sm:mt-4 text-center text-[10px] sm:text-xs tracking-widest text-emerald-400 animate-fade-in">
          {t(
            "We'll notify you when we launch!",
            "سنبلك عند الإطلاق!"
          )}
        </p>
      )}
    </div>
  );
}
