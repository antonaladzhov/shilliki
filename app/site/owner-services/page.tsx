"use client";

import { siteConfig } from "@/app/config/site-config";
import Container from "@/components/ui/container";
import Button from "@/components/ui/button";
import { CheckCircle, MessageCircle, Sparkles, TrendingUp, Smile, DollarSign, CreditCard, Key, Camera, Cpu, Cog, ShieldCheck } from "lucide-react";
import { useState } from "react";
import OnboardingTimeline from "@/components/blocks/onboarding-timeline";
import TestimonialSlider from "@/components/blocks/testimonial-slider";
import FAQAccordion from "@/components/blocks/faq-accordion";
import Reveal from "@/components/ui/reveal";

export default function OwnerServicesPage() {
  const ownerServices = siteConfig.pages.ownerServices;
  const [activeTab, setActiveTab] = useState<'co' | 'enterprise'>('co');

  const iconMap = {
    camera: Camera,
    "message-circle": MessageCircle,
    sparkles: Sparkles,
    "trending-up": TrendingUp,
    "check-circle": CheckCircle,
    smile: Smile,
    "dollar-sign": DollarSign,
    "credit-card": CreditCard,
    key: Key,
    cpu: Cpu,
    cog: Cog,
    "shield-check": ShieldCheck,
  };

  return (
    <>
      {/* Hero */}
      <section className="relative text-white py-16 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/images/pexels-heyho-7195741.jpg"
            alt="Modern luxury apartment interior with elegant design"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50" />
        
        {/* Content */}
        <div className="relative z-10">
          <Container>
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-heading mb-6 text-white">
                {ownerServices.hero.headline}
              </h1>
              <p className="text-xl mb-8 text-white/90">
                {ownerServices.hero.subhead}
              </p>
              <Button href="#contact-sales" variant="secondary" className="bg-white text-neutral-900 hover:bg-white/90">
                {ownerServices.cta.label}
              </Button>
              
              {/* Number Accents */}
              <div className="mt-12 pt-8 border-t border-white/20">
                <div className="grid grid-cols-3 gap-8">
                  <div className="text-center">
                    <div className="text-3xl md:text-4xl font-bold text-white mb-2">100M+</div>
                    <div className="text-sm text-white/80">Booking Revenue</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl md:text-4xl font-bold text-white mb-2">250,000+</div>
                    <div className="text-sm text-white/80">Guests</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl md:text-4xl font-bold text-white mb-2">30,000+</div>
                    <div className="text-sm text-white/80">Stays</div>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </div>
      </section>

      {/* Value Pillars */}
      <section className="surface-bg text-on-bg py-16">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ownerServices.valuePillars.map((pillar, index) => {
              const IconComponent = iconMap[pillar.icon as keyof typeof iconMap] || TrendingUp;
              // Define colors for each card to match homepage design
              const cardColors = [
                { bg: 'bg-white', text: 'text-gray-900', icon: 'text-gray-900' }, // White background
                { bg: 'bg-gray-800', text: 'text-white', icon: 'text-white' }, // Dark gray background
                { bg: 'bg-gray-200', text: 'text-gray-900', icon: 'text-gray-900' } // Light gray background
              ];
              const colors = cardColors[index] || cardColors[0];
              
              return (
                <div key={index} className={`${colors.bg} shadow-lg p-6 text-center rounded-2xl mb-4`}>
                  <div className="flex justify-center mb-4">
                    <div className="w-12 h-12 rounded-full bg-[#B4D2A0] flex items-center justify-center">
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <h3 className={`text-lg font-semibold ${colors.text} mb-2`}>{pillar.title}</h3>
                  <p className={`text-sm ${colors.text} opacity-80`}>{pillar.body}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Services */}
      <section className="bg-emerald-900 text-white py-16">
        <Container>
          <Reveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-heading mb-4 text-white">Our Services</h2>
              <p className="text-lg text-white/80 max-w-2xl mx-auto">
                Comprehensive property management services designed to maximize your rental income and minimize your workload.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
              {/* Tabs */}
              <div className="flex items-center justify-center gap-2 mb-8">
                <button
                  onClick={() => setActiveTab('co')}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${activeTab==='co' ? 'bg-emerald-900 text-white border-emerald-900' : 'bg-white text-gray-800 border-gray-300 hover:bg-gray-50'}`}
                >
                  Co-Hosted by Shilliki
                </button>
                <button
                  onClick={() => setActiveTab('enterprise')}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${activeTab==='enterprise' ? 'bg-emerald-900 text-white border-emerald-900' : 'bg-white text-gray-800 border-gray-300 hover:bg-gray-50'}`}
                >
                  Enterprise Co-Hosting
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {(activeTab === 'co' ? ownerServices.services : (ownerServices as any).enterpriseServices || []).map((service: any, index: number) => {
                  const IconComponent = iconMap[service.icon as keyof typeof iconMap] || CheckCircle;
                  return (
                    <Reveal key={index}>
                      <div className="text-center">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#B4D2A0] flex items-center justify-center">
                          <IconComponent className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-lg font-semibold mb-2 text-gray-900">{service.title}</h3>
                        <p className="text-sm text-gray-600">{service.body}</p>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
              <div className="mt-8 text-center">
                <p className="text-gray-600 mb-4">... and more!</p>
                <Button href="#contact-sales" className="bg-[#B4D2A0] text-emerald-900 hover:bg-[#a8c894]">
                  Contact us for more details
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>


      {/* Onboarding */}
      <section className="surface-bg text-on-bg py-12">
        <Container>
          <OnboardingTimeline />
        </Container>
      </section>

      {/* Testimonials */}
      <section className="surface-muted text-on-muted py-12">
        <Container>
          <TestimonialSlider />
        </Container>
      </section>

      {/* FAQ */}
      <FAQAccordion path="/owner-services" />

      {/* Contact Sales Prefooter */}
      <section id="contact-sales" className="py-16 bg-[#B4D2A0]">
        <Container>
          <Reveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-emerald-900 mb-8">
                Contact our sales
              </h2>
            </div>
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Tuomas Välimäki */}
            <Reveal>
              <div className="text-center">
                <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden bg-white shadow-lg">
                  <img
                    src="https://static.wixstatic.com/media/bb0eea_294f87ce80314594bcce0e0e131c453e~mv2.png/v1/crop/x_1,y_0,w_951,h_951/fill/w_450,h_450,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Tuomas.png"
                    alt="Tuomas Välimäki"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-emerald-900 mb-1">Tuomas Välimäki</h3>
                <p className="text-emerald-800 mb-4">CEO</p>
                <div className="space-y-2">
                  <p className="text-emerald-900 font-medium">+358 400 214 114</p>
                  <p className="text-emerald-900 font-medium">tuomas.valimaki@shillinki.com</p>
                </div>
              </div>
            </Reveal>

            {/* Saku Peltola */}
            <Reveal>
              <div className="text-center">
                <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden bg-white shadow-lg">
                  <img
                    src="https://static.wixstatic.com/media/bb0eea_f7c4a80da13e40d09ded7bd803ddb2c0~mv2.jpg/v1/crop/x_93,y_317,w_1125,h_1124/fill/w_450,h_450,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/DSC08160.jpg"
                    alt="Saku Peltola"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-emerald-900 mb-1">Saku Peltola</h3>
                <p className="text-emerald-800 mb-4">Account Manager</p>
                <div className="space-y-2">
                  <p className="text-emerald-900 font-medium">+358 400 933 692</p>
                  <p className="text-emerald-900 font-medium">saku.peltola@shillinki.com</p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <div className="text-center mt-12">
              <Button 
                href="https://calendly.com/shillinki/meeting" 
                className="bg-emerald-900 text-white hover:bg-emerald-800 px-8 py-3 text-lg font-semibold rounded-lg"
              >
                Book a meeting
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

    </>
  );
}
