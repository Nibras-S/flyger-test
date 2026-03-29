"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  MapPin, 
  CheckCircle, 
  ArrowRight,
  Plane,
  Mail,
  Phone
} from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { Airport, getAllAirports } from "@/lib/airports";

interface AirportPageClientProps {
  airport: Airport;
}

export default function AirportPageClient({ airport }: AirportPageClientProps) {
  const otherAirports = getAllAirports().filter(a => a.code !== airport.code);

  return (
    <main className="bg-bg-primary min-h-screen">
      
      {/* ── HERO ── */}
      <section className="relative pt-40 pb-32 bg-bg-soft border-b border-slate-200 text-center overflow-hidden">
        <Container className="relative z-10 text-center max-w-4xl mx-auto">
           <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6 }}
             className="inline-flex justify-center items-center gap-2 px-5 py-2 rounded-full bg-blue-50 text-brand-primary text-sm font-bold tracking-wide border border-blue-100 mb-8"
           >
             <MapPin className="text-brand-primary" size={18} />
             {airport.city}, UAE
           </motion.div>
           
           <motion.h1
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, delay: 0.1 }}
             className="heading-xl text-neutral-900 mb-6"
           >
             <span className="text-brand-primary">{airport.code}</span> Operations
           </motion.h1>
           
           <motion.p
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, delay: 0.15 }}
             className="text-2xl font-bold text-slate-500 mb-8"
           >
             {airport.name}
           </motion.p>
           
           <motion.p
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, delay: 0.2 }}
             className="body-lg max-w-2xl mx-auto"
           >
             {airport.description}
           </motion.p>
        </Container>
      </section>

      {/* ── SEO CONTENT BLOCK ── */}
      <section className="section-padding bg-white">
        <Container>
          <div className="max-w-4xl mx-auto">
            <h2 className="heading-lg text-neutral-900 mb-8">Elite {airport.code} Ground Handling: Neutralizing Operational Friction</h2>
            <div className="prose prose-lg max-w-none text-slate-500 font-medium leading-relaxed">
              <p className="mb-8">
                Navigating the complexities of <strong className="text-neutral-900 font-bold">{airport.name} ({airport.code})</strong> requires more than just a permit—it requires a deeply integrated operational partner. At Flyger Aviation Services, we define our presence at {airport.code} through precision, speed, and absolute reliability. As one of the UAE&apos;s most critical aviation nodes, {airport.city} serves as a global bridge between East and West, demanding a level of sophistication in ground support that many generic providers simply cannot match.
              </p>
              
              <h3 className="text-3xl font-black text-neutral-900 mt-16 mb-8 uppercase tracking-tighter">Strategic Ground Handling UAE Excellence</h3>
              <p className="mb-8">
                Our <strong className="text-neutral-900 font-bold">Ground Handling UAE</strong> operations are built upon the philosophy of &ldquo;Tech-Driven Precision.&rdquo; For every flight arriving at {airport.code}, our 24/7 Operations Control Center (OCC) initiates a pre-flight logistical sequence that includes real-time slot monitoring, parking spot optimization, and direct coordination with local airport authorities. Whether you are operating a heavy cargo aircraft or a VVIP business jet, our teams on the ground at {airport.city} ensure that tarmac turnarounds are executed with microsecond accuracy. We handle the entire spectrum of ground support, from rapid refueling and waste management to specialized air-stairs and baggage handling systems tailored for high-profile passengers.
              </p>

              <h3 className="text-3xl font-black text-neutral-900 mt-16 mb-8 uppercase tracking-tighter">Advanced Aircraft Cleaning UAE Protocols</h3>
              <p className="mb-8">
                Protecting your aviation assets in the challenging Middle Eastern environment is a core priority. Our <strong className="text-neutral-900 font-bold">Aircraft Cleaning UAE</strong> division at {airport.code} utilizes only aviation-grade, eco-friendly chemical solutions approved by major manufacturers. From detailed exterior fuselage washing that removes corrosive desert sand and salt-air residue, to meticulous interior detailing of cabin surfaces, we ensure your aircraft leaves {airport.city} in showroom condition. Our cleaning crews are trained in deep-sanitization protocols and the care of delicate materials such as high-gloss wood veneers, fine leathers, and precious metal accents found in premium business jet configurations.
              </p>

              <h3 className="text-3xl font-black text-neutral-900 mt-16 mb-8 uppercase tracking-tighter">Diplomatic & Overflight Permit Precision</h3>
              <p className="mb-8">
                The regulatory landscape of the Middle East and surrounding flight information regions (FIRs) is dynamic. At {airport.code}, Flyger Aviation leverages its deeply rooted relationships with Civil Aviation Authorities (CAAs) to secure <strong className="text-neutral-900 font-bold">overflight and landing permits</strong> in record time. While others struggle with diplomatic roadblocks, our regulatory experts utilize direct-line access to ensure your flight path remains unobstructed. Our permit team works in tandem with our dispatchers, constantly analyzing NOTAMs and weather patterns to provide proactive rerouting solutions that save time and fuel.
              </p>

              <h3 className="text-3xl font-black text-neutral-900 mt-16 mb-8 uppercase tracking-tighter">VIP Concierge & Crew Support</h3>
              <p className="mb-8">
                Operational success depends on more than just the aircraft—it depends on the people. At {airport.code}, we provide comprehensive crew support including high-end HOTAC arrangements, secure airside-to-landside transfers, and dedicated crew lounges. For VVIP passengers, our concierge team monitors every detail, ensuring seamless immigration clearance, luxury ground transportation (limousines and armored vehicles as required), and gourmet 5-star catering delivered directly to the aircraft.
              </p>

              <p className="mt-16 pt-8 border-t border-slate-100 italic">
                Choose Flyger Aviation Services at {airport.code} for an operational experience where friction is eliminated, and excellence is the baseline standard. Our commitment to the UAE aviation industry ensures that your mission is handled with the highest degree of professionalism and technical care.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* ── SERVICES SPECIFIC TO AIRPORT ── */}
      <section className="section-padding bg-bg-soft border-y border-slate-200">
        <Container>
          <div className="grid lg:grid-cols-2 gap-20 items-start">
             <div>
                <h2 className="heading-lg text-neutral-900 mb-8">Services at {airport.code}</h2>
                <div className="grid sm:grid-cols-2 gap-6">
                  {airport.services.map((service, index) => (
                    <div key={index} className="flex items-center gap-4 p-5 bg-white border border-slate-200 rounded-2xl shadow-sm">
                      <CheckCircle className="text-brand-primary flex-shrink-0" size={24} />
                      <span className="text-neutral-900 font-bold">{service}</span>
                    </div>
                  ))}
                </div>
             </div>
             <div>
                <h2 className="heading-lg text-neutral-900 mb-8">Why Flyger at {airport.code}</h2>
                <div className="space-y-6">
                  {airport.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-5 p-6 bg-white border border-slate-200 rounded-3xl shadow-sm">
                      <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="text-brand-primary" size={20} />
                      </div>
                      <p className="text-slate-500 font-medium leading-relaxed pt-1">{feature}</p>
                    </div>
                  ))}
                </div>
             </div>
          </div>
        </Container>
      </section>

      {/* ── OTHER AIRPORTS ── */}
      <section className="section-padding bg-bg-primary">
        <Container>
          <div className="text-center mb-16">
            <h2 className="heading-lg text-neutral-900">We Also Operate At</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {otherAirports.map((otherAirport, index) => (
              <motion.div
                key={otherAirport.code}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Link
                  href={`/airports/${otherAirport.code.toLowerCase()}`}
                  className="block bg-bg-soft border border-slate-200 rounded-3xl p-8 text-center hover:border-brand-primary transition-colors group h-full shadow-sm"
                >
                  <div className="w-14 h-14 mx-auto mb-6 rounded-2xl bg-white border border-slate-200 flex items-center justify-center group-hover:border-brand-primary transition-colors">
                    <Plane className="text-brand-primary" size={24} />
                  </div>
                  <p className="text-2xl font-bold text-neutral-900 mb-2">
                    {otherAirport.code}
                  </p>
                  <p className="text-slate-500 font-medium">{otherAirport.city}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── CTA ── */}
      <section className="section-padding bg-brand-primary text-white text-center">
        <Container size="sm">
           <h2 className="heading-lg text-white mb-6">Request Support at {airport.code}</h2>
           <p className="text-blue-100 text-lg md:text-xl font-medium mb-12 max-w-2xl mx-auto leading-relaxed">
             Contact Flyger Aviation Services today for immediate operational support. Our 24/7 Operations Control Center is standing by.
           </p>
           <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
             <Link href="/contact" className="w-full sm:w-auto">
                <Button className="bg-white text-brand-primary hover:bg-slate-50 w-full py-5 px-10 text-lg border-none">
                  Request a Quote
                </Button>
             </Link>
             <a href="tel:+971522554468" className="w-full sm:w-auto">
                <Button variant="outline" className="border-2 border-white/30 text-white hover:bg-white/10 w-full py-5 px-10 text-lg">
                  Call Operations
                </Button>
             </a>
           </div>
        </Container>
      </section>

    </main>
  );
}
