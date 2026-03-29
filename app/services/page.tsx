import ServicesClient from "./ServicesClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Premium Aviation Services | Flyger Aviation",
  description: "Comprehensive aviation services: Ground Handling, Cleaning, Permits, Fuel, Concierge, Flight Planning.",
};

export default function ServicesPage() {
  return <ServicesClient />;
}
