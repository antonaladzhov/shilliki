import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/app/config/site-config";
import Container from "@/components/ui/container";
import Button from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="bg-emerald-900 text-white">
      <Container>
        <div className="py-16">
          {/* Top section with email and image */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Left side - Email and content */}
            <div>
              <div className="text-4xl font-bold text-white mb-6">info@shillinki.com</div>
              <p className="text-lg text-white/90 mb-8 max-w-md">
                Let's help you find the perfect property or get top value for the one you own.
              </p>
              <Button 
                href="/owner-services" 
                variant="secondary"
                className="bg-white text-emerald-900 hover:bg-white/90 px-8 py-3 text-lg font-semibold rounded-lg"
              >
                Get A Quote
              </Button>
            </div>

            {/* Right side - Apartment image */}
            <div className="flex justify-end">
              <div className="w-full max-w-md">
                <Image
                  src="/images/pexels-heyho-7195741.jpg"
                  alt="Beautiful Scandinavian apartment interior with modern design"
                  width={600}
                  height={400}
                  className="w-full h-80 object-cover rounded-2xl"
                />
              </div>
            </div>
          </div>

          {/* Middle section with links */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-12 mb-16">
            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4 md:mb-6 text-white text-lg">Quick Links</h4>
              <ul className="space-y-2 md:space-y-3">
                {siteConfig.footer.quickLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-white/80 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Finland Locations */}
            <div>
              <h4 className="font-semibold mb-4 md:mb-6 text-white text-lg">Finland</h4>
              <div className="grid grid-cols-2 gap-x-4 md:gap-x-8 gap-y-2 md:gap-y-3">
                {siteConfig.footer.locations.finland.map((location) => (
                  <Link
                    key={location.label}
                    href={location.href}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    {location.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Spain Locations */}
            <div>
              <h4 className="font-semibold mb-4 md:mb-6 text-white text-lg">Spain</h4>
              <div className="space-y-2 md:space-y-3">
                {siteConfig.footer.locations.spain.map((location) => (
                  <Link
                    key={location.label}
                    href={location.href}
                    className="text-white/80 hover:text-white transition-colors block"
                  >
                    {location.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom section with copyright, logo, and legal links */}
          <div className="pt-8 border-t border-white/20">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <p className="text-white/60 text-sm">
                &copy; 2024 {siteConfig.brand.name}. All rights reserved.
              </p>
              
              {/* Logo */}
              <div className="flex items-center">
                <Link href="/" className="inline-flex items-center" aria-label={siteConfig.brand.logoAlt}>
                  {siteConfig.brand.logoPath ? (
                    <Image 
                      src={siteConfig.brand.logoPath} 
                      alt={siteConfig.brand.logoAlt} 
                      width={120} 
                      height={32}
                      className="h-8 w-auto object-contain brightness-0 invert"
                    />
                  ) : (
                    <h3 className="text-lg font-heading font-bold text-white">{siteConfig.brand.name}</h3>
                  )}
                </Link>
              </div>
              
              {/* Legal links */}
              <div className="flex flex-wrap gap-6">
                {siteConfig.footer.legal.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-white/60 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
