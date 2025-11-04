"use client";

import { siteConfig } from "@/app/config/site-config";
import Link from "next/link";
import Container from "@/components/ui/container";
import Reveal from "@/components/ui/reveal";
import Image from "next/image";

interface ExperiencesHighlightProps {
  heading?: string;
  showFooter?: boolean;
}

export default function ExperiencesHighlight({ heading, showFooter = true }: ExperiencesHighlightProps) {
  const experiences = siteConfig.pages.home.experiencesHighlight;

  // Finland-specific images for each experience
  const experienceImages = [
    "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1", // Sauna - modern spa/sauna
    "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1", // Aurora - night sky
    "https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1", // Design - modern architecture
    "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1", // Archipelago - water/islands
    "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1", // Forest - nature cabin
  ];

  return (
    <section className="pt-16 pb-10 bg-white">
      <Container>
        {/* Header */}
        <Reveal>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-heading font-bold text-gray-900 mb-4">
              {heading || experiences.heading}
            </h2>
          </div>
        </Reveal>

        {/* Experiences Grid */}
        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {experiences.items.map((experience, index) => (
              <Link 
                key={index} 
                href={experience.href} 
                className="group block"
              >
                <div className="relative h-64 overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                  {/* Background Image */}
                  <Image
                    src={experienceImages[index]}
                    alt={experience.imageAlt}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  
                  {/* Dark overlay for text readability */}
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300" />
                  
                  {/* Simple Label */}
                  <div className="absolute bottom-4 left-4">
                    <h3 className="text-white text-lg font-semibold drop-shadow-lg">
                      {experience.title}
                    </h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Reveal>

        {/* Footer */}
        {showFooter && (
          <Reveal>
            <div className="text-center mt-10">
              <Link
                href="/experiences"
                className="inline-flex items-center gap-2 px-8 py-4 bg-emerald-900 text-white rounded-full font-semibold hover:bg-emerald-950 transition-colors"
              >
                Explore All Experiences
              </Link>
            </div>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
