"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import Button from "@/components/ui/Button";
import Image from "next/image";
import { Fuel, ShieldCheck, Globe, Droplets, ArrowRight } from "lucide-react";
import Link from "next/link";

const fuelTypes = [
  { name: "Jet A-1", icon: Droplets, desc: "Standard global aviation fuel, maintaining rigorous safety specs and flash point requirements." },
  { name: "JP-8", icon: ShieldCheck, desc: "Military-grade standard fuel with corrosion inhibitor and anti-icing additives." },
  { name: "AVGAS (100LL)", icon: Fuel, desc: "Consistent, high-quality aviation gasoline for piston-engine aircraft operations." }
];

export default function FuelClient() {
  return (
    <main className="bg-bg-primary min-h-screen">
      {/* Hero */}
      <section className="pt-48 pb-32 bg-bg-soft border-b border-slate-200 text-center">
        <span className="inline-block px-5 py-2 rounded-full bg-blue-50 text-brand-primary text-sm font-bold tracking-wide mb-8 border border-blue-100">
          Global Fuel Management
        </span>
        <h1 className="heading-xl text-neutral-900 mb-8 leading-[1.05]">
          Premium <span className="text-brand-primary">Aviation Fuel</span>
        </h1>
        <p className="body-lg max-w-2xl mx-auto mb-12 text-slate-500 font-medium">
          Leverage our global network for competitive pricing, reliable uplift, and uncompromising quality across commercial, private, and military operations.
        </p>
        <Link href="/consultancy">
          <Button size="lg" className="px-10 py-5 text-lg shadow-lg shadow-blue-100">
            Request Fuel Quote <ArrowRight className="ml-2" size={20}/>
          </Button>
        </Link>
      </section>

      {/* Fuel Types Bento */}
      <SectionWrapper className="bg-white">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="heading-lg text-neutral-900 mb-6 font-black">Available Grades</h2>
          <p className="body-lg text-slate-500 font-medium">Guaranteed quality, adhering strictly to global JIG standards.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-10">
          {fuelTypes.map((fuel, i) => (
             <div key={i} className="bg-bg-soft border border-slate-200 rounded-[2.5rem] p-12 hover:border-brand-primary transition-all group shadow-sm hover:shadow-md">
               <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200 flex items-center justify-center mb-8 shadow-sm group-hover:border-brand-primary transition-colors">
                 <fuel.icon className="text-brand-primary" size={32} />
               </div>
               <h3 className="text-2xl font-bold text-neutral-900 mb-4">{fuel.name}</h3>
               <p className="text-slate-500 font-medium leading-relaxed italic">&ldquo;{fuel.desc}&rdquo;</p>
             </div>
          ))}
        </div>
      </SectionWrapper>

      {/* Highlighting Features */}
      <SectionWrapper className="bg-bg-soft border-t border-slate-200 pb-40">
         <div className="grid lg:grid-cols-2 gap-24 items-center">
           <div>
             <h2 className="heading-lg text-neutral-900 mb-12">Why Source Fuel With Us?</h2>
             <ul className="space-y-12">
               {[
                 { title: "Competitive Pricing", desc: "Volume-based negotiations ensure you get the absolute best rates per liter or gallon globally." },
                 { title: "Tax Exemption Handling", desc: "Expert assessment to ensure qualified flights receive standard duties and tax exemptions." },
                 { title: "Uninterrupted Supply", desc: "Contingency planning guarantees fuel uplift even in challenging operational environments." }
               ].map((item, idx) => (
                 <li key={idx} className="flex gap-8 group">
                   <div className="mt-1 flex-shrink-0">
                     <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center shadow-sm group-hover:border-brand-primary transition-colors">
                       <ShieldCheck size={24} className="text-brand-primary" />
                     </div>
                   </div>
                   <div>
                     <h4 className="text-xl font-bold text-neutral-900 mb-2">{item.title}</h4>
                     <p className="text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                   </div>
                 </li>
               ))}
             </ul>
           </div>
           
           <div className="relative aspect-[4/5] md:aspect-auto md:h-[650px] rounded-[4rem] overflow-hidden shadow-2xl border-[12px] border-white group">
             <Image 
               src="/premium_white_jet_tarmac_1774543146574.png" 
               alt="Global Fuel Operations" 
               fill 
               className="object-cover transition-transform duration-1000 group-hover:scale-110" 
             />
             <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/90 via-transparent to-transparent opacity-60" />
             <div className="absolute inset-0 p-16 flex flex-col justify-end text-white">
                <Globe size={180} strokeWidth={1} className="text-white/10 absolute -right-4 -top-4 rotate-12" />
                <p className="text-8xl font-black mb-2 tracking-tighter">3,000+</p>
                <p className="text-blue-100 font-bold uppercase tracking-[0.3em] text-sm md:text-base">Active Airport Network</p>
             </div>
           </div>
         </div>
      </SectionWrapper>
    </main>
  );
}
