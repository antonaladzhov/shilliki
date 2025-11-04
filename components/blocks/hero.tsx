"use client";

import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/app/config/site-config";
import Container from "@/components/ui/container";
import Button from "@/components/ui/button";
import ImgWithFallback from "@/components/ui/img-with-fallback";
import Input from "@/components/ui/input";
import { Search, MapPin, Calendar, Users, ChevronDown, Globe, Menu, X, TrendingUp, Star, Cpu, ExternalLink } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import KeyValueStrip from "@/components/blocks/key-value-strip";

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeOut" }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.2
    }
  }
};

const slideInFromTop = {
  initial: { opacity: 0, y: -20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export default function Hero() {
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState("en");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isTimesModalOpen, setIsTimesModalOpen] = useState(false);
  const [isOwnersOpen, setIsOwnersOpen] = useState(false);
  const [isDatesOpen, setIsDatesOpen] = useState(false);
  const [isGuestsOpen, setIsGuestsOpen] = useState(false);
  const [dateRange, setDateRange] = useState<{ start?: string; end?: string }>({});
  const [guestCounts, setGuestCounts] = useState<{ adults: number; children: number; infants: number; pets: number }>({ adults: 0, children: 0, infants: 0, pets: 0 });
  const languageRef = useRef<HTMLDivElement>(null);
  const datesRef = useRef<HTMLDivElement>(null);
  const guestsRef = useRef<HTMLDivElement>(null);
  const hero = siteConfig.pages.home.hero;
  const ownersRef = useRef<HTMLDivElement>(null);

  // Icon mapping for key value items
  const icons: Record<string, any> = {
    'trending-up': TrendingUp,
    'star': Star,
    'cpu': Cpu,
  };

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
      if (datesRef.current && !datesRef.current.contains(event.target as Node)) {
        setIsDatesOpen(false);
      }
      if (guestsRef.current && !guestsRef.current.contains(event.target as Node)) {
        setIsGuestsOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mousedown', handleClickOutside);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const formatDateLabel = () => {
    const { start, end } = dateRange;
    if (start && end) return `${new Date(start).toLocaleDateString()} - ${new Date(end).toLocaleDateString()}`;
    if (start) return `${new Date(start).toLocaleDateString()} - End`;
    return "Dates";
  };

  const totalGuests = guestCounts.adults + guestCounts.children + guestCounts.infants + guestCounts.pets;
  
  return (
    <>
      {/* Fixed Navbar */}
      <motion.div 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white text-foreground shadow-sm' 
            : 'bg-transparent'
        }`}
        initial="initial"
        animate="animate"
        variants={slideInFromTop}
      >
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
                    className={`h-8 w-auto object-contain transition-all duration-300 ${
                      isScrolled ? '' : 'brightness-0 invert'
                    }`}
                    priority
                  />
                ) : (
                  <div className={`text-xl font-heading font-bold transition-colors ${
                    isScrolled ? 'text-foreground' : 'text-white'
                  }`}>
                    {siteConfig.brand.name}
                  </div>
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
                if (item.label.toLowerCase() === 'for owners' || item.label.toLowerCase() === 'for owners:' || item.label.toLowerCase() === 'for owners') {
                  return (
                    <div key={item.label} className="relative" ref={ownersRef}>
                      <button
                        onClick={() => setIsOwnersOpen((v) => !v)}
                        className={`inline-flex items-center gap-1 text-base font-medium transition-colors ${
                          isScrolled ? 'text-on-bg hover:text-primary' : 'text-on-inverse hover:text-on-inverse/80'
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
                  <a
                    key={item.label}
                    href={item.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className={`inline-flex items-center gap-1 text-base font-medium transition-colors ${
                      isScrolled ? 'text-on-bg hover:text-primary' : 'text-on-inverse hover:text-on-inverse/80'
                    }`}
                  >
                    {item.label}
                    {isExternal && <ExternalLink className="w-3.5 h-3.5" />}
                  </a>
                );
              })}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center space-x-4">
              <a 
                href="tel:+1-555-123-4567" 
                className={`text-sm font-medium transition-colors ${
                  isScrolled
                    ? 'text-on-bg hover:text-primary'
                    : 'text-on-inverse hover:text-on-inverse/80'
                }`}
              >
                +1 (555) 123-4567
              </a>
              <Button href={siteConfig.nav.ctas.primary.href} variant="secondary">
                {siteConfig.nav.ctas.primary.label}
              </Button>
            </div>

            {/* Mobile menu button */}
            <button 
              className={`lg:hidden p-2 transition-colors ${
                isScrolled ? 'text-on-bg' : 'text-on-inverse'
              }`}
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
                    href="tel:+1-555-123-4567" 
                    className="block text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
                  >
                    +1 (555) 123-4567
                  </a>
                  <Button href={siteConfig.nav.ctas.primary.href} variant="secondary" className="inline-flex">
                    {siteConfig.nav.ctas.primary.label}
                  </Button>
                </div>
              </div>
            </Container>
          </div>
        )}
      </motion.div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col slide-down-enter slide-down-enter-active">
        {/* Background Video */}
        <div className="absolute inset-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            style={{ objectFit: 'cover' }}
          >
            <source src="/images/file.mp4" type="video/mp4" />
            {/* Fallback image if video fails to load */}
            <ImgWithFallback
              src="https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&dpr=1"
              alt={hero.backgroundAlt}
              width={1600}
              height={900}
              className="w-full h-full object-cover"
            />
          </video>
          {/* Darker overlay */}
          <div className="absolute inset-0 bg-black/40"></div>
          {/* Top gradient for navbar visibility */}
          <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/20 to-transparent"></div>
        </div>
        
        {/* Content with scrim */}
        <div className="relative w-full flex-1 flex flex-col">
          {/* Hero Content */}
          <div className="flex-1 flex items-center pb-20">
            <Container>
              <motion.div 
                className="max-w-4xl mx-auto text-center"
                variants={staggerContainer}
                initial="initial"
                animate="animate"
              >
                <motion.h1 
                  className="text-5xl md:text-4xl font-heading font-bold mb-4 text-white"
                  variants={fadeInUp}
                >
                  {hero.headline}
                </motion.h1>
                {hero.subhead && (
                  <motion.p 
                    className="text-xl md:text-2xl mb-10 text-white/90 max-w-2xl mx-auto"
                    variants={fadeInUp}
                  >
                    {hero.subhead}
                  </motion.p>
                )}
                
                {/* Search Component */}
                <motion.div 
                  className="p-2 md:p-6 max-w-5xl mx-auto"
                  variants={fadeInUp}
                >
                  <div className="flex flex-wrap items-center gap-2 md:gap-3">
                    {/* Where input - longer */}
                    <div className="relative flex-[1.6] min-w-[220px] rounded-xl transition-colors">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 md:h-5 md:w-5 text-muted-foreground" />
                      <Input
                        type="text"
                        placeholder="Where are you going?"
                        className="pl-9 md:pl-10 border-0 ring-1 ring-transparent hover:ring-2 hover:ring-emerald-700 transition-all duration-200 ease-out bg-transparent text-foreground placeholder:text-muted-foreground text-sm md:text-base h-12 md:h-14 w-full rounded-xl"
                      />
                    </div>
                    {/* Dates - shorter */}
                    <div className="relative flex-[1] min-w-[160px]" ref={datesRef}>
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 md:h-5 md:w-5 text-muted-foreground" />
                      <Input
                        type="text"
                        readOnly
                        value={formatDateLabel()}
                        onClick={() => { setIsDatesOpen(true); setIsGuestsOpen(false); }}
                        placeholder="Dates"
                        className="pl-9 md:pl-10 border-0 ring-1 ring-transparent hover:ring-2 hover:ring-emerald-700 transition-all duration-200 ease-out bg-transparent text-foreground placeholder:text-muted-foreground text-sm md:text-base h-12 md:h-14 w-full cursor-pointer rounded-xl"
                      />
                      <AnimatePresence>
                        {isDatesOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: -6, scale: 0.98 }}
                            animate={{ opacity: 1, y: 8, scale: 1 }}
                            exit={{ opacity: 0, y: -6, scale: 0.98 }}
                            transition={{ duration: 0.18, ease: "easeOut" }}
                            className="absolute left-0 right-0 mt-2 p-4 rounded-2xl bg-white shadow-xl z-40"
                          >
                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <label className="block text-xs text-gray-500 mb-1">Check-in</label>
                                <input
                                  type="date"
                                  className="w-full border rounded-lg px-3 py-2 text-sm"
                                  value={dateRange.start || ""}
                                  onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                                />
                              </div>
                              <div>
                                <label className="block text-xs text-gray-500 mb-1">Check-out</label>
                                <input
                                  type="date"
                                  className="w-full border rounded-lg px-3 py-2 text-sm"
                                  value={dateRange.end || ""}
                                  min={dateRange.start}
                                  onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                                />
                              </div>
                            </div>
                            <div className="mt-3 flex justify-end gap-2">
                              <button className="text-sm px-3 py-2 rounded-md hover:bg-gray-100" onClick={() => setIsDatesOpen(false)}>Cancel</button>
                              <button className="text-sm px-3 py-2 rounded-md bg-emerald-600 text-white hover:bg-emerald-700" onClick={() => setIsDatesOpen(false)}>Apply</button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                    {/* Guests - shorter */}
                    <div className="relative flex-[1] min-w-[160px]" ref={guestsRef}>
                      <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 md:h-5 md:w-5 text-muted-foreground" />
                      <Input
                        type="text"
                        readOnly
                        value={totalGuests > 0 ? `${totalGuests} guest${totalGuests > 1 ? 's' : ''}` : 'Guests'}
                        onClick={() => { setIsGuestsOpen(true); setIsDatesOpen(false); }}
                        placeholder="Guests"
                        className="pl-9 md:pl-10 border-0 ring-1 ring-transparent hover:ring-2 hover:ring-emerald-700 transition-all duration-200 ease-out bg-transparent text-foreground placeholder:text-muted-foreground text-sm md:text-base h-12 md:h-14 w-full cursor-pointer rounded-xl"
                      />
                      <AnimatePresence>
                        {isGuestsOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: -6, scale: 0.98 }}
                            animate={{ opacity: 1, y: 8, scale: 1 }}
                            exit={{ opacity: 0, y: -6, scale: 0.98 }}
                            transition={{ duration: 0.18, ease: "easeOut" }}
                            className="absolute left-0 right-0 mt-2 p-4 rounded-2xl bg-white shadow-xl z-40"
                          >
                            {([
                              { key: 'adults', label: 'Adults', sub: 'Ages 13 or above' },
                              { key: 'children', label: 'Children', sub: 'Ages 2 – 12' },
                              { key: 'infants', label: 'Infants', sub: 'Under 2' },
                              { key: 'pets', label: 'Pets', sub: '' },
                            ] as const).map((row) => (
                              <div key={row.key} className="flex items-center justify-between py-3 border-b last:border-0">
                                <div>
                                  <div className="font-medium text-gray-900">{row.label}</div>
                                  {row.sub && <div className="text-xs text-gray-500">{row.sub}</div>}
                                </div>
                                <div className="flex items-center gap-3">
                                  <button
                                    className="w-8 h-8 rounded-full border text-gray-700 hover:bg-gray-100"
                                    onClick={() => setGuestCounts(prev => ({ ...prev, [row.key]: Math.max(0, prev[row.key] - 1) }))}
                                    aria-label={`Decrease ${row.label}`}
                                  >
                                    −
                                  </button>
                                  <div className="w-5 text-center text-sm">{guestCounts[row.key]}</div>
                                  <button
                                    className="w-8 h-8 rounded-full border text-gray-700 hover:bg-gray-100"
                                    onClick={() => setGuestCounts(prev => ({ ...prev, [row.key]: prev[row.key] + 1 }))}
                                    aria-label={`Increase ${row.label}`}
                                  >
                                    +
                                  </button>
                                </div>
                              </div>
                            ))}
                            <div className="mt-3 flex justify-end">
                              <button className="text-sm px-3 py-2 rounded-md bg-emerald-600 text-white hover:bg-emerald-700" onClick={() => setIsGuestsOpen(false)}>Done</button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                    {/* Search button - dark green */}
                    <Button className="w-full md:w-auto h-12 md:h-14 px-6 bg-emerald-900 text-white hover:bg-emerald-950 text-sm md:text-base font-semibold rounded-full flex items-center justify-center">
                      <Search className="h-4 w-4 mr-2" />
                      Search
                    </Button>
                  </div>
                </motion.div>
                {/* Small owner prompt under search */}
                <div className="mt-3 text-white/90 text-sm flex items-center justify-center gap-2">
                  <span>Want to maximize your property returns?</span>
                  <Button href="/site/owner-services" size="sm" variant="secondary" className="!py-1 !px-3 text-xs rounded-full">
                    hosting services
                  </Button>
                </div>
              </motion.div>
            </Container>
          </div>
        </div>
        {/* Bottom highlight cards overlay - positioned inside video at bottom - Desktop only */}
        <div className="hidden lg:block absolute bottom-16 left-0 right-0 z-50">
          <Container>
            <div className="grid grid-cols-3 gap-6">
              {siteConfig.pages.home.keyValueStrip.slice(0,3).map((item, index) => {
                const IconComponent = icons[item.icon] || icons['star'];
                // Define colors for each card
                const cardColors = [
                  { bg: 'bg-white', text: 'text-gray-900', icon: 'text-gray-900' }, // White background
                  { bg: 'bg-gray-800', text: 'text-white', icon: 'text-white' }, // Dark gray background
                  { bg: 'bg-gray-200', text: 'text-gray-900', icon: 'text-gray-900' } // Light gray background
                ];
                const colors = cardColors[index] || cardColors[0];
                
                return (
                  <div key={index} className={`${colors.bg} shadow-lg p-6 text-center rounded-2xl`}>
                    <div className="flex justify-center mb-4">
                      <div className="w-12 h-12 rounded-full bg-[#B4D2A0] flex items-center justify-center">
                        <IconComponent className="h-6 w-6 text-white" />
                      </div>
                    </div>
                    <h3 className={`text-lg font-semibold ${colors.text} mb-2`}>{item.label}</h3>
                    <p className={`text-sm ${colors.text} opacity-80`}>{item.description}</p>
                  </div>
                );
              })}
            </div>
          </Container>
        </div>
      </section>

      {/* Responsive Key Value Cards - Below Hero for Tablet and Mobile */}
      <section className="lg:hidden py-12 bg-gray-50">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {siteConfig.pages.home.keyValueStrip.slice(0,3).map((item, index) => {
              const IconComponent = icons[item.icon] || icons['star'];
              // Define colors for each card
              const cardColors = [
                { bg: 'bg-white', text: 'text-gray-900', icon: 'text-gray-900' }, // White background
                { bg: 'bg-gray-800', text: 'text-white', icon: 'text-white' }, // Dark gray background
                { bg: 'bg-gray-200', text: 'text-gray-900', icon: 'text-gray-900' } // Light gray background
              ];
              const colors = cardColors[index] || cardColors[0];
              
              return (
                <div key={index} className={`${colors.bg} shadow-lg p-6 text-center rounded-2xl`}>
                  <div className="flex justify-center mb-4">
                    <div className="w-12 h-12 rounded-full bg-[#B4D2A0] flex items-center justify-center">
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <h3 className={`text-lg font-semibold ${colors.text} mb-2`}>{item.label}</h3>
                  <p className={`text-sm ${colors.text} opacity-80`}>{item.description}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>
      
    </>
  );
}
