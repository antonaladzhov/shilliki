import { siteConfig } from "@/app/config/site-config";
import Container from "@/components/ui/container";
import Hero from "@/components/blocks/hero";
import CalendarStrip from "@/components/blocks/calendar-strip";
import Reveal from "@/components/ui/reveal";
import PropertyGrid from "@/components/blocks/property-grid";
import ExperiencesHighlight from "@/components/blocks/experiences-highlight";
import FeaturesHighlight from "@/components/blocks/features-highlight";
import Reviews from "@/components/blocks/reviews";
import LatestStories from "@/components/blocks/latest-stories";
import FAQ from "@/components/blocks/faq";
import Button from "@/components/ui/button";

export default function HomePage() {
  const home = siteConfig.pages.home;

  return (
    <>
      <Hero />
      <CalendarStrip />

      {/* CTA Cards removed per request; calendar row remains in hero */}

      {/* Featured Properties */}
      <Reveal>
        <section className="py-16 pt-40 mt-0" style={{ backgroundColor: 'rgb(248, 252, 246)' }}>
          <Container width="ultra-wide">
            <PropertyGrid 
              items={home.featuredProperties.items}
              title={home.featuredProperties.title}
              description={home.featuredProperties.description}
              showExploreAll={true}
            />
          </Container>
        </section>
      </Reveal>

      {/* Experiences Highlight */}
      <Reveal>
        <section className="py-16">
          <ExperiencesHighlight />
        </section>
      </Reveal>

      {/* Features Highlight */}
      <Reveal>
        <FeaturesHighlight />
      </Reveal>

      {/* Removed older Co-Hosted section to avoid duplication */}

      {/* Reviews */}
      <Reveal>
        <Reviews />
      </Reveal>

      {/* Latest Stories (Blog & Guides) */}
      <Reveal>
        <section className="bg-neutral-50 pt-16 pb-0">
          <LatestStories />
        </section>
      </Reveal>

      {/* FAQ */}
      <Reveal>
        <FAQ />
      </Reveal>

      {/* Owner Teaser */}
      <section className="bg-primary text-primary-foreground py-16">
        <Container>
          <div className="text-center">
            <h2 className="text-4xl font-heading mb-6">
              {home.ownerTeaser.heading}
            </h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              {home.ownerTeaser.blurb}
            </p>
            <Button 
              href={home.ownerTeaser.cta.href} 
              variant="secondary"
              className="text-primary bg-white hover:bg-neutral-100"
            >
              {home.ownerTeaser.cta.label}
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
