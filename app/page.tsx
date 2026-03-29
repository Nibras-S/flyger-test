"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Plane, 
  FileCheck, 
  Fuel, 
  Radio, 
  Shield, 
  ArrowRight,
  Globe,
  Clock,
  CheckCircle2
} from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

const services = [
  { icon: Plane, title: "Ground Handling", desc: "Precision support across the UAE and global networks.", img: "/premium_white_jet_tarmac_1774543146574.png" },
  { icon: FileCheck, title: "Flight Permits", desc: "Immediate overflight and landing clearances.", img: "/aviation_tech_control_center_1774543183885.png" },
  { icon: Fuel, title: "Fuel Management", desc: "Competitive global rates for Jet A-1 and AVGAS.", img: "/luxury_jet_interior_clean_1774543163999.png" },
  { icon: Radio, title: "Flight Dispatch", desc: "24/7 route optimization and active flight monitoring.", img: "/aviation_tech_control_center_1774543183885.png" },
];

export default function HomePage() {
  return (
    <main className="bg-bg-primary min-h-screen">
      
      {/* ── HERO ── */}
      <section className="relative pt-48 pb-32 overflow-hidden flex items-center min-h-[90vh]">
        <Container size="lg" className="relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-left"
            >
              <span className="inline-block px-5 py-2 rounded-full bg-blue-50 text-brand-primary text-sm font-bold tracking-wide mb-8 border border-blue-100">
                Clean Aviation &middot; Tech Precision
              </span>
              <h1 className="heading-xl mb-8 text-neutral-900 leading-[1.05]">
                Elite Aviation Support.<br />
                <span className="text-brand-primary">Without Friction.</span>
              </h1>
              <p className="body-lg max-w-xl mb-12 text-slate-500 font-medium">
                Flyger Aviation Services delivers precision-driven ground handling, 
                flight permits, and fuel coordination across the UAE and global networks. 
                Built for speed, accuracy, and absolute control.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Link href="/contact" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full text-lg px-10 py-5">
                    Get Operational Support
                    <ArrowRight size={20} className="ml-2" />
                  </Button>
                </Link>
                <Link href="/services" className="w-full sm:w-auto">
                  <Button variant="outline" size="lg" className="w-full text-lg px-10 py-5">
                    Our Services
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative aspect-[4/5] lg:aspect-square rounded-[4rem] overflow-hidden shadow-2xl border-[12px] border-white"
            >
              <Image
                src="/premium_white_jet_tarmac_1774543146574.png"
                alt="Premium White Jet"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </motion.div>
          </div>
        </Container>
      </section>

      {/* ── TRUST/STATS ── */}
      <section className="py-24 bg-bg-soft border-y border-slate-200">
        <Container size="lg">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { value: "50+", label: "Countries Served" },
              { value: "24/7", label: "Active Operations" },
              { value: "99%", label: "Reliability Rate" },
              { value: "500+", label: "Daily Movements" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <p className="text-5xl md:text-6xl font-black text-neutral-900 mb-2">{stat.value}</p>
                <p className="text-brand-primary font-bold uppercase tracking-widest text-xs">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── SERVICES BENTO ── */}
      <section className="section-padding bg-white">
        <Container size="lg">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="heading-lg mb-6 text-neutral-900">Core Capabilities</h2>
            <p className="body-lg text-slate-500 font-medium">
              A comprehensive command center for every operational detail. We eliminate uncertainty through tech-enabled precision.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-[3rem] bg-bg-soft border border-slate-200 hover:border-brand-primary transition-all p-12 flex flex-col justify-between min-h-[450px]"
              >
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200 flex items-center justify-center mb-8 shadow-sm group-hover:border-brand-primary transition-colors">
                    <service.icon className="text-brand-primary" size={32} />
                  </div>
                  <h3 className="text-3xl font-bold text-neutral-900 mb-4">{service.title}</h3>
                  <p className="text-slate-500 leading-relaxed font-medium text-lg max-w-sm">{service.desc}</p>
                </div>
                
                <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-[3rem] overflow-hidden opacity-10 group-hover:opacity-40 group-hover:-translate-y-10 group-hover:-translate-x-10 transition-all duration-700">
                   <Image src={service.img} alt={service.title} fill className="object-cover" />
                </div>

                <div className="relative z-10 mt-8">
                  <Link href="/services" className="inline-flex items-center text-brand-primary font-bold uppercase tracking-widest text-sm hover:gap-2 transition-all">
                    Learn More <ArrowRight size={16} className="ml-2" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── VALUES / APPROACH ── */}
      <section className="section-padding bg-bg-soft border-t border-slate-200">
        <Container size="lg">
           <div className="grid lg:grid-cols-2 gap-24 items-center">
             <motion.div
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
             >
               <h2 className="heading-lg mb-8 text-neutral-900 leading-tight">Operational<br/>Intelligence</h2>
               <p className="body-lg mb-12 text-slate-500 font-medium">
                 Aviation demands zero margin for error. We utilize intelligent CRM dispatch systems integrated directly with global authorities to guarantee slot acquisition and fuel uplift without friction.
               </p>
               
               <div className="space-y-10">
                 {[
                   { title: "24/7 Command Center", icon: Clock, desc: "Immediate response times, globally synced dispatchers." },
                   { title: "Predictive Logistics", icon: Shield, desc: "We anticipate ATC and weather delays before they occur." },
                   { title: "Global Authority Hook", icon: Globe, desc: "Deep connections with regional CAAs and Slot coordinators." }
                 ].map((feature, i) => (
                   <div key={i} className="flex gap-6 items-start">
                     <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center flex-shrink-0 shadow-sm">
                       <feature.icon className="text-brand-primary" size={24} />
                     </div>
                     <div>
                       <h4 className="text-xl font-bold text-neutral-900 mb-2">{feature.title}</h4>
                       <p className="text-slate-500 font-medium leading-relaxed">{feature.desc}</p>
                     </div>
                   </div>
                 ))}
               </div>
             </motion.div>

             <motion.div
               initial={{ opacity: 0, x: 20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="relative aspect-square rounded-[4rem] overflow-hidden shadow-2xl border-[12px] border-white"
             >
                <Image
                  src="/aviation_tech_control_center_1774543183885.png"
                  alt="Aviation Control Center"
                  fill
                  className="object-cover"
                />
             </motion.div>
           </div>
        </Container>
      </section>

      {/* ── TESTIMONIAL / QUOTE ── */}
      <section className="section-padding bg-white">
        <Container size="sm">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-center"
          >
             <div className="flex justify-center mb-10 text-brand-primary/20">
                <Globe size={80} strokeWidth={1} />
             </div>
             <blockquote className="text-3xl md:text-4xl font-bold text-neutral-900 italic leading-tight mb-10">
               &ldquo;Flyger transformed our regional operations. Their slot coordination at DXB is unmatched.&rdquo;
             </blockquote>
             <cite className="text-brand-primary font-bold uppercase tracking-widest text-sm not-italic">
                &mdash; Global Charter Operator
             </cite>
          </motion.div>
        </Container>
      </section>

      {/* ── CTA ── */}
      <section className="section-padding bg-brand-primary text-white text-center rounded-t-[5rem]">
        <Container size="sm">
           <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
           >
             <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-8">Ready for Departure?</h2>
             <p className="text-blue-100 text-lg md:text-xl font-medium mb-12 max-w-2xl mx-auto leading-relaxed">
               Contact our 24/7 Operations Control Center for immediate handling estimates and strategic routing support.
             </p>
             <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
               <Link href="/contact" className="w-full sm:w-auto">
                  <button className="bg-white text-brand-primary font-bold px-12 py-5 rounded-full hover:bg-slate-50 transition-colors shadow-lg text-lg w-full sm:w-auto">
                    Request a Quote
                  </button>
               </Link>
               <a href="tel:+971522554468" className="w-full sm:w-auto">
                  <button className="border-2 border-white/30 text-white font-bold px-12 py-5 rounded-full hover:bg-white/10 transition-colors text-lg w-full sm:w-auto">
                    Call Operations
                  </button>
               </a>
             </div>
           </motion.div>
        </Container>
      </section>
    </main>
  );
}
