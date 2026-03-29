"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import Container from "./Container";
import Button from "./Button";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/airports/omdb", label: "Airports" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm py-2"
            : "bg-white border-b border-transparent py-4"
        }`}
      >
        <Container size="xl">
          <nav className="flex items-center justify-between h-16 transition-all">
            {/* Logo */}
            <Link href="/" className="relative z-10 w-36 md:w-44">
              <Image
                src="/aerologo.png"
                alt="Flyger Aviation"
                width={200}
                height={60}
                className="w-full h-auto object-contain brightness-0"
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-semibold tracking-wide transition-colors text-slate-500 hover:text-brand-primary"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right side - Phone & CTA */}
            <div className="hidden lg:flex items-center gap-6">
              <a 
                href="tel:+971522554468" 
                className="flex items-center gap-2 text-sm font-semibold transition-colors text-slate-500 hover:text-brand-primary"
              >
                <Phone size={16} />
                +971 52 255 4468
              </a>
              <Link href="/contact">
                <Button size="sm">
                  Get Quote
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-neutral-900"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </nav>
        </Container>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] lg:hidden bg-white/98 backdrop-blur-xl"
          >
            <div className="flex flex-col h-full bg-white">
              <div className="flex items-center justify-between p-6 border-b border-slate-100">
                <span className="text-xl font-black tracking-tighter text-brand-primary">FLYGER</span>
                <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-50 text-neutral-900 active:scale-90 transition-transform"
                >
                  <X size={24} />
                </button>
              </div>
              
              <nav className="flex-1 overflow-y-auto px-6 py-12">
                <div className="flex flex-col gap-10">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05, type: "spring", stiffness: 300, damping: 30 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="group flex flex-col"
                      >
                        <span className="text-4xl font-black text-neutral-900 group-active:text-brand-primary transition-colors tracking-tighter">
                          {link.label}
                        </span>
                        <div className="h-1 w-0 bg-brand-primary transition-all group-active:w-full mt-2" />
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </nav>

              <div className="p-8 border-t border-slate-100 space-y-6 bg-slate-50/50">
                <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button className="w-full text-xl py-6 rounded-2xl font-black shadow-xl shadow-blue-100" size="lg">
                    Get Operational Support
                  </Button>
                </Link>
                <div className="flex justify-center gap-8">
                   <a href="tel:+971522554468" className="p-4 rounded-2xl bg-white border border-slate-200 text-brand-primary active:bg-blue-50 transition-colors shadow-sm">
                      <Phone size={24} />
                   </a>
                   <a href="https://wa.me/+971522554468" className="p-4 rounded-2xl bg-white border border-slate-200 text-green-500 active:bg-green-50 transition-colors shadow-sm">
                      <MessageCircle size={24} />
                   </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
