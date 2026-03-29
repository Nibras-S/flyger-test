"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import SectionWrapper from "@/components/ui/SectionWrapper";

export default function ContactPage() {
  return (
    <main className="bg-bg-primary min-h-screen">
      {/* Hero */}
      <section className="pt-48 pb-32 bg-bg-soft border-b border-slate-200">
        <Container size="lg">
          <div className="max-w-3xl">
            <span className="inline-block px-5 py-2 rounded-full bg-blue-50 text-brand-primary text-sm font-bold tracking-wide mb-8 border border-blue-100">
              24/7 Response
            </span>
            <h1 className="heading-xl text-neutral-900 mb-8 leading-[1.05]">
              Contact Our<br />
              <span className="text-brand-primary">Operations Center</span>
            </h1>
            <p className="body-lg text-slate-500 font-medium">
              We operate around the clock to ensure your flight missions are executed without delay. Reach out via your preferred channel for immediate assistance.
            </p>
          </div>
        </Container>
      </section>

      {/* Contact Grid */}
      <SectionWrapper className="bg-white py-32">
        <div className="grid lg:grid-cols-2 gap-24">
          
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-lg text-neutral-900 mb-12">Global Support</h2>
            
            <div className="space-y-12">
              <div className="flex gap-8 items-start">
                <div className="w-16 h-16 rounded-[2rem] bg-bg-soft border border-slate-200 flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Phone className="text-brand-primary" size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-neutral-900 mb-2">Call Operations</h4>
                  <p className="text-slate-500 font-medium mb-4">Direct line for immediate slot and permit requests.</p>
                  <a href="tel:+971522554468" className="text-2xl font-black text-brand-primary hover:underline">
                    +971 52 255 4468
                  </a>
                </div>
              </div>

              <div className="flex gap-8 items-start">
                <div className="w-16 h-16 rounded-[2rem] bg-bg-soft border border-slate-200 flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Mail className="text-brand-primary" size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-neutral-900 mb-2">Email Dispatch</h4>
                  <p className="text-slate-500 font-medium mb-4">Send your schedule and fueling requirements.</p>
                  <a href="mailto:ops@flyger.aero" className="text-2xl font-black text-brand-primary hover:underline">
                    ops@flyger.aero
                  </a>
                </div>
              </div>

              <div className="flex gap-8 items-start">
                <div className="w-16 h-16 rounded-[2rem] bg-bg-soft border border-slate-200 flex items-center justify-center flex-shrink-0 shadow-sm">
                  <MapPin className="text-brand-primary" size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-neutral-900 mb-2">HQ Address</h4>
                  <p className="text-slate-500 font-medium leading-relaxed">
                    Flyger Aviation Services<br />
                    Dubai, United Arab Emirates
                  </p>
                </div>
              </div>

              <div className="pt-8">
                <a 
                  href="https://wa.me/+971522554468" 
                  target="_blank"
                  className="flex font-bold items-center justify-center gap-3 bg-[#25D366] text-white px-8 py-5 rounded-[2rem] hover:scale-105 transition-all shadow-lg w-full md:w-auto"
                >
                  <MessageCircle size={24} />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-bg-soft border border-slate-200 p-12 rounded-[3.5rem] shadow-sm"
          >
            <h3 className="text-3xl font-bold text-neutral-900 mb-8 text-center">Inquiry Form</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-neutral-700 ml-2">Name</label>
                  <input type="text" className="w-full bg-white border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all font-medium" placeholder="Your Name" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-neutral-700 ml-2">Email</label>
                  <input type="email" className="w-full bg-white border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all font-medium" placeholder="Email Address" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-neutral-700 ml-2">Phone</label>
                <input type="tel" className="w-full bg-white border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all font-medium" placeholder="Mobile Number" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-neutral-700 ml-2">Message</label>
                <textarea className="w-full bg-white border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all font-medium h-40" placeholder="Service details, ICAO codes, dates..." />
              </div>
              <Button size="lg" className="w-full py-5 text-lg font-black flex items-center justify-center gap-3">
                Send Request <Send size={20} />
              </Button>
            </form>
          </motion.div>

        </div>
      </SectionWrapper>
    </main>
  );
}
