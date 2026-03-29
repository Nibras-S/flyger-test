"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import Container from "@/components/ui/Container";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "approach", label: "Approach" },
  { id: "leadership", label: "Leadership" },
  { id: "careers", label: "Careers" },
  { id: "contact", label: "Contact" }
];

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      TABS.forEach((tab) => {
        const section = document.getElementById(tab.id);
        if (section) {
          const { offsetTop, offsetHeight } = section;
          if (scrollY >= offsetTop - 150 && scrollY < offsetTop + offsetHeight - 150) {
            setActiveTab(tab.id);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      window.scrollTo({ top: section.offsetTop - 100, behavior: "smooth" });
    }
  };

  return (
    <main className="bg-bg-primary min-h-screen">
      {/* Hero */}
      <section className="pt-48 pb-32 bg-bg-soft border-b border-slate-200 text-center relative overflow-hidden">
        <Container>
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 0.03 }}
            className="absolute inset-0 z-0 pointer-events-none"
          >
            <Image src="/luxury_jet_interior_clean_1774543163999.png" alt="Luxury Background" fill className="object-cover" />
          </motion.div>
          <div className="relative z-10">
            <h1 className="heading-xl mb-6 text-neutral-900 leading-[1.05]">
              Elite Aviation <span className="text-brand-primary">Support</span>
            </h1>
            <p className="body-lg max-w-2xl mx-auto text-slate-500 font-medium">
              Flyger Aviation Services is a premium global aviation support company built to simplify complex flight operations through speed, accuracy, and absolute operational control.
            </p>
          </div>
        </Container>
      </section>

      {/* Sticky Tabs */}
      <div className="sticky top-16 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 py-6 shadow-sm">
        <Container>
          <ul className="flex flex-wrap justify-center gap-3 md:gap-10">
            {TABS.map((tab) => (
               <li key={tab.id}>
                 <button
                   onClick={() => scrollTo(tab.id)}
                   className={`px-8 py-3 rounded-full text-sm font-black uppercase tracking-widest transition-all ${
                     activeTab === tab.id 
                       ? "bg-brand-primary text-white shadow-lg shadow-blue-200" 
                       : "text-slate-400 hover:text-neutral-900 hover:bg-slate-100"
                   }`}
                 >
                   {tab.label}
                 </button>
               </li>
            ))}
          </ul>
        </Container>
      </div>

      {/* Sections */}
      <div className="pb-32">
        <SectionWrapper id="overview" className="bg-bg-primary min-h-[70vh] flex items-center">
           <div className="grid md:grid-cols-2 gap-24 items-center">
             <div>
               <h2 className="heading-lg mb-10 text-neutral-900">Company Overview</h2>
               <p className="body-lg mb-6 text-slate-500 font-medium leading-relaxed">
                 Established to serve the most demanding sectors of the aviation industry, we provide end-to-end ground handling, flight support, and fuel management globally.
               </p>
               <p className="body-lg text-slate-500 font-medium leading-relaxed">
                 Our mission is to neutralize operational friction. We believe that global flight operations should be predictive, not reactive.
               </p>
             </div>
             <div className="relative aspect-square rounded-[4rem] overflow-hidden shadow-2xl border-[12px] border-white">
                <Image src="/premium_white_jet_tarmac_1774543146574.png" alt="Flyger Aviation Excellence" fill className="object-cover" />
                <div className="absolute inset-0 bg-brand-primary/10 mix-blend-overlay" />
             </div>
           </div>
        </SectionWrapper>

        <SectionWrapper id="approach" className="bg-bg-soft border-y border-slate-200 min-h-[60vh] flex items-center">
           <div className="max-w-4xl mx-auto text-center">
             <h2 className="heading-lg mb-8 text-neutral-900">Our Approach</h2>
             <p className="body-lg mb-8">
               We believe in proactive operational planning. Our custom Smart CRM handles the predictive logistics of your flight before it even departs. We eliminate common operational friction points using real-time data and deeply rooted local airport connections.
             </p>
           </div>
        </SectionWrapper>

        <SectionWrapper id="leadership" className="bg-bg-primary min-h-[60vh] flex items-center">
           <div className="w-full">
             <h2 className="heading-lg mb-16 text-center text-neutral-900">Executive Leadership</h2>
             <div className="grid md:grid-cols-3 gap-12">
               {[1,2,3].map((i) => (
                  <div key={i} className="bg-bg-soft rounded-3xl border border-slate-200 p-8 text-center hover:border-brand-primary transition-colors">
                    <div className="w-32 h-32 mx-auto bg-slate-200 rounded-full mb-6" />
                    <h4 className="text-neutral-900 font-bold text-xl mb-2">Executive Name</h4>
                    <p className="text-brand-primary font-semibold">Position Title</p>
                  </div>
               ))}
             </div>
           </div>
        </SectionWrapper>

        <SectionWrapper id="careers" className="bg-bg-soft border-y border-slate-200 min-h-[50vh] flex items-center justify-center text-center">
           <div className="max-w-2xl">
              <h2 className="heading-lg mb-6 text-neutral-900">Careers</h2>
              <p className="body-lg mb-10">
                Join a rapidly expanding team of aviation professionals dedicated to changing how global flight support is delivered.
              </p>
              <button className="bg-white text-brand-primary border border-brand-primary font-bold px-8 py-4 rounded-full hover:bg-slate-50 transition-colors">
                View Open Positions
              </button>
           </div>
        </SectionWrapper>

        <SectionWrapper id="contact" className="bg-brand-primary text-white min-h-[50vh] flex items-center justify-center text-center">
           <div className="max-w-2xl w-full">
              <h2 className="text-4xl md:text-5xl font-extrabold mb-8">Get in Touch</h2>
              <p className="text-blue-100 text-lg mb-12">
                Operations Contact: +971 52 255 4468<br/>
                Email: ops@flyger.aero
              </p>
              <button className="bg-white text-brand-primary font-bold px-10 py-5 rounded-full hover:bg-slate-50 transition-colors shadow-sm text-lg w-full sm:w-auto mt-4">
                Contact 24/7 Operations
              </button>
           </div>
        </SectionWrapper>
      </div>
    </main>
  );
}
