import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Flyger Aviation Services | Elite Aviation Support Without Compromise",
  description:
    "Flyger Aviation Services delivers precision-driven ground handling, flight permits, fuel coordination, and operational support across the UAE and global aviation network.",
  keywords: [
    "aviation services",
    "flight support",
    "ground handling",
    "flight permits",
    "fuel management",
    "UAE aviation",
    "Dubai ground handling",
    "OMDB handling",
    "private jet services",
    "Flyger",
  ],
  authors: [{ name: "Flyger Aviation Services" }],
  robots: "index, follow",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Flyger Aviation Services | Elite Aviation Support",
    description: "Precision-driven ground handling, flight permits, fuel coordination, and operational support worldwide.",
    type: "website",
    locale: "en_US",
    siteName: "Flyger Aviation Services",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Flyger",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFFFFF",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${montserrat.variable} font-montserrat antialiased bg-bg-primary text-neutral-900`}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
