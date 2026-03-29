import SectionWrapper from "@/components/ui/SectionWrapper";
import AirportSelector from "@/components/ui/AirportSelector";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aviation Consultancy | Flyger Aviation",
  description: "Expert aviation consultancy for operations in the UAE and the Middle East.",
};

export default function ConsultancyPage() {
  return (
    <main className="bg-bg-primary min-h-screen">
      <section className="pt-40 pb-32 bg-bg-soft text-center border-b border-slate-200">
        <span className="inline-block px-5 py-2 rounded-full bg-blue-50 text-brand-primary text-sm font-bold tracking-wide mb-8 border border-blue-100">
          Direct Line to Operations
        </span>
        <h1 className="heading-xl text-neutral-900 mb-8">
          Aviation <span className="text-brand-primary">Consultancy</span>
        </h1>
        <p className="body-lg max-w-2xl mx-auto mb-16">
          Connect instantly with our regional dispatchers. Select your target airport for real-time intelligence on parking availability, permit times, and fuel pricing.
        </p>
      </section>

      <SectionWrapper className="bg-white py-24 min-h-[50vh]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="heading-lg text-neutral-900 mb-12">Immediate Operational Insight</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center text-left">
            <div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-4">Why WhatsApp?</h3>
              <p className="text-slate-500 font-medium leading-relaxed mb-6">
                Aviation operates in real time. We bypass traditional email chains to give you direct, encrypted access to our 24/7 Operations Control Center for microsecond updates on high-stakes missions.
              </p>
              <ul className="space-y-4">
                 <li className="flex items-center gap-3 text-neutral-900 font-bold">
                    <span className="text-brand-primary">&bull;</span> Slot & Parking Checks
                 </li>
                 <li className="flex items-center gap-3 text-neutral-900 font-bold">
                    <span className="text-brand-primary">&bull;</span> Overflight Clearances
                 </li>
                 <li className="flex items-center gap-3 text-neutral-900 font-bold">
                    <span className="text-brand-primary">&bull;</span> Fuel Uplift Rates
                 </li>
              </ul>
            </div>
            {/* The Interactive Component */}
            <div>
              <AirportSelector />
            </div>
          </div>
        </div>
      </SectionWrapper>
    </main>
  );
}
