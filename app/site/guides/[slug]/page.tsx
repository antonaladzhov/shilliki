import { siteConfig } from "@/app/config/site-config";
import Container from "@/components/ui/container";
import GuideSections from "@/components/blocks/guide-sections";
import Link from "next/link";

interface GuideArticlePageProps {
  params: Promise<{ slug: string }>;
}

export default async function GuideArticlePage({ params }: GuideArticlePageProps) {
  const { slug } = await params;
  if (slug === "new-business-collaboration") {
    const title = "New business collaboration in Ruka & Rovaniemi makes Airbnb renting easier";
    const date = "Aug 13, 2025";
    const readTime = "4 min read";
    const heroAlt = "Scandinavian home interior";
    return (
      <>
        {/* Hero */}
        <section className="relative">
          <div className="h-72 md:h-96 w-full overflow-hidden">
            <img
              src="https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&dpr=1"
              alt={heroAlt}
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        {/* Content */}
        <Container>
          <div className="py-8 md:py-12 max-w-3xl mx-auto">
            {/* Breadcrumbs */}
            <nav aria-label="Breadcrumb" className="text-sm mb-6">
              <ol className="flex items-center gap-2 text-muted-foreground">
                <li><Link href="/" className="hover:underline">Home</Link></li>
                <li>/</li>
                <li><Link href="/site/guides" className="hover:underline">Guides</Link></li>
                <li>/</li>
                <li aria-current="page" className="text-foreground">{title}</li>
              </ol>
            </nav>

            {/* Header */}
            <header className="mb-6">
              <h1 className="text-4xl font-heading font-bold text-foreground">{title}</h1>
              <div className="mt-3 flex items-center gap-3 text-sm text-muted-foreground">
                <span>By Team Shiliki</span>
                <span>•</span>
                <time dateTime="2025-08-13">{date}</time>
                <span>•</span>
                <span>{readTime}</span>
              </div>
            </header>

            {/* Body */}
            <article className="prose prose-neutral max-w-none">
              <p>
                We are pleased to announce a new collaboration that will bring even smoother service to the Airbnb rental market in Ruka and Rovaniemi. We have joined forces with
                <a href="https://www.raikasgroup.fi/" target="_blank" rel="noopener noreferrer"> Raikas Group</a>, a Finnish cleaning company specializing in high‑quality cleaning services, to offer our customers a comprehensive and more worry‑free solution for short‑term rental operations.
              </p>
              <h2>What will change?</h2>
              <ul>
                <li>A professional and reliable cleaning service, always on time and high quality via our local partner Raikas Group.</li>
                <li>The option to outsource the entire management of a short‑term rental property — marketing, bookings, guest communication and more.</li>
              </ul>
              <h2>Who is this for?</h2>
              <p>
                The service is designed for homeowners and property managers who want to save time, reduce stress and ensure that their properties are always guest‑ready.
              </p>
              <h2>Why is this good news?</h2>
              <p>
                Our partnership brings together quality cleaning and professional rental management — less worry and more time for you.
              </p>
              <h2>Interested?</h2>
              <p>
                If you would like to hear more or join the service, please <Link href="/site/contact" className="underline">contact us</Link>. We are happy to show how we can make short‑term rentals easier and more profitable.
              </p>
            </article>

            {/* Footer actions */}
            <div className="mt-10 pt-6 border-t border-border flex items-center justify-between text-sm text-muted-foreground">
              <div>Share:
                <a href="https://www.facebook.com/sharer/sharer.php" target="_blank" rel="noreferrer" className="ml-3 hover:underline">Facebook</a>
                <a href="https://twitter.com/intent/tweet" target="_blank" rel="noreferrer" className="ml-3 hover:underline">X</a>
                <a href="https://www.linkedin.com/shareArticle" target="_blank" rel="noreferrer" className="ml-3 hover:underline">LinkedIn</a>
              </div>
              <Link href="/site/guides" className="hover:underline">Back to Guides</Link>
            </div>
          </div>
        </Container>
      </>
    );
  }

  // Fallback template for other slugs
  return (
    <>
      {/* Hero */}
      <section className="h-64 bg-muted relative">
        <Container className="absolute inset-0 flex items-center">
          <h1 className="text-4xl font-heading text-white">
            Guide article title placeholder
          </h1>
        </Container>
      </section>

      {/* Content */}
      <Container>
        <div className="py-12 max-w-4xl mx-auto">
          <GuideSections />
          
          {/* Inline Teasers */}
          <section className="mt-12 pt-8 border-t border-border">
            <h2 className="text-2xl font-heading mb-6">
              {siteConfig.pages.guides.articleTemplate.inlineTeasersHeading}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-muted p-4 rounded-lg">
                <h3 className="font-medium mb-2">Related property teaser placeholder</h3>
                <p className="text-sm text-muted">Property description placeholder</p>
              </div>
              <div className="bg-muted p-4 rounded-lg">
                <h3 className="font-medium mb-2">Related experience teaser placeholder</h3>
                <p className="text-sm text-muted">Experience description placeholder</p>
              </div>
            </div>
          </section>
        </div>
      </Container>
    </>
  );
}
