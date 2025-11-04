import { z } from "zod";

export const NavItem = z.object({ label: z.string(), href: z.string() });
export type NavItem = z.infer<typeof NavItem>;

const faqSchema = z.object({ q: z.string(), a: z.string() });

export const siteConfigSchema = z.object({
  brand: z.object({
    name: z.string(),
    tagline: z.string(),
    logoAlt: z.string(),
    logoPath: z.string().optional(),
    footerDescription: z.string(),
  }),
  nav: z.object({
    main: z.array(NavItem),
    utility: z.array(NavItem),
    owners: z.array(NavItem).optional(),
    ctas: z.object({ primary: NavItem }),
  }),
  footer: z.object({
    quickLinks: z.array(NavItem),
    locations: z.object({
      finland: z.array(NavItem),
      spain: z.array(NavItem),
    }),
    contact: z.object({ address: z.string(), phone: z.string(), email: z.string() }),
    social: z.array(NavItem),
    legal: z.array(NavItem),
  }),
  pages: z.object({
    home: z.object({
      hero: z.object({
        headline: z.string(),
        subhead: z.string(),
        backgroundAlt: z.string(),
        ctas: z.array(NavItem),
        showSearch: z.boolean(),
      }),
      keyValueStrip: z.array(z.object({ icon: z.string(), label: z.string(), description: z.string() })),
      featuredProperties: z.object({ 
        heading: z.string(), 
        title: z.string(),
        description: z.string(),
        items: z.array(z.object({
          id: z.string(), title: z.string(), location: z.string(), imageAlt: z.string(),
          beds: z.number(), baths: z.number(), guests: z.number(), priceFrom: z.number(), href: z.string(),
          imageUrl: z.string().optional()
        })) 
      }),
      experiencesHighlight: z.object({ heading: z.string(), items: z.array(z.object({
        title: z.string(), blurb: z.string(), imageAlt: z.string(), href: z.string()
      })) }),
      features: z.object({ heading: z.string(), description: z.string().optional(), cta: NavItem.optional(), items: z.array(z.object({ title: z.string(), description: z.string(), icon: z.string() })) }),
      coHostPitch: z.object({
        leftImageUrl: z.string().optional(),
        leftHeading: z.string(),
        leftSub: z.string(),
        items: z.array(z.object({ title: z.string(), body: z.string() })),
        cta: NavItem
      }),
      bookDirect: z.object({ heading: z.string(), bullets: z.array(z.string()) }),
      reviews: z.object({ heading: z.string(), items: z.array(z.object({ name: z.string(), text: z.string(), rating: z.number() })) }),
      guideTeaser: z.object({ heading: z.string(), items: z.array(z.object({ title: z.string(), href: z.string(), imageAlt: z.string() })) }),
      faq: z.object({ heading: z.string(), items: z.array(faqSchema) }),
      ownerTeaser: z.object({ heading: z.string(), blurb: z.string(), cta: NavItem }),
    }),
    properties: z.object({
      hero: z.object({ headline: z.string(), subhead: z.string() }),
      filters: z.array(z.string()),
      sort: z.array(z.string()),
      emptyState: z.string(),
    }),
    experiences: z.object({
      hero: z.object({ headline: z.string(), subhead: z.string() }),
      categories: z.array(z.object({ key: z.string(), name: z.string(), href: z.string() })),
      featured: z.array(z.object({ title: z.string(), blurb: z.string(), href: z.string() })),
      seasonal: z.array(z.object({ title: z.string(), timeframe: z.string(), href: z.string() })),
      partnerLogosAlt: z.array(z.string()),
      cta: NavItem,
      detailTemplate: z.object({
        overviewHeading: z.string(), inclusionsHeading: z.string(), durationLabel: z.string(), locationLabel: z.string(),
        cancellationHeading: z.string(), requestCtaLabel: z.string()
      }),
      addOns: z.array(z.object({ title: z.string(), description: z.string(), href: z.string() })),
      exploreByCategory: z.object({
        heading: z.string(),
        description: z.string(),
      }),
      partners: z.object({
        heading: z.string(),
        logos: z.array(z.string()),
      }),
      customExperience: z.object({
        heading: z.string(),
        description: z.string(),
      }),
    }),
    guides: z.object({
      hub: z.object({ heroHeading: z.string(), filtersLabel: z.string(), featuredHeading: z.string() }),
      articleTemplate: z.object({
        heroAlt: z.string(),
        sections: z.array(z.object({ title: z.string(), body: z.string() })),
        inlineTeasersHeading: z.string(),
      })
    }),
    about: z.object({ storyHeading: z.string(), missionHeading: z.string(), valuesHeading: z.string(), numbersHeading: z.string() }),
    contact: z.object({ 
      heading: z.string(), 
      phoneLabel: z.string(), 
      emailLabel: z.string(), 
      hoursLabel: z.string(),
      form: z.object({
        nameLabel: z.string(),
        emailLabel: z.string(),
        phoneLabel: z.string(),
        messageLabel: z.string(),
        namePlaceholder: z.string(),
        emailPlaceholder: z.string(),
        phonePlaceholder: z.string(),
        messagePlaceholder: z.string(),
        submitLabel: z.string(),
      }),
    }),
    ownerServices: z.object({
      hero: z.object({ headline: z.string(), subhead: z.string() }),
      valuePillars: z.array(z.object({ title: z.string(), body: z.string(), icon: z.string() })),
      services: z.array(z.object({ 
        title: z.string(), 
        body: z.string(),
        icon: z.string()
      })),
      enterpriseServices: z.array(z.object({ 
        title: z.string(), 
        body: z.string(),
        icon: z.string()
      })).optional(),
      pricing: z.array(z.object({ name: z.string(), priceNote: z.string(), includes: z.array(z.string()) })),
      upliftClaim: z.string(),
      onboarding: z.array(z.object({ step: z.string(), description: z.string() })),
      testimonials: z.array(z.object({ 
        name: z.string(), 
        text: z.string(), 
        role: z.string(), 
        initial: z.string() 
      })),
      faq: z.array(faqSchema),
      cta: NavItem,
      leadForm: z.object({ heading: z.string(), submitLabel: z.string() }),
      onboardingProcess: z.object({
        heading: z.string(),
      }),
    }),
    policies: z.object({ templateHeading: z.string(), lastUpdatedLabel: z.string() }),
    trustBadges: z.array(z.object({ 
      icon: z.string(), 
      label: z.string(), 
      text: z.string() 
    })),
  })
});

