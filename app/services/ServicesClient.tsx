"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import Image from "next/image";
import { motion } from "framer-motion";
import { Plane, SprayCanIcon, FileCheck, Fuel, Sparkles, Navigation, ArrowRight } from "lucide-react";
import Link from "next/link";

const servicesList = [
  { id: "ground-handling", icon: Plane, title: "Ground Handling", desc: "Premium handling services across the UAE and globally. Tarmac coordination, passenger escort, and rapid turnarounds.", link: "/trip-support" },
  { id: "cleaning", icon: SprayCanIcon, title: "Aircraft Cleaning", desc: "Expert interior and exterior detailing using specialized aviation-grade products to maintain asset value.", link: "/services" },
  { id: "permits", icon: FileCheck, title: "Overflight Permits", desc: "Rapid acquisition of diplomatic, overflight, and landing permits utilizing strong civil aviation relationships.", link: "/trip-support" },
  { id: "fuel", icon: Fuel, title: "Aviation Fuel", desc: "Competitive global fueling solutions. Jet A-1 supply with credit facilities and tax exemption handling.", link: "/fuel" },
  { id: "concierge", icon: Sparkles, title: "VIP Concierge", desc: "Luxury ground transport, 5-star catering, and executive hotel accommodations arranged specifically for VVIPs.", link: "/services" },
  { id: "dispatch", icon: Navigation, title: "Flight Planning", desc: "Computerized flight plans, ATC filing, NOTAM analysis, and continuous weather monitoring by licensed dispatchers.", link: "/trip-support" },
];

export default function ServicesClient() {
  return (
    <main className="bg-bg-primary min-h-screen pt-20">
      <section className="bg-bg-soft py-40 text-center border-b border-slate-200 relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 0.05 }}
          className="absolute inset-0 z-0 pointer-events-none"
        >
          <Image src="/luxury_jet_interior_clean_1774543163999.png" alt="Luxury Background" fill className="object-cover" />
        </motion.div>
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <span className="inline-block px-5 py-2 rounded-full bg-blue-50 text-brand-primary text-sm font-bold tracking-wide mb-8 border border-blue-100">
            Comprehensive Solutions
          </span>
          <h1 className="heading-xl text-neutral-900 mb-8 leading-[1.05]">
            Premium <span className="text-brand-primary">Services</span>
          </h1>
          <p className="body-lg max-w-2xl mx-auto text-slate-500 font-medium font-medium">
            Delivering unparalleled service standards across every touchpoint of your flight operation. Clean, transparent, and absolutely seamless.
          </p>
        </div>
      </section>

      <SectionWrapper className="bg-bg-primary">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {servicesList.map((svc, i) => (
             <motion.div 
               key={i} 
               id={svc.id}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.5, delay: i * 0.1 }}
               className="bg-white border border-slate-200 rounded-3xl p-10 hover:border-brand-primary transition-all group flex flex-col justify-between min-h-[380px] shadow-sm hover:shadow-md"
             >
                <Link href={svc.link} className="block h-full">
                  <div>
                    <div className="w-16 h-16 rounded-2xl bg-bg-soft flex items-center justify-center mb-8 border border-slate-200 group-hover:border-brand-primary transition-colors shadow-sm">
                      <svc.icon className="text-brand-primary" size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-neutral-900 mb-4">{svc.title}</h3>
                    <p className="text-slate-500 leading-relaxed font-medium">{svc.desc}</p>
                  </div>
                  <div className="mt-8 text-brand-primary text-sm font-bold tracking-widest uppercase flex items-center gap-2 group-hover:gap-3 transition-all">
                     Learn More <ArrowRight size={16} />
                  </div>
                </Link>
             </motion.div>
          ))}
        </div>
      </SectionWrapper>
    </main>
  );
}
