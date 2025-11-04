"use client";

import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/app/config/site-config";
import Container from "@/components/ui/container";
import Button from "@/components/ui/button";
import { Menu, X, ChevronDown, Globe, ExternalLink } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { usePage } from "@/lib/page-context";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState("en");
  const [isScrolled, setIsScrolled] = useState(false);
  const languageRef = useRef<HTMLDivElement>(null);
  const ownersRef = useRef<HTMLDivElement>(null);
  const [isOwnersOpen, setIsOwnersOpen] = useState(false);
  const { isHomePage } = usePage();

  const languages = [
    { code: "en", name: "English", flag: "🇺🇸" },
    { code: "fi", name: "Suomi", flag: "🇫🇮" },
  ];

  const handleLanguageChange = (code: string) => {
    setCurrentLanguage(code);
    setIsLanguageOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 10);
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (languageRef.current && !languageRef.current.contains(event.target as Node)) {
        setIsLanguageOpen(false);
      }
      if (ownersRef.current && !ownersRef.current.contains(event.target as Node)) {
        setIsOwnersOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mousedown', handleClickOutside);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Hide header on homepage since hero has integrated navbar
  if (isHomePage) {
    return null;
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'surface-bg text-on-bg shadow-sm' 
        : 'bg-transparent text-on-bg'
    }`}>
      <Container>
        <div className="flex h-16 items-center justify-between">
          {/* Logo and Language Switcher */}
          <div className="flex items-center space-x-6">
            <Link href="/" className="flex items-center" aria-label={siteConfig.brand.logoAlt}>
              {siteConfig.brand.logoPath ? (
                <Image
                  src={siteConfig.brand.logoPath}
                  alt={siteConfig.brand.logoAlt}
                  width={120}
                  height={32}
                  className="h-8 w-auto object-contain"
                  priority
                />
              ) : (
                <span className="text-xl font-heading font-bold text-primary">{siteConfig.brand.name}</span>
              )}
            </Link>
            
            {/* Language Switcher Dropdown */}
            <div className="relative" ref={languageRef}>
              <button
                onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-colors border border-[#ccc]"
              >
                <span className="text-lg">
                  {languages.find(lang => lang.code === currentLanguage)?.flag || "🇺🇸"}
                </span>
              </button>
              
              <AnimatePresence>
                {isLanguageOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="absolute top-full left-0 mt-2 w-10 rounded-md shadow-lg z-50 bg-white"
                  >
                    {languages.map((language) => (
                      <button
                        key={language.code}
                        onClick={() => handleLanguageChange(language.code)}
                        className={`w-full px-2 py-2 text-sm hover:bg-gray-100 transition-colors flex items-center justify-center ${
                          currentLanguage === language.code ? "bg-gray-100 font-medium" : "text-gray-900"
                        }`}
                      >
                        <span className="text-lg">{language.flag}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {siteConfig.nav.main.map((item) => {
              if (item.label.toLowerCase().includes('for owners')) {
                return (
                  <div key={item.label} className="relative" ref={ownersRef}>
                    <button
                      onClick={() => setIsOwnersOpen(v=>!v)}
                      className={`inline-flex items-center gap-1 text-base font-medium transition-colors ${
                        isScrolled ? 'text-on-bg hover:text-primary' : 'text-on-bg hover:text-on-bg/80'
                      }`}
                    >
                      For owners
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    <AnimatePresence>
                      {isOwnersOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -6, scale: 0.98 }}
                          animate={{ opacity: 1, y: 6, scale: 1 }}
                          exit={{ opacity: 0, y: -6, scale: 0.98 }}
                          transition={{ duration: 0.18, ease: 'easeOut' }}
                          className="absolute top-full left-0 mt-2 w-64 rounded-xl bg-white shadow-xl p-2 z-50"
                        >
                          {siteConfig.nav.owners
                            ?.filter((sub) => !sub.label.toLowerCase().includes('host login'))
                            .map((sub) => (
                              <a
                                key={sub.label}
                                href={sub.href}
                                target={sub.href.startsWith('http') ? '_blank' : undefined}
                                rel={sub.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                className="block px-3 py-2 rounded-md text-sm text-gray-700 hover:bg-gray-100"
                              >
                                {sub.label}
                              </a>
                            ))}
                          <div className="px-2 pt-2">
                            <a
                              href={siteConfig.nav.owners?.find(i=>i.label.toLowerCase().includes('host login'))?.href || '#'}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center w-full px-3 py-2 rounded-md bg-[#B4D2A0] text-emerald-900 text-sm hover:bg-[#a8c894]"
                            >
                              Host login
                            </a>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }
              const isExternal = item.href.startsWith('http');
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className={`inline-flex items-center gap-1 text-base font-medium transition-colors ${
                    isScrolled ? 'text-on-bg hover:text-primary' : 'text-on-bg hover:text-on-bg/80'
                  }`}
                >
                  {item.label}
                  {isExternal && <ExternalLink className="w-3.5 h-3.5" />}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <a 
              href="tel:+358400214114" 
              className={`text-sm font-medium transition-colors ${
                isScrolled
                  ? 'text-on-bg hover:text-primary'
                  : 'text-on-bg hover:text-on-bg/80'
              }`}
            >
              +358 400 214 114
            </a>
            <Button href={siteConfig.nav.ctas.primary.href}>
              {siteConfig.nav.ctas.primary.label}
            </Button>
          </div>

          {/* Mobile menu button */}
          <button 
            className="lg:hidden p-2" 
            aria-label="Mobile menu toggle"
            onClick={toggleMobileMenu}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t border-gray-200 z-50">
          <Container>
            <div className="py-4 space-y-4">
              {/* Mobile Navigation */}
              <nav className="space-y-2">
                {siteConfig.nav.main.map((item) => {
                  const isOwners = item.label.toLowerCase().includes('for owners');
                  const isExternal = item.href.startsWith('http');
                  if (isOwners) {
                    return (
                      <div key={item.label}>
                        <div className="py-2 text-base font-medium text-gray-900">For owners</div>
                        <div className="pl-3 space-y-1">
                          {siteConfig.nav.owners
                            ?.filter((sub) => !sub.label.toLowerCase().includes('host login'))
                            ?.map((sub) => (
                            <a
                              key={sub.label}
                              href={sub.href}
                              target={sub.href.startsWith('http') ? '_blank' : undefined}
                              rel={sub.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                              className="block py-2 text-sm text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md px-2 -mx-2 transition-colors"
                              onClick={() => setIsMobileMenuOpen(false)}
                            >
                              {sub.label}
                            </a>
                          ))}
                          <a
                            href={siteConfig.nav.owners?.find(i=>i.label.toLowerCase().includes('host login'))?.href || '#'}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center px-4 py-2 rounded-md bg-[#B4D2A0] text-emerald-900 text-sm hover:bg-[#a8c894] transition-colors"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            Host login
                          </a>
                        </div>
                      </div>
                    );
                  }
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      className="block py-2 text-base font-medium text-gray-900 hover:text-gray-700 hover:bg-gray-50 rounded-md px-2 -mx-2 transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.label}
                      {isExternal && <ExternalLink className="w-3.5 h-3.5 inline ml-1" />}
                    </a>
                  );
                })}
              </nav>

              {/* Mobile Contact & CTA */}
              <div className="pt-4 border-t border-gray-200 space-y-3">
                <a 
                  href="tel:+358400214114" 
                  className="block text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
                >
                  +358 400 214 114
                </a>
                <Button href={siteConfig.nav.ctas.primary.href} variant="secondary" className="inline-flex">
                  {siteConfig.nav.ctas.primary.label}
                </Button>
              </div>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
