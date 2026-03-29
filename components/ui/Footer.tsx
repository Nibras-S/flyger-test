"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";
import Container from "./Container";

const footerLinks = {
  services: [
    { label: "Ground Handling", href: "/services#ground-handling" },
    { label: "Flight Permits", href: "/services#permits" },
    { label: "Fuel Management", href: "/services#fuel" },
    { label: "Flight Dispatch", href: "/services#dispatch" },
    { label: "VIP Concierge", href: "/services#concierge" },
  ],
  airports: [
    { label: "OMDB - Dubai", href: "/airports/omdb" },
    { label: "OMDW - Al Maktoum", href: "/airports/omdw" },
    { label: "OMAA - Abu Dhabi", href: "/airports/omaa" },
    { label: "OMAL - Al Ain", href: "/airports/omal" },
    { label: "OMSJ - Sharjah", href: "/airports/omsj" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Our Services", href: "/services" },
    { label: "Contact", href: "/contact" },
  ],
};

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "https://www.instagram.com/flyger_aviation", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200">
      <Container size="xl">
        <div className="py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Image
              src="/aerologo.png"
              alt="Flyger Aviation"
              width={160}
              height={55}
              className="h-10 w-auto mb-8 object-contain brightness-0"
            />
            <p className="text-slate-500 text-sm leading-relaxed mb-10 max-w-sm">
              Flyger Aviation Services delivers precision-driven ground handling, 
              flight permits, fuel coordination, and operational support across 
              the UAE and global aviation network.
            </p>
            
            <div className="space-y-4">
              <a 
                href="mailto:ops@flyger.aero" 
                className="flex items-center gap-3 text-slate-500 hover:text-brand-primary transition-colors text-sm font-medium"
              >
                <Mail size={18} className="text-brand-primary" />
                ops@flyger.aero
              </a>
              <a 
                href="tel:+971522554468" 
                className="flex items-center gap-3 text-slate-500 hover:text-brand-primary transition-colors text-sm font-medium"
              >
                <Phone size={18} className="text-brand-primary" />
                +971 52 255 4468
              </a>
              <div className="flex items-center gap-3 text-slate-500 text-sm font-medium">
                <MapPin size={18} className="text-brand-primary" />
                Dubai, UAE
              </div>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="text-neutral-900 font-bold mb-6 tracking-wide">Services</h4>
            <ul className="space-y-4">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href}
                    className="text-slate-500 hover:text-brand-primary font-medium transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-neutral-900 font-bold mb-6 tracking-wide">Airports</h4>
            <ul className="space-y-4">
              {footerLinks.airports.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href}
                    className="text-slate-500 hover:text-brand-primary font-medium transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-neutral-900 font-bold mb-6 tracking-wide">Company</h4>
            <ul className="space-y-4 mb-10">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href}
                    className="text-slate-500 hover:text-brand-primary font-medium transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="text-neutral-900 font-bold mb-4 tracking-wide">Follow Us</h4>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-brand-primary hover:text-white hover:border-brand-primary transition-all"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4 text-sm font-medium">
          <p className="text-slate-500">
            © {new Date().getFullYear()} Flyger Aviation Services. All rights reserved.
          </p>
          <div className="flex items-center gap-8">
            <Link href="/contact" className="text-slate-500 hover:text-brand-primary transition-colors">
              Terms of Service
            </Link>
            <Link href="/contact" className="text-slate-500 hover:text-brand-primary transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
