"use client";

import Container from "@/components/ui/container";
import Reveal from "@/components/ui/reveal";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

export default function Reviews() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const reviews = [
    {
      name: "Shakib Mahmud",
      role: "Happy Client",
      text: "This property exceeded all our expectations, especially the magnificent swimming pool. It was like our own private paradise—beautifully designed and impeccably maintained.",
      avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1"
    },
    {
      name: "Sarah Johnson",
      role: "Property Owner",
      text: "Working with Shiliki has been absolutely fantastic. They've increased our rental income by 60% and our property is always perfectly maintained. Highly professional team!",
      avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1"
    },
    {
      name: "Michael Chen",
      role: "Guest",
      text: "The attention to detail was incredible. From the moment we arrived until checkout, everything was seamless. The property was spotless and the amenities were top-notch.",
      avatar: "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1"
    },
    {
      name: "Emily Rodriguez",
      role: "Property Manager",
      text: "Shiliki's management services have transformed our rental business. Their marketing strategies and guest communication are outstanding. We couldn't be happier!",
      avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % reviews.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const currentReview = reviews[currentSlide];

  return (
    <section className="py-16 bg-neutral-50">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Section - Image */}
          <Reveal>
            <div className="relative">
              <Image
                src="https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1"
                alt="Beautiful property with modern architecture"
                width={800}
                height={600}
                className="w-full h-96 object-cover"
              />
            </div>
          </Reveal>

          {/* Right Section - Testimonial Slider */}
          <Reveal>
            <div className="space-y-6">
              {/* Header with navigation */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-4xl font-heading font-bold text-gray-900">
                    What Our Client Says
                  </h2>
                </div>
                
                {/* Navigation buttons */}
                <div className="flex space-x-2">
                  <button
                    onClick={prevSlide}
                    className="w-10 h-10 bg-secondary text-primary rounded-full flex items-center justify-center hover:bg-primary/10 transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextSlide}
                    className="w-10 h-10 bg-secondary text-primary rounded-full flex items-center justify-center hover:bg-primary/10 transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Testimonial Card */}
                    <div className="bg-white p-8 shadow-lg">
                {/* Quote icon */}
                <div className="text-6xl text-primary font-bold mb-6">"</div>
                
                {/* Testimonial text */}
                <p className="text-gray-700 text-lg leading-relaxed mb-8">
                  {currentReview.text}
                </p>
                
                {/* Client info */}
                <div className="flex items-center space-x-4">
                  <Image
                    src={currentReview.avatar}
                    alt={currentReview.name}
                    width={50}
                    height={50}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-gray-900">{currentReview.name}</p>
                    <p className="text-sm text-gray-500">{currentReview.role}</p>
                  </div>
                </div>
              </div>

              {/* Slide indicators */}
              <div className="flex justify-center space-x-2">
                {reviews.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentSlide ? 'bg-primary' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
