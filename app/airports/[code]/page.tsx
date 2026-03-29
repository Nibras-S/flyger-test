import { Metadata } from "next";
import { notFound } from "next/navigation";
import { airports, airportCodes, getAirport } from "@/lib/airports";
import AirportPageClient from "./AirportPageClient";

// Generate static params for all airport codes
export function generateStaticParams() {
  return airportCodes.map((code) => ({
    code: code,
  }));
}

// Generate metadata for each airport page
export async function generateMetadata({ 
  params 
}: { 
  params: { code: string } 
}): Promise<Metadata> {
  const airport = getAirport(params.code);
  
  if (!airport) {
    return {
      title: "Airport Not Found | Flyger Aviation Services",
    };
  }

  return {
    title: `${airport.code} Ground Handling Services | ${airport.city} | Flyger Aviation`,
    description: airport.description,
    keywords: airport.seoKeywords,
    openGraph: {
      title: `${airport.code} Ground Handling Services - ${airport.name}`,
      description: airport.description,
      type: "website",
    },
  };
}

export default function AirportPage({ params }: { params: { code: string } }) {
  const airport = getAirport(params.code);

  if (!airport) {
    notFound();
  }

  return <AirportPageClient airport={airport} />;
}
