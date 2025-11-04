"use client";

import { siteConfig } from "@/app/config/site-config";
import Container from "@/components/ui/container";
import { useMemo, useState } from "react";
import { Minus, Plus } from "lucide-react";

interface FAQAccordionProps {
  path?: string;
}

export default function FAQAccordion({ path }: FAQAccordionProps) {
  // If we're on owner services, keep the original single list behavior
  const isOwnerServices = path === "/owner-services";
  const [activeTab, setActiveTab] = useState<"guests" | "hosts">("guests");
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [showAll, setShowAll] = useState(false);

  const guestItems = siteConfig.pages.home.faq.items;
  const hostItems = siteConfig.pages.ownerServices.faq;

  const items = useMemo(() => {
    if (isOwnerServices) return hostItems;
    return activeTab === "guests" ? guestItems : hostItems;
  }, [activeTab, isOwnerServices, guestItems, hostItems]);

  const displayedItems = isOwnerServices || showAll ? items : items.slice(0, 6);
  const heading = isOwnerServices ? "Owner Services FAQ" : "FAQs";

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-neutral-900" style={{ backgroundColor: 'rgb(4, 56, 43)' }}>
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto color-white">
          {/* Tabs column */}
          <div className="md:col-span-1">
            <h2 className="text-5xl font-heading font-bold mb-4 text-white">
              {heading}
            </h2>
            {!isOwnerServices && (
              <div role="tablist" aria-label="FAQ category" className="flex md:flex-col gap-3">
                <button
                  role="tab"
                  aria-selected={activeTab === "guests"}
                  onClick={() => { setActiveTab("guests"); setOpenIndex(0); setShowAll(false); }}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeTab === "guests" ? "bg-white text-gray-900 shadow-lg font-semibold" : "bg-white/20 text-white hover:bg-white/30"
                  }`}
                >
                  For guests
                </button>
                <button
                  role="tab"
                  aria-selected={activeTab === "hosts"}
                  onClick={() => { setActiveTab("hosts"); setOpenIndex(0); setShowAll(false); }}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeTab === "hosts" ? "bg-white text-gray-900 shadow-lg font-semibold" : "bg-white/20 text-white hover:bg-white/30"
                  }`}
                >
                  For hosts
                </button>
              </div>
            )}
          </div>

          {/* FAQ list column */}
          <div className="md:col-span-2">
            <div className="space-y-0">
              {displayedItems.map((item, index) => (
                <div key={index} className="bg-[#D8EFBE]">
                  <button
                    onClick={() => toggleItem(index)}
                    className="flex w-full items-center justify-between px-5 py-3 text-left hover:text-primary transition-colors"
                  >
                    <span className="text-lg font-medium">{item.q}</span>
                    <div className="ml-4 flex-shrink-0">
                      {openIndex === index ? (
                        <Minus className="h-5 w-5 transition-transform duration-200" />
                      ) : (
                        <Plus className="h-5 w-5 transition-transform duration-200" />
                      )}
                    </div>
                  </button>
                  
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="px-5 pb-5 text-on-bg/80 leading-relaxed">
                      {item.a}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {!isOwnerServices && items.length > 6 && !showAll && (
              <div className="mt-6">
                <button
                  onClick={() => setShowAll(true)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white hover:bg-primary/90 transition-colors font-semibold shadow-lg hover:shadow-xl"
                >
                  <Plus className="h-4 w-4" />
                  Show more
                </button>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
