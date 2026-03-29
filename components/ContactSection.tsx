"use client";
import { useLang } from "./LangProvider";

function EmailIcon() {
  return (
    <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
    </svg>
  );
}

export default function ContactSection() {
  const { t } = useLang();

  return (
    <div className="mt-4 sm:mt-6 text-center animate-fade-in-up delay-1000">
      {/* Labels */}
      <p className="text-[9px] sm:text-[10px] tracking-[3px] sm:tracking-[5px] uppercase text-silver/45 mb-0.5">
        {t("Flight Support Available Now", "دعم الرحلة متاح الآن")}
      </p>
      <p className="text-sm sm:text-base font-semibold tracking-[1px] sm:tracking-[2px] text-white mb-0.5">
        {t("Your Full Flight Support Is Ready", "دعمك الكامل جاهز")}
      </p>
      <p className="text-[10px] sm:text-[11px] tracking-[2px] sm:tracking-[3px] uppercase text-silver/50 mb-3 sm:mb-4">
        {t("Reach us at", "تواصل معنا")}
      </p>

      {/* Buttons */}
      <div className="contact-btns-wrap flex flex-wrap gap-2 sm:gap-3 justify-center">
        <a
          href="mailto:Ops@flyger.aero"
          className="contact-btn group flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 rounded-full border border-silver/20 text-silver-bright text-xs sm:text-sm font-medium tracking-wide no-underline backdrop-blur-md transition-all duration-300 hover:bg-silver/12 hover:border-silver/45 hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(0,0,0,0.35)]"
          style={{ background: "rgba(255,255,255,0.04)" }}
          aria-label="Send email to Ops@flyger.aero"
        >
          <EmailIcon />
          <span>Ops@flyger.aero</span>
        </a>

        <a
          href="tel:+000000000000"
          className="contact-btn group flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 rounded-full border border-silver/20 text-silver-bright text-xs sm:text-sm font-medium tracking-wide no-underline backdrop-blur-md transition-all duration-300 hover:bg-silver/12 hover:border-silver/45 hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(0,0,0,0.35)]"
          style={{ background: "rgba(255,255,255,0.04)" }}
          aria-label={t("Call Us Now", "اتصل بنا الآن")}
        >
          <PhoneIcon />
          <span>{t("Call Us Now", "اتصل بنا الآن")}</span>
        </a>
      </div>
    </div>
  );
}
