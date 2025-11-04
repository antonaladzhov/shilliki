import { siteConfig } from "@/app/config/site-config";
import Badge from "@/components/ui/badge";
import Select from "@/components/ui/select";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";

export default function PropertyFilters() {
  const amenitiesRef = useRef<HTMLDivElement>(null);
  const [activeAmenities, setActiveAmenities] = useState<string[]>([]);
  const scrollAmenities = (dir: "left" | "right") => {
    if (!amenitiesRef.current) return;
    const delta = dir === "left" ? -240 : 240;
    amenitiesRef.current.scrollBy({ left: delta, behavior: "smooth" });
  };

  const amenityChips = [
    "Wi‑Fi",
    "Parking",
    "Kitchen",
    "Washer",
    "Balcony",
    "AC",
    "Pet‑friendly",
    "Workspace",
    // removed Pool and Sauna per request
  ];

  return (
    <div className="flex items-center gap-2 w-full min-w-0">
      {/* Left arrow */}
      <button
        type="button"
        aria-label="Scroll left"
        onClick={() => scrollAmenities("left")}
        className="hidden md:inline-flex items-center justify-center w-8 h-8 rounded-full border border-border bg-white hover:bg-neutral-50 flex-shrink-0"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      {/* Amenity chips scroller */}
      <div className="relative flex-1 min-w-0">
        <div ref={amenitiesRef} className="amenities-scroll flex gap-2 overflow-x-auto pr-6 scrollbar-none">
          {amenityChips.map((label) => {
            const active = activeAmenities.includes(label);
            return (
              <button
                key={label}
                onClick={() =>
                  setActiveAmenities((prev) =>
                    prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]
                  )
                }
                className={`px-3 py-2 text-sm rounded-full transition-colors whitespace-nowrap flex-shrink-0 ${
                  active
                    ? "bg-neutral-900 text-white"
                    : "bg-neutral-100 text-neutral-900 hover:bg-neutral-200"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
        {/* Right fade */}
        <span className="pointer-events-none absolute right-0 top-0 h-full w-8 bg-gradient-to-l from-white to-transparent" />
      </div>

      {/* Right arrow */}
      <button
        type="button"
        aria-label="Scroll right"
        onClick={() => scrollAmenities("right")}
        className="hidden md:inline-flex items-center justify-center w-8 h-8 rounded-full border border-border bg-white hover:bg-neutral-50 flex-shrink-0"
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      {/* Sort dropdown aligned at the end */}
      <div className="flex items-center gap-2 pl-2 flex-shrink-0">
        <span className="text-sm text-muted-foreground hidden sm:inline">Sort</span>
        <Select
          aria-label="Sort properties"
          className="rounded-full bg-white px-3 py-2 text-sm shadow-sm hover:shadow transition-shadow min-w-[120px]"
        >
          {siteConfig.pages.properties.sort.map((option) => (
            <option key={option} value={option.toLowerCase()}>
              {option}
            </option>
          ))}
        </Select>
      </div>
    </div>
  );
}
