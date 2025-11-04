import Container from "@/components/ui/container";
import Button from "@/components/ui/button";
import ImgWithFallback from "@/components/ui/img-with-fallback";
import Link from "next/link";
import Reveal from "@/components/ui/reveal";
import Input from "@/components/ui/input";

interface PostItem {
  title: string;
  date: string; // already formatted label
  excerpt: string;
  href: string;
  imageAlt: string;
}

export default function LatestStories() {
  const posts: PostItem[] = [
    {
      title:
        "New collaboration in Ruka & Rovaniemi makes Airbnb renting easier",
      date: "Aug 13, 2025",
      excerpt:
        "We’ve partnered with Raikas Group to deliver high‑quality cleaning and full-service management, bringing quality and peace of mind in one package.",
      href: "/site/guides/new-business-collaboration",
      imageAlt: "Scandinavian living room with warm light",
    },
  ];

  return (
    <section className="py-20 bg-neutral-900">
      <Container>
        <Reveal>
          <div className="mb-10">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">Latest story</h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Single story (spans two columns on desktop) */}
          {posts.slice(0,1).map((post, idx) => (
            <Reveal key={idx} className="lg:col-span-2">
              <Link href={post.href} className="group block">
                <div className="overflow-hidden bg-neutral-800">
                  <div className="overflow-hidden">
                    <ImgWithFallback
                      src="https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&dpr=1"
                      alt={post.imageAlt}
                      width={1600}
                      height={900}
                      className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="pt-6 pb-6 px-2 md:px-4">
                    <p className="text-xs tracking-wider uppercase text-white/60">{post.date}</p>
                    <h3 className="mt-3 text-3xl font-semibold text-white group-hover:text-white/90 transition-colors">
                      {post.title}
                    </h3>
                    <p className="mt-4 text-white/80 max-w-3xl">
                      {post.excerpt}
                    </p>
                    <span className="mt-6 inline-flex items-center text-white font-medium group-hover:underline transition-all">
                      Read More →
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}

          {/* Newsletter widget */}
          <Reveal>
            <div className="bg-neutral-800/50 backdrop-blur-sm border border-neutral-700 p-6 rounded-xl">
              <h3 className="text-xl font-heading font-semibold text-white">Get our latest insights</h3>
              <p className="text-sm text-white/80 mt-2">
                Join our newsletter for market tips, hosting advice and new listings.
              </p>
              <form className="mt-4 space-y-3" aria-label="Subscribe to newsletter">
                <Input 
                  type="email" 
                  placeholder="you@example.com" 
                  className="w-full bg-neutral-700/50 border-neutral-600 text-white placeholder:text-gray-400 focus:border-white/50" 
                />
                <Button type="submit" className="w-full bg-white text-neutral-900 hover:bg-white/90">Subscribe</Button>
                <p className="text-xs text-white/60">We respect your privacy. Unsubscribe anytime.</p>
              </form>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}


