"use client";

import { useState } from "react";
import { useLang } from "./LangProvider";

export default function EmailSection() {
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
      `Hello,\n\nPlease add me to the launch notification list.\n\nEmail: ${email}\n\nThank you.`
    );
    window.location.href = `mailto:Ops@flyger.aero?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <div className="w-full max-w-md mx-auto animate-fade-in-up delay-900">
      <p className="text-[10px] sm:text-xs tracking-[3px] sm:tracking-[4px] uppercase text-silver/55 mb-2 sm:mb-3 text-center">
        {t("Get notified when we launch", "أخبرني عند الإطلاق")}
      </p>

      <div
        className={`email-form-row flex rounded-full overflow-hidden border transition-all duration-300 backdrop-blur-md ${
          error
            ? "border-red-400/60 shadow-[0_0_20px_rgba(255,100,100,0.15)]"
            : "border-silver/20 focus-within:border-silver/50 focus-within:shadow-[0_0_24px_rgba(200,212,232,0.1)]"
        }`}
        style={{ background: "rgba(255,255,255,0.05)" }}
      >
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          placeholder={t("Enter your email", "أدخل بريدك الإلكتروني")}
          dir={lang === "ar" ? "rtl" : "ltr"}
          className="email-input flex-1 bg-transparent border-none outline-none text-white text-xs sm:text-sm px-4 sm:px-6 py-3 sm:py-[14px] placeholder:text-silver/40 font-montserrat tracking-wide disabled:opacity-50"
          aria-label={t("Email address", "البريد الإلكتروني")}
          disabled={submitted}
        />
        <button
          onClick={handleSubmit}
          disabled={submitted}
          className={`notify-btn px-6 sm:px-7 py-3 sm:py-[14px] font-bold text-[11px] sm:text-xs tracking-[2px] sm:tracking-[2.5px] uppercase rounded-r-full border-none cursor-pointer transition-all duration-300 whitespace-nowrap disabled:cursor-default ${
            submitted
              ? "bg-emerald-600 text-white"
              : "text-silver-bright hover:shadow-[0_0_24px_rgba(200,212,232,0.2)] active:scale-95"
          }`}
          style={
            submitted
              ? { borderRadius: "0 50px 50px 0" }
              : {
                  background: "linear-gradient(135deg, #1a3a8a 0%, #0d2060 100%)",
                  borderRadius: "0 50px 50px 0",
                }
          }
          aria-label={t("Notify Me", "أخبرني")}
        >
          {submitted
            ? t("✓ Notified", "✓ تم الإخطار")
            : t("Notify Me", "أخبرني")}
        </button>
      </div>

      {submitted && (
        <p className="mt-2 sm:mt-3 text-center text-[10px] sm:text-xs tracking-widest text-emerald-400 animate-fade-in">
          {t(
            "We'll notify you when we launch!",
            "سنبلك عند الإطلاق!"
          )}
        </p>
      )}
    </div>
  );
}
