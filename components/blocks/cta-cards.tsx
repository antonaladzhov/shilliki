"use client";

import Container from "@/components/ui/container";
import Reveal from "@/components/ui/reveal";
import { ArrowRight, Calendar } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function CTACards() {
  return (
    <section className="py-16 mt-24" style={{ backgroundColor: 'rgb(248, 252, 246)' }}>
      <div className="w-full" style={{ backgroundColor: 'rgb(248, 252, 246)' }}>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Learn More Card */}
          <Reveal>
                       <div className="relative h-80 overflow-hidden group">
              {/* Background Image with Overlay */}
              <Image
                src="https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&dpr=1"
                alt="Beautiful property interior"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/60" />
              
              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-center items-center text-center p-8">
                <h3 className="text-3xl font-heading font-bold text-white mb-4">
                  Learn More
                </h3>
                <p className="text-white/90 text-lg mb-8 max-w-md">
                  Discover how our professional property management services can maximize your rental income and minimize your stress.
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 bg-white text-gray-900 px-6 py-3 rounded-full font-medium hover:bg-white/90 transition-colors"
                >
                  Learn More
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Book Calendar Card */}
          <Reveal>
            <div className="h-80 overflow-hidden" style={{ backgroundColor: 'rgb(4, 56, 43)' }}>
              <div className="h-full flex flex-col justify-center items-center text-center p-8">
                {/* Calendar Icon */}
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-6">
                  <Calendar className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-3xl font-heading font-bold text-white mb-4">
                  Book a Calendar
                </h3>
                <p className="text-white/90 text-lg mb-8 max-w-md">
                  Schedule a free consultation with our property management experts. Let's discuss how we can help grow your rental business.
                </p>
                
                {/* Time Slots */}
                <div className="flex flex-wrap gap-3 mb-6">
                  <button className="px-4 py-2 border border-white/30 text-white rounded-full hover:bg-white/10 transition-colors">
                    10:00 AM
                  </button>
                  <button className="px-4 py-2 bg-white/20 text-white rounded-full hover:bg-white/30 transition-colors">
                    11:30 AM
                  </button>
                  <button className="px-4 py-2 border border-white/30 text-white rounded-full hover:bg-white/10 transition-colors">
                    2:00 PM
                  </button>
                </div>
                
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-white text-gray-900 px-6 py-3 rounded-full font-medium hover:bg-white/90 transition-colors"
                >
                  Book Now
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </Reveal>
          </div>
        </Container>
      </div>
    </section>
  );
}