export type SiteConfig = z.infer<typeof siteConfigSchema>;

export const siteConfig: SiteConfig = siteConfigSchema.parse({
  brand: {
    name: "Shiliki Hosting",
    tagline: "Professional Co-Hosting & Property Management",
    logoAlt: "Shiliki Hosting Logo",
    logoPath: "/images/shillinki hosting-logo.webp",
    footerDescription: "Your trusted partner in premium property management and curated experiences. We deliver measurable results with +50% revenue growth and 4.85 average guest reviews.",
  },
  nav: {
    main: [
      { label: "Properties", href: "/site/properties" },
      { label: "Experiences", href: "/site/experiences" },
      { label: "Stay +28 nights", href: "https://asunnot.oikotie.fi/vuokra-asunnot?pagination=1&keywords%5B%5D=Shillinki&cardType=101" },
      { label: "For owners", href: "#owners" },
    ],
    utility: [
      { label: "Language switcher placeholder", href: "#" },
      { label: "Contact", href: "/site/contact" },
    ],
    owners: [
      { label: "Co-Hosting by Shiliki", href: "/site/owner-services" },
      { label: "Host login", href: "https://dashboard.hostaway.com/overview" },
    ],
    ctas: {
      primary: { label: "Book Now", href: "/site/properties" },
    },
  },
  footer: {
    quickLinks: [
      { label: "About us", href: "/site/about" },
      { label: "Contact", href: "/site/contact" },
      { label: "Properties", href: "/site/properties" },
      { label: "Experiences", href: "/site/experiences" },
      { label: "Guides", href: "/site/guides" },
    ],
    locations: {
      finland: [
        { label: "Helsinki", href: "/site/properties?location=helsinki" },
        { label: "Himos", href: "/site/properties?location=himos" },
        { label: "Jyväskylä", href: "/site/properties?location=jyvaskyla" },
        { label: "Kuopio", href: "/site/properties?location=kuopio" },
        { label: "Levi", href: "/site/properties?location=levi" },
        { label: "Oulu", href: "/site/properties?location=oulu" },
        { label: "Ruka", href: "/site/properties?location=ruka" },
        { label: "Tahko", href: "/site/properties?location=tahko" },
        { label: "Tampere", href: "/site/properties?location=tampere" },
        { label: "Turku", href: "/site/properties?location=turku" },
      ],
      spain: [
        { label: "Costa del Sol", href: "/site/properties?location=costa-del-sol" },
      ],
    },
    contact: { address: "123 Market Street, Suite 400, San Francisco, CA", phone: "+1 (555) 123-4567", email: "hello@brand.com" },
    social: [
      { label: "Instagram", href: "#" },
      { label: "Facebook", href: "#" },
    ],
    legal: [
      { label: "Terms", href: "/policies/terms" },
      { label: "Privacy", href: "/policies/privacy" },
      { label: "Cookies", href: "/policies/cookies" },
      { label: "Accessibility", href: "/policies/accessibility" },
      { label: "Sitemap", href: "/sitemap.xml" },
    ],
  },
  pages: {
    home: {
      hero: {
        headline: "Stay With Hosts Who Care About Every Detail",
        subhead: "",
        backgroundAlt: "Modern property management dashboard showing revenue analytics",
        ctas: [
          { label: "Get Free Property Analysis", href: "/site/owner-services" },
          { label: "View Our Properties", href: "/site/properties" },
        ],
        showSearch: true,
      },
      keyValueStrip: [
        { icon: "trending-up", label: "+50% Revenue Growth", description: "Proven strategies that consistently increase property income" },
        { icon: "star", label: "4.85 Average Rating", description: "Exceptional guest experiences that drive repeat bookings" },
        { icon: "cpu", label: "AI-Powered Management", description: "Automated systems that optimize pricing and operations 24/7" },
      ],
      featuredProperties: {
        heading: "Featured Properties",
        title: "Most Loved Properties",
        description: "Discover our most popular properties, handpicked for exceptional experiences",
        items: [
          { 
            id: "p1", 
            title: "Spacious & Private 3BR Villa with Pool and Ocean Views", 
            location: "Costa del Sol, Spain", 
            imageAlt: "Spacious villa with pool and ocean views", 
            beds: 3, 
            baths: 3, 
            guests: 10, 
            priceFrom: 189, 
            href: "/site/properties",
            imageUrl: "https://bookingenginecdn.hostaway.com/listing/139163-369965-7O8wAHe8cyzsyMcnH1a0ooeAqWquwUJWA-knHkP--nJg-68aeed345ba6f?width=800&quality=70&format=webp&v=2"
          },
          { 
            id: "p2", 
            title: "Design Top Floor Studio in Centre of Helsinki", 
            location: "Helsinki, Finland", 
            imageAlt: "Design studio in Helsinki city center", 
            beds: 1, 
            baths: 1, 
            guests: 2, 
            priceFrom: 89, 
            href: "/site/properties",
            imageUrl: "https://bookingenginecdn.hostaway.com/listing/139163-384917-LsiltqFEJ1dJOTQfJ6mdh3RW3dThmBKFswLDQP9UXAc-6818d3303e5fb?width=800&quality=70&format=webp&v=2"
          },
          { 
            id: "p3", 
            title: "KANSI - 15th Floor Penthouse with Jacuzzi & Terrace", 
            location: "Tampere, Finland", 
            imageAlt: "15th floor penthouse with jacuzzi and terrace in Tampere", 
            beds: 1, 
            baths: 1, 
            guests: 4, 
            priceFrom: 129, 
            href: "/site/properties",
            imageUrl: "https://bookingenginecdn.hostaway.com/listing/139163-361529-r-gbOe9q-4WakEUyQvBs8bbIq79KEzjimAE6BI5lCFQ-67b0f5a2a8eb2?width=800&quality=70&format=webp&v=2"
          },
          { 
            id: "p4", 
            title: "Luxury Helsinki Penthouse", 
            location: "Helsinki, Finland", 
            imageAlt: "Luxury penthouse in Helsinki", 
            beds: 3, 
            baths: 2, 
            guests: 6, 
            priceFrom: 199, 
            href: "/site/properties",
            imageUrl: "https://bookingenginecdn.hostaway.com/listing/139163-369965-KepL4756wFkwbIGD2rIKih7Pp5yhrsvlJiuthxET-g0-68aeed38e4f8b?width=800&quality=70&format=webp&v=2"
          },
          { 
            id: "p5", 
            title: "Spacious & Private 4BR Villa next to Kultaranta Resort with panorama views", 
            location: "Turku, Finland", 
            imageAlt: "Spacious villa next to Kultaranta Resort with panorama views", 
            beds: 4, 
            baths: 1, 
            guests: 8, 
            priceFrom: 199, 
            href: "/site/properties",
            imageUrl: "https://bookingenginecdn.hostaway.com/listing/139163-362994-pHI2X3CQmmDsFeeCKgYMltDzZVkifD0dxENMoa20ah0-6836fe65e1caa?width=800&quality=70&format=webp&v=2"
          },
          { 
            id: "p6", 
            title: "Family-Friendly Helsinki Apartment", 
            location: "Helsinki, Finland", 
            imageAlt: "Family-friendly apartment in Helsinki", 
            beds: 2, 
            baths: 1, 
            guests: 4, 
            priceFrom: 119, 
            href: "/site/properties",
            imageUrl: "https://bookingenginecdn.hostaway.com/listing/139163-384917-I--Z2jzca9FlA292ZxLVjdNU-D0QWPwRxsBy--NVQAvVE-6818d3483add8?width=800&quality=70&format=webp&v=2"
          },
          { 
            id: "p7", 
            title: "Executive Suite Helsinki", 
            location: "Helsinki, Finland", 
            imageAlt: "Executive suite in Helsinki", 
            beds: 2, 
            baths: 2, 
            guests: 4, 
            priceFrom: 159, 
            href: "/site/properties",
            imageUrl: "https://bookingenginecdn.hostaway.com/listing/139163-384917-LsiltqFEJ1dJOTQfJ6mdh3RW3dThmBKFswLDQP9UXAc-6818d3303e5fb?width=800&quality=70&format=webp&v=2"
          },
          { 
            id: "p8", 
            title: "Modern Helsinki Loft", 
            location: "Helsinki, Finland", 
            imageAlt: "Modern loft in Helsinki", 
            beds: 2, 
            baths: 1, 
            guests: 4, 
            priceFrom: 139, 
            href: "/site/properties",
            imageUrl: "https://bookingenginecdn.hostaway.com/listing/139163-384917-I--Z2jzca9FlA292ZxLVjdNU-D0QWPwRxsBy--NVQAvVE-6818d3483add8?width=800&quality=70&format=webp&v=2"
          },
          { 
            id: "p9", 
            title: "Premium Helsinki Apartment", 
            location: "Helsinki, Finland", 
            imageAlt: "Premium apartment in Helsinki", 
            beds: 3, 
            baths: 2, 
            guests: 6, 
            priceFrom: 179, 
            href: "/site/properties",
            imageUrl: "https://bookingenginecdn.hostaway.com/listing/139163-384917-LsiltqFEJ1dJOTQfJ6mdh3RW3dThmBKFswLDQP9UXAc-6818d3303e5fb?width=800&quality=70&format=webp&v=2"
          },
        ],
      },
      experiencesHighlight: {
        heading: "Discover your new favorite stay",
        items: [
          { title: "Sauna Experience", blurb: "Traditional Finnish sauna with lake views", imageAlt: "Traditional Finnish sauna with lake views", href: "/site/experiences" },
          { title: "Aurora Borealis", blurb: "Northern lights viewing in Lapland", imageAlt: "Aurora borealis in Finnish Lapland", href: "/site/experiences" },
          { title: "Design District", blurb: "Helsinki's modern design and architecture", imageAlt: "Modern Finnish design and architecture", href: "/site/experiences" },
          { title: "Archipelago", blurb: "Island hopping in the Baltic Sea", imageAlt: "Finnish archipelago islands", href: "/site/experiences" },
          { title: "Forest Retreat", blurb: "Peaceful cabin in Finnish wilderness", imageAlt: "Cabin in Finnish forest", href: "/site/experiences" },
        ],
      },
      features: {
        heading: "Why Choose Us",
        description: "Discover how our professional property management services can maximize your rental income and minimize your stress.",
        cta: { label: "Learn more", href: "/site/owner-services" },
        items: [
          { title: "Verified Properties", description: "All properties are thoroughly vetted and verified for quality and safety standards", icon: "shield" },
          { title: "Premium Experience", description: "Enjoy luxury amenities and exceptional service at every property", icon: "star" },
          { title: "Secure Booking", description: "Safe and secure payment processing with full booking protection", icon: "lock" },
          { title: "Personalized Service", description: "Tailored recommendations and support throughout your stay", icon: "heart" },
          { title: "Prime Locations", description: "Hand‑picked destinations close to beaches, dining, and top attractions", icon: "map-pin" },
          { title: "Flexible Stays", description: "Choose the dates and durations that suit your plans with ease", icon: "calendar" },
          { title: "Local Support", description: "Friendly guest support with on‑the‑ground knowledge when you need it", icon: "headphones" },
          { title: "Quality Assured", description: "Consistent standards for comfort, cleanliness, and amenities across stays", icon: "badge-check" },
        ],
      },
      coHostPitch: {
        leftImageUrl: "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1000&dpr=1",
        leftHeading: "Co-Hosted by Shiliki Hosting",
        leftSub: "List your property with us to get the best results!",
        items: [
          {
            title: "Maximize revenue & profitability",
            body: "We list your property to 300+ websites, optimize visibility on each platform, and update pricing daily using multiple data points to ensure bookings."
          },
          {
            title: "Save time & outsource operations",
            body: "We provide a professional Property Management Software as a service. We handle customer service, cleaning, key handling, and guest vetting."
          },
          {
            title: "Make your life easy!",
            body: "Get detailed monthly reporting, a clear view of performance, and we facilitate payments and transfers of rental income to you."
          }
        ],
        cta: { label: "Book a meeting", href: "/site/contact" }
      },
      bookDirect: { heading: "Why book direct section heading placeholder", bullets: ["Book direct benefit placeholder", "Exclusive perk placeholder"] },
      reviews: { heading: "Guest reviews section heading placeholder", items: [ { name: "Reviewer name placeholder", text: "Review text placeholder", rating: 5 } ] },
      guideTeaser: { heading: "Local guide teaser section heading placeholder", items: [ { title: "Guide teaser card title placeholder", href: "/site/guides", imageAlt: "Guide teaser image alt placeholder" } ] },
      faq: { 
        heading: "FAQs", 
        items: [
          { q: "How can I book an apartment from you?", a: "You can book directly with us here on the website. You can also contact us for a quotation if you want." },
          { q: "I'd like to stay longer than 28 nights. How can I book a property long-term?", a: "For long-term inquiries we ask you to contact us to request a quotation and confirm availability." },
          { q: "What is included in the rental payment?", a: "The accommodation payment includes the apartment rent for the selected time. Typically included are linens, towels, coffee, tea, electricity, WiFi and water. If something is not included, it is mentioned in the listing description." },
          { q: "Can I cancel my rental free of charge?", a: "If you booked through our booking engine, it may be possible to cancel free of charge depending on the policy. Contact us for more information." },
          { q: "How can I get to the property I booked?", a: "We send detailed check‑in instructions 48 hours prior to arrival. Please check your email. If you cannot find them, contact us and we will resend." },
          { q: "For how long can I rent a property?", a: "You can rent from one night to several years. For stays longer than 28 nights, please contact us to confirm availability and pricing." },
          { q: "We rented a property and something is wrong. What should we do?", a: "Please report any defects or repair needs to us or your host immediately. If you cannot reach us, you can also report urgent defects to the building’s maintenance company (contact info is usually on the notice board)." },
          { q: "Is there free parking included in the property rent?", a: "Some properties include free parking and some do not. If free parking is included, it will be mentioned in the property description." },
          { q: "Will the tenant incur other costs beyond the rent?", a: "The rent usually includes WiFi, electricity, water and heating. Cleaning, towels and linens may or may not be included—see the listing or ask us for details." },
          { q: "I’d like to extend my stay. Is this possible?", a: "Extensions are often possible. Contact us or your host directly so we can check availability and update your booking." },
          { q: "What facilities and furniture does the property include?", a: "Furniture varies by property, but commonly includes a bed, sofa, TV, dining set, full set of dishes, small appliances and a washing machine. See the listing for the exact inventory or contact us for details." },
          { q: "Help! I got locked out—what do I do?", a: "Contact your host or us first. If you can’t reach us, you may contact the building’s maintenance company. You may need proof of tenancy (e.g., move‑in notice or lease copy)." },
          { q: "I received a link to an online check‑in form. Is it mandatory?", a: "In most properties we require a mandatory online check‑in form. If unsure, contact us to verify the link. You can find our privacy policy and personal data processing description on our site." },
          { q: "How fast is the WiFi?", a: "Internet speed varies by property. Most have fast fiber, while some use 4G. Contact us for the speed of a specific listing." },
          { q: "Is a rental deposit required?", a: "Deposit requirements are determined case‑by‑case and depend on the length and timing of the rental. Contact us to confirm whether a deposit applies." },
          { q: "Can I bring a pet?", a: "Pets must always be agreed with us or your host in writing. Unless the listing states pets are welcome, they are not allowed without prior approval." },
          { q: "Why does my quoted price differ from the advertised price online?", a: "Some online prices are starting rates based on specific periods. Final pricing depends on the property characteristics and the length and timing of your stay." }
        ] 
      },
      ownerTeaser: { heading: "List Your Property with Us", blurb: "Join our network of premium property owners and start earning more with our professional management services", cta: { label: "Request consultation", href: "/site/owner-services" } },
    },
    properties: {
      hero: { headline: "All properties hero headline placeholder", subhead: "All properties hero subheading placeholder" },
      filters: ["Destination", "Price", "Bedrooms", "Baths", "Guests", "Type", "Amenities", "Pet‑friendly", "Work‑friendly", "Accessibility"],
      sort: ["Price", "Bedrooms", "Rating", "New", "Featured"],
      emptyState: "Properties empty state message placeholder",
    },
    experiences: {
      hero: { headline: "Curated Experiences", subhead: "Discover unique adventures and unforgettable moments" },
      categories: [
        { key: "beach", name: "Beach Getaways", href: "#" },
        { key: "mountain", name: "Mountain Adventures", href: "#" },
        { key: "city", name: "City Experiences", href: "#" },
        { key: "food", name: "Wine & Dining", href: "#" },
        { key: "water", name: "Water Sports", href: "#" },
        { key: "cultural", name: "Cultural Tours", href: "#" },
      ],
      featured: [ { title: "Featured experience title placeholder", blurb: "Featured experience blurb placeholder", href: "#" } ],
      seasonal: [ { title: "Seasonal highlight title placeholder", timeframe: "Seasonal timeframe placeholder", href: "#" } ],
      partnerLogosAlt: ["Partner logo alt placeholder"],
      cta: { label: "Request concierge", href: "/site/contact" },
      detailTemplate: {
        overviewHeading: "Experience detail overview heading placeholder",
        inclusionsHeading: "Experience inclusions heading placeholder",
        durationLabel: "Experience duration label placeholder",
        locationLabel: "Experience location label placeholder",
        cancellationHeading: "Experience cancellation heading placeholder",
        requestCtaLabel: "Experience request CTA label placeholder",
      },
      addOns: [ { title: "Add‑on card title placeholder", description: "Add‑on card description placeholder", href: "#" } ],
      exploreByCategory: {
        heading: "Explore by Category",
        description: "Discover curated experiences tailored to your interests and travel style",
      },
      partners: {
        heading: "Trusted by leading partners",
        logos: ["Partner 1", "Partner 2", "Partner 3", "Partner 4", "Partner 5"],
      },
      customExperience: {
        heading: "Need a custom experience?",
        description: "Our concierge team can help you plan the perfect adventure.",
      },
    },
    guides: {
      hub: { heroHeading: "Travel guides hub hero heading placeholder", filtersLabel: "Guides filters label placeholder", featuredHeading: "Featured posts heading placeholder" },
      articleTemplate: {
        heroAlt: "Guide article hero image alt placeholder",
        sections: [
          { title: "What to do section heading placeholder", body: "What to do section body placeholder" },
          { title: "Where to eat section heading placeholder", body: "Where to eat section body placeholder" },
          { title: "Hidden gems section heading placeholder", body: "Hidden gems section body placeholder" },
          { title: "Day trips section heading placeholder", body: "Day trips section body placeholder" },
          { title: "Transport section heading placeholder", body: "Transport section body placeholder" },
          { title: "Safety section heading placeholder", body: "Safety section body placeholder" },
          { title: "Accessibility section heading placeholder", body: "Accessibility section body placeholder" },
        ],
        inlineTeasersHeading: "Inline property/experience teasers heading placeholder",
      },
    },
    about: { storyHeading: "About us story section heading placeholder", missionHeading: "Mission section heading placeholder", valuesHeading: "Values section heading placeholder", numbersHeading: "Our numbers section heading placeholder" },
    contact: { 
      heading: "Get in Touch", 
      phoneLabel: "Contact phone label placeholder", 
      emailLabel: "Contact email label placeholder", 
      hoursLabel: "Contact hours label placeholder",
      form: {
        nameLabel: "Name",
        emailLabel: "Email",
        phoneLabel: "Phone",
        messageLabel: "Message",
        namePlaceholder: "Your name",
        emailPlaceholder: "your.email@example.com",
        phonePlaceholder: "Your phone number",
        messagePlaceholder: "Your message",
        submitLabel: "Send Message",
      },
    },
    ownerServices: {
      hero: { headline: "Maximize Your Property's Potential", subhead: "Two flexible options: Co‑Hosted by Shillinki or Enterprise Co‑Hosting—expert management powered by modern tech." },
      valuePillars: [
        { 
          title: "Increased Revenue", 
          body: "Our proven strategies and market expertise help property owners achieve 20-40% higher rental income compared to self-management.", 
          icon: "trending-up" 
        },
        { 
          title: "Peace of Mind", 
          body: "24/7 professional management means you can enjoy passive income without the stress of day-to-day property operations.", 
          icon: "shield" 
        },
        { 
          title: "Premium Guest Experience", 
          body: "We maintain high standards and provide exceptional service, leading to better reviews and repeat bookings.", 
          icon: "star" 
        }
      ],
      services: [
        { 
          title: "Maximizing visibility", 
          body: "We list your property to over 300 websites and maximize visibility on each booking platform by utilizing AI & our platform knowledge.", 
          icon: "trending-up" 
        },
        { 
          title: "PMS as a service", 
          body: "We offer you a PMS as a service, where you can manage your booking calendar and communications from one place for all booking websites.", 
          icon: "smile" 
        },
        { 
          title: "Dynamic pricing", 
          body: "We create a property-specific pricing strategy and constantly update prices based on multiple data points to boost your rental revenue.", 
          icon: "dollar-sign" 
        },
        { 
          title: "Professional photos", 
          body: "We'll take professional photos of the property with styling to maximize clicks & visibility on booking channels.", 
          icon: "camera" 
        },
        { 
          title: "Organizing payments", 
          body: "We collect the rental income for you from all +300 websites and transfer the rental income to you once a month.", 
          icon: "credit-card" 
        },
        { 
          title: "STR consultation", 
          body: "We are your professional co-host and consult you on various aspects of your short-term rental business.", 
          icon: "message-circle" 
        },
        { 
          title: "Property access control", 
          body: "We can arrange a smart lock or key handover to the property & automation concerning these.", 
          icon: "key" 
        },
        { 
          title: "Professional cleaning & supplies", 
          body: "We ensure high customer satisfaction with high-quality yet cost-effective cleaning, hotel-grade textiles and replenishment of supplies such as coffee, tea and toilet paper.", 
          icon: "sparkles" 
        }
      ],
      enterpriseServices: [
        { 
          title: "Visibility + professional photos", 
          body: "Boost exposure across 300+ sites and convert with high‑impact, styled photography.", 
          icon: "trending-up" 
        },
        { 
          title: "PMS as a service", 
          body: "Centralize calendars and communications for your team from one place across all channels.", 
          icon: "smile" 
        },
        { 
          title: "OMS as a service", 
          body: "Operate at scale with an operations management system for staff, partners and workflows.", 
          icon: "cog" 
        },
        { 
          title: "Tailored AI Assistant", 
          body: "Automate >95% of guest messaging and internal tasks using AI chatbots and assistants.", 
          icon: "cpu" 
        },
        { 
          title: "Dynamic pricing", 
          body: "Property‑specific strategy with continuous updates from multi‑source market data.", 
          icon: "dollar-sign" 
        },
        { 
          title: "Automated guest vetting", 
          body: "AI‑assisted verification including contract automation and ID checks for safer stays.", 
          icon: "shield-check" 
        },
        { 
          title: "Organizing payments", 
          body: "Aggregate payouts from all channels and transfer rental income monthly.", 
          icon: "credit-card" 
        },
        { 
          title: "STR consultation", 
          body: "Professional co‑host advisory across the full short‑term rental operation.", 
          icon: "message-circle" 
        }
      ],
      pricing: [
        { name: "Pricing plan name placeholder", priceNote: "Pricing plan note placeholder", includes: ["Pricing include placeholder"] },
        { name: "Pricing plan name placeholder", priceNote: "Pricing plan note placeholder", includes: ["Pricing include placeholder"] },
        { name: "Pricing plan name placeholder", priceNote: "Pricing plan note placeholder", includes: ["Pricing include placeholder"] }
      ],
      upliftClaim: "Revenue uplift claim placeholder",
      onboarding: [
        { 
          step: "Step 1", 
          description: "Get a free property audit and market analysis to understand your property's potential." 
        },
        { 
          step: "Step 2", 
          description: "We help you build your rental strategy using our comprehensive property management solution." 
        },
        { 
          step: "Step 3", 
          description: "You're empowered to earn more with full visibility and tools that are easy to use." 
        }
      ],
      testimonials: [
        { 
          name: "Sarah Johnson", 
          text: "Since partnering with this management team, my rental income has increased by 35% in just 6 months. Their professional approach and attention to detail have made all the difference. I finally have peace of mind knowing my property is in expert hands.",
          role: "Property Owner",
          initial: "S"
        },
        { 
          name: "Michael Chen", 
          text: "The level of service is exceptional. They handle everything from guest communication to maintenance, and the financial reporting is crystal clear. My property has never been more profitable or well-maintained.",
          role: "Real Estate Investor",
          initial: "M"
        },
        { 
          name: "Emily Rodriguez", 
          text: "I was hesitant about property management services, but this team exceeded all my expectations. They've transformed my vacation home into a thriving rental business. The ROI has been incredible.",
          role: "Vacation Home Owner",
          initial: "E"
        },
        { 
          name: "David Thompson", 
          text: "Professional, reliable, and results-driven. They've helped me maximize my property's potential while taking all the stress out of property management. Highly recommend their services.",
          role: "Property Portfolio Owner",
          initial: "D"
        },
        { 
          name: "Lisa Park", 
          text: "The marketing strategies they implemented have brought in higher-quality guests and increased my bookings significantly. Their 24/7 support gives me complete confidence in their service.",
          role: "Luxury Property Owner",
          initial: "L"
        }
      ],
      faq: [
        { q: "I have a co-hosting contract with you. Can I use the apartment myself?", a: "Absolutely. Contact us and we'll book an owner stay for you as long as the dates are available. You can also check availability in your owner dashboard." },
        { q: "I'd like to rent my property to you with a fixed rent. Is this possible?", a: "We are flexible and open to different collaboration models. Contact our sales team to discuss options, including fixed‑rent arrangements." },
        { q: "Who does the cleaning in the property?", a: "If cleaning is included in our contract, we take care of it end‑to‑end using our in‑house team and vetted partners, including linens, towels and supplies per the service scope." },
        { q: "Is your service management fee fixed or tied to revenue?", a: "Our fee depends on the scope and contract. Typically it is a percentage of the property's gross rental income. Contact sales for pricing." },
        { q: "How do you ensure cleaning and service quality?", a: "We use modern tooling for route planning, AI‑assisted communications and quality tracking, and work with top operational partners to ensure high guest satisfaction." },
        { q: "Who takes the insurance and what should it cover?", a: "Usually the host takes the property insurance. Ensure it covers short‑term rentals and loss of income in case of interruption." },
        { q: "Do you offer a guaranteed return of income?", a: "If we rent the property from you on a fixed‑rent basis, we pay the fixed rent monthly. Otherwise income is variable and not guaranteed." },
        { q: "Can I influence the rental prices?", a: "Yes. You can contact our team to suggest changes. We optimize prices daily to stay competitive and maximize revenue." },
        { q: "Can you help with local short‑term rental legislation?", a: "Yes—we can consult on local requirements and best practices. Contact us to book a meeting." },
        { q: "What are the top PMS features I get access to?", a: "Our PMS offers AI messaging, automated pricing, financial dashboards, review automation and more. Fully managed hosts get calendar and monthly statements. Contact sales for a demo." },
        { q: "Is the co‑hosting contract fixed?", a: "Contracts are fixed for the first 12 months with an early‑termination option per the service agreement. This allows time for visibility and reviews to build." },
        { q: "Where are properties listed and who manages guest payments?", a: "We distribute to 300+ channels and handle guest payments into a client reserve account, paying hosts monthly—making the process simple and time‑saving." },
        { q: "Can I keep using my own marketing channels?", a: "Yes. We can coordinate while you continue using your own channels. Contact sales to align on the approach." },
        { q: "If a guest causes damage, who pays?", a: "Typically the main host or owner is the counterparty. Guests are liable per the rental agreement; we can facilitate deposits and vetting if agreed, but we are not responsible for damages." },
        { q: "How much more revenue do properties make with you?", a: "+50% annual uplift is common, but varies by region and property. Contact us for a personalized revenue analysis." }
      ],
      cta: { label: "Request consultation", href: "/site/contact" },
      leadForm: { heading: "Ready to Get Started?", submitLabel: "Request Consultation" },
      onboardingProcess: {
        heading: "Onboarding Process",
      },
    },
    policies: { templateHeading: "Policy template heading placeholder", lastUpdatedLabel: "Last updated label placeholder" },
    trustBadges: [
      { icon: "shield", label: "Trust badge 1 alt placeholder", text: "Secure Booking" },
      { icon: "award", label: "Trust badge 2 alt placeholder", text: "Award Winner" },
      { icon: "users", label: "Trust badge 3 alt placeholder", text: "10K+ Guests" },
      { icon: "star", label: "Trust badge 4 alt placeholder", text: "4.9/5 Rating" },
    ],
  },
});
