"use client";

import { useState } from "react";
import { MapPin, MessageCircle } from "lucide-react";
import Button from "./Button";

const ICAO_CODES = [
  { code: "OMDB", name: "Dubai International" },
  { code: "OMDW", name: "Dubai World Central" },
  { code: "OMAA", name: "Abu Dhabi International" },
  { code: "OMAL", name: "Al Ain International" },
  { code: "OMSJ", name: "Sharjah International" },
];

export default function AirportSelector() {
  const [selected, setSelected] = useState(ICAO_CODES[0].code);

  const handleConsult = () => {
    const message = encodeURIComponent(`Fuel Request ${selected}`);
    const whatsappUrl = `https://wa.me/+971522554468?text=${message}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="bg-white border border-slate-200 p-10 max-w-md mx-auto rounded-3xl shadow-lg">
      <div className="flex flex-col justify-between h-full">
        <h3 className="text-2xl font-bold text-neutral-900 mb-8 flex items-center justify-center gap-3">
          <MapPin className="text-brand-primary" size={28} /> Target Airport
        </h3>
        
        <div className="space-y-6">
          <div className="relative">
            <select
              value={selected}
              onChange={(e) => setSelected(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-neutral-900 appearance-none focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all font-bold text-lg cursor-pointer"
            >
              {ICAO_CODES.map((airport) => (
                <option key={airport.code} value={airport.code}>
                  {airport.code} - {airport.name}
                </option>
              ))}
            </select>
            <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
              ▼
            </div>
          </div>
          
          <Button onClick={handleConsult} className="w-full py-4 text-lg flex items-center justify-center gap-3" size="lg">
            <MessageCircle size={22} />
            Consult via WhatsApp
          </Button>
        </div>
      </div>
    </div>
  );
}
