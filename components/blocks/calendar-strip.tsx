"use client";

import { useState } from "react";
import { Calendar } from "lucide-react";
import Container from "@/components/ui/container";
import Button from "@/components/ui/button";

export default function CalendarStrip() {
  const [isTimesModalOpen, setIsTimesModalOpen] = useState(false);

  return (
    <>
      {/* Owner consult strip */}
      <div className="mt-10 z-10 mb-12">
        <Container>
          <div className="w-full rounded-full bg-emerald-900/90 text-white px-4 md:px-6 py-3 flex items-center gap-3 md:gap-4 flex-wrap justify-between shadow-lg">
            <div className="flex items-center gap-2 md:gap-3">
              <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-white/10 flex items-center justify-center">
                <Calendar className="w-4 h-4 md:w-5 md:h-5 text-white" />
              </div>
              <span className="text-sm md:text-base font-medium">
                Property owner? Schedule a free consult:
              </span>
            </div>
            <div className="ml-auto">
              <Button variant="ghost" size="sm" className="text-white/90 hover:text-white underline underline-offset-4" onClick={() => setIsTimesModalOpen(true)}>
                See availability
              </Button>
            </div>
          </div>
        </Container>
      </div>
      
      {/* Times modal mock */}
      {isTimesModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-emerald-700" />
                <h3 className="text-lg font-semibold">All available times</h3>
              </div>
              <button aria-label="Close" className="p-2 rounded-md hover:bg-gray-100" onClick={() => setIsTimesModalOpen(false)}>
                ✕
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                "9:00 AM","9:30 AM","10:00 AM","10:30 AM","11:00 AM","11:30 AM",
                "12:00 PM","12:30 PM","1:00 PM","1:30 PM","2:00 PM","2:30 PM"
              ].map((t) => (
                <button key={t} className="text-sm px-3 py-2 rounded-full border border-gray-200 hover:border-emerald-600 hover:text-emerald-700">
                  {t}
                </button>
              ))}
            </div>
            <div className="mt-6 flex justify-end">
              <Button variant="primary" onClick={() => setIsTimesModalOpen(false)}>Done</Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
