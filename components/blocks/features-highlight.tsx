import { siteConfig } from "@/app/config/site-config";
import Container from "@/components/ui/container";
import Reveal from "@/components/ui/reveal";

export default function FeaturesHighlight() {
  const features = siteConfig.pages.home.features;
  const coHost = siteConfig.pages.home.coHostPitch;

  return (
    <section className="relative">
      {/* Background Bar - Short Height, Dark so light text has contrast */}
      <div className="relative h-80 md:h-96" style={{ backgroundColor: 'rgb(4, 56, 43)' }}>
        {/* Content on Background */}
        <div className="relative z-10 h-full flex flex-col justify-center items-center text-center text-white px-4">
          <h2 className="text-4xl font-bold mb-4 text-on-primary">{features.heading}</h2>
          <p className="text-xl max-w-3xl text-on-primary">
            {features.description ?? "Discover how our professional property management services can maximize your rental income and minimize your stress."}
          </p>
          {features.cta && (
            <div className="mt-4">
              <a href={features.cta.href} className="inline-block rounded-full bg-white text-emerald-900 px-5 py-2 font-medium hover:bg-neutral-100">
                {features.cta.label}
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Features Container - Extends Beyond Background */}
      <div className="relative -mt-8 md:-mt-12 px-4">
        <Container>
          <Reveal>
            <div className="bg-white shadow-2xl p-8 md:p-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {coHost.items.slice(0,3).map((item, idx) => (
                  <div key={idx} className="rounded-2xl border border-neutral-200 p-8 text-center">
                    <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#B4D2A0] flex items-center justify-center text-lg font-bold text-white">
                      {idx + 1}
                    </div>
                    <h4 className="text-lg font-semibold mb-2 text-gray-900">{item.title}</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.body}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex justify-center">
                <a href={coHost.cta.href} className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-[#B4D2A0] text-emerald-900 font-medium hover:bg-[#a8c894] transition-colors">
                  {coHost.cta.label}
                </a>
              </div>
            </div>
          </Reveal>
        </Container>
      </div>
    </section>
  );
}
