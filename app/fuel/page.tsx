import FuelClient from "./FuelClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aviation Fuel Supply | Flyger Aviation",
  description: "Global aviation fuel supply including Jet A1, JP-8, and AVGAS at competitive rates.",
};

export default function FuelPage() {
  return <FuelClient />;
}
