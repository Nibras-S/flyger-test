"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import { motion } from "framer-motion";
import { FileSearch, FileCheck, PlaneTakeoff, Activity, CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/Button";

const WORKFLOW_STEPS = [
  {
    icon: FileSearch,
    title: "1. Planning & Feasibility",
    desc: "Rigorous route analysis, payload calculations, and political/geographical risk assessments."
  },
  {
    icon: FileCheck,
    title: "2. Overflight & Landing Permits",
    desc: "Expedited acquisition of overflight, landing, and diplomatic clearances across all jurisdictions."
  },
  {
    icon: PlaneTakeoff,
    title: "3. Flight Dispatch",
    desc: "Optimized computerized flight plan generation, weather briefings, and NOTAM analysis."
  },
  {
    icon: Activity,
    title: "4. Diversion & Supervision",
    desc: "Live 24/7 active tracking with proactive rerouting if meteorological or ATC disruptions occur."
  },
  {
    icon: CheckCircle2,
    title: "5. Ground Supervision",
    desc: "On-site tarmac coordination ensuring fuel, catering, and handling timings are met precisely."
  },
  {
    icon: CheckCircle2,
    title: "6. Post-Flight & CRM",
    desc: "Automated invoice consolidation, post-flight reports, and continuous operational adjustments via our Smart CRM."
  }
];

export default function TripSupportPage() {
  return (
    <main className="bg-bg-primary min-h-screen">
      {/* Hero */}
      <section className="pt-40 pb-32 bg-bg-soft text-center border-b border-slate-200">
         <span className="inline-block px-5 py-2 rounded-full bg-blue-50 text-brand-primary text-sm font-bold tracking-wide mb-8 border border-blue-100">
          End-to-End Solutions
        </span>
        <h1 className="heading-xl text-neutral-900 mb-8">
          Global <span className="text-brand-primary">Trip Support</span>
        </h1>
        <p className="body-lg max-w-2xl mx-auto">
          Operational intelligence utilizing our robust CRM engine ensures precision execution from initial request to post-flight auditing.
        </p>
      </section>

      {/* Timeline UI */}
      <SectionWrapper className="bg-white">
        <div className="max-w-5xl mx-auto relative pt-10">
          
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[1px] bg-slate-200 hidden md:block" />
          
          <div className="space-y-24">
            {WORKFLOW_STEPS.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`flex flex-col md:flex-row items-center justify-between gap-12 ${
                  idx % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Content Box */}
                <div className="w-full md:w-[45%]">
                  <div className="bg-white border border-slate-200 p-10 rounded-3xl shadow-sm hover:shadow-md hover:border-brand-primary transition-all group">
                    <h3 className="text-2xl font-bold text-neutral-900 mb-4">{step.title}</h3>
                    <p className="text-slate-500 font-medium leading-relaxed">{step.desc}</p>
                  </div>
                </div>

                {/* Center Node */}
                <div className="w-auto flex justify-center hidden md:flex absolute left-1/2 -translate-x-1/2 z-10 bg-white p-4 rounded-full">
                  <div className="w-16 h-16 rounded-full bg-brand-primary flex items-center justify-center shadow-lg">
                    <step.icon className="text-white" size={28} />
                  </div>
                </div>

                {/* Empty Space for layout */}
                <div className="hidden md:block w-[45%]" />
              </motion.div>
            ))}
          </div>

        </div>
      </SectionWrapper>

      {/* Smart Operations CRM CTA */}
      <section className="py-24 bg-brand-primary text-center text-white">
         <div className="max-w-3xl mx-auto px-6">
            <h2 className="heading-lg mb-8 text-white">Powered by Smart CRM</h2>
            <p className="text-blue-100 text-lg mb-12 leading-relaxed">
              We leverage an advanced, AI-assisted aviation CRM to track preferences, optimize routes automatically, and maintain dynamic communication between dispatchers and crew without friction.
            </p>
            <Button size="lg" className="bg-white text-brand-primary hover:bg-slate-50 px-10 py-4 text-lg border-none">
               Learn More
            </Button>
         </div>
      </section>
    </main>
  );
}
