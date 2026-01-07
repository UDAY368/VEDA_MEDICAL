"use client";

import { useState, useEffect, useRef } from "react";

export default function TestPackages() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const packages = [
    {
      name: "SWASTHFIT 1-NEW",
      parameters: "34 parameter(s) covered",
      description: "Overnight fasting preferred. Duly filled ASCVD form (Form...",
      actualPrice: 3530,
      discountPrice: 1870,
      discountPercent: 47,
      frequency: "Daily",
      icon: "📋",
      features: [
        { icon: "✓", text: "Complete Blood Count" },
        { icon: "✓", text: "Liver Function Test" },
        { icon: "✓", text: "Kidney Function Test" },
        { icon: "✓", text: "Lipid Profile" },
      ],
    },
    {
      name: "SWASTHFIT 2-NEW",
      parameters: "57 parameter(s) covered",
      description: "Overnight fasting preferred. Duly filled ASCVD form (Form...",
      actualPrice: 5080,
      discountPrice: 2360,
      discountPercent: 54,
      frequency: "Daily",
      icon: "📊",
      features: [
        { icon: "✓", text: "All SWASTHFIT 1 Tests" },
        { icon: "✓", text: "Thyroid Profile" },
        { icon: "✓", text: "Vitamin D & B12" },
        { icon: "✓", text: "Diabetes Screening" },
      ],
    },
    {
      name: "SWASTHFIT 3-NEW",
      parameters: "36 parameter(s) covered",
      description: "Overnight fasting preferred. Duly filled ASCVD form (Form...",
      actualPrice: 6240,
      discountPrice: 3350,
      discountPercent: 46,
      frequency: "Daily",
      icon: "💊",
      features: [
        { icon: "✓", text: "Cardiac Markers" },
        { icon: "✓", text: "Complete Health Check" },
        { icon: "✓", text: "Hormone Profile" },
        { icon: "✓", text: "Cancer Markers" },
      ],
    },
    {
      name: "SWASTHFIT 4-NEW",
      parameters: "59 parameter(s) covered",
      description: "Overnight fasting preferred. Duly filled ASCVD form (Form...",
      actualPrice: 7400,
      discountPrice: 4040,
      discountPercent: 45,
      frequency: "Daily",
      icon: "🏥",
      features: [
        { icon: "✓", text: "Advanced Cardiac Tests" },
        { icon: "✓", text: "Complete Metabolic Panel" },
        { icon: "✓", text: "Inflammatory Markers" },
        { icon: "✓", text: "Comprehensive Screening" },
      ],
    },
    {
      name: "COMPLETE HEALTH CHECK",
      parameters: "106 parameter(s) covered",
      description: "Overnight fasting preferred. Duly filled ASCVD form (Form...",
      actualPrice: 10260,
      discountPrice: 5020,
      discountPercent: 51,
      frequency: "Daily",
      icon: "⭐",
      features: [
        { icon: "✓", text: "All Previous Tests Included" },
        { icon: "✓", text: "Advanced Cancer Screening" },
        { icon: "✓", text: "Complete Hormone Panel" },
        { icon: "✓", text: "Full Body Health Analysis" },
      ],
    },
  ];

  useEffect(() => {
    // Auto-scroll every 5 seconds
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const nextIndex = prevIndex + 1;
        // If we've reached the end, loop back to show first 3 cards
        if (nextIndex > packages.length - 3) {
          return 0;
        }
        return nextIndex;
      });
    }, 5000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [packages.length]);

  useEffect(() => {
    // Scroll to current index
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const cardElement = container.children[currentIndex] as HTMLElement;
      if (cardElement) {
        const cardWidth = cardElement.offsetWidth;
        const gap = 24; // gap-6 = 1.5rem = 24px
        const scrollPosition = currentIndex * (cardWidth + gap);
        
        container.scrollTo({
          left: scrollPosition,
          behavior: "smooth",
        });
      }
    }
  }, [currentIndex]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const nextIndex = prevIndex + 1;
        if (nextIndex > packages.length - 3) {
          return 0;
        }
        return nextIndex;
      });
    }, 5000);
  };

  return (
    <section id="health-packages" className="py-12 md:py-16 bg-gradient-to-b from-gray-50 via-white to-gray-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary-400 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10 max-w-7xl">
        {/* Section Heading */}
        <div className="text-center mb-10 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
            <span className="gradient-text">Health Packages</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Choose from our comprehensive health checkup packages designed for preventive care and early detection.
          </p>
        </div>

        {/* Cards Container with Horizontal Scroll */}
        <div className="relative">
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide pb-4 snap-x snap-mandatory scroll-smooth"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {packages.map((pkg, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-full sm:w-[calc(50%-0.75rem)] md:w-[calc(33.333%-1rem)] lg:w-[calc(33.333%-1.5rem)] snap-start"
                style={{ minWidth: "320px", maxWidth: "380px" }}
              >
                <div className="group premium-card bg-white rounded-3xl shadow-xl hover:shadow-2xl overflow-hidden border border-gray-200 hover:border-primary-300 transition-all duration-300 h-full flex flex-col">
                  {/* Discount badge */}
                  <div className="relative">
                    <div className="absolute top-3 right-3 z-20">
                      <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1.5 rounded-full shadow-lg transform rotate-12">
                        <span className="font-bold text-[10px] md:text-xs">{pkg.discountPercent}% OFF</span>
                      </div>
                    </div>
                    
                    {/* Icon Header - Consistent color for all cards */}
                    <div className="bg-gradient-to-br from-primary-500 to-primary-700 p-4 pb-5 relative overflow-hidden">
                      <div className="absolute inset-0 bg-black/10"></div>
                      <div className="relative z-10 flex items-center justify-center">
                        <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-2xl shadow-xl">
                          {pkg.icon}
                        </div>
                      </div>
                    </div>
                    
                    {/* Card content */}
                    <div className="p-4 flex flex-col">
                      <div className="mb-2 text-center">
                        <h3 className="text-base md:text-lg font-bold text-gray-800 mb-1">
                          {pkg.name}
                        </h3>
                        <p className="text-primary-600 font-semibold text-[10px] md:text-xs mb-1.5">
                          {pkg.parameters}
                        </p>
                        <p className="text-gray-600 text-[10px] md:text-xs mb-2 line-clamp-2 leading-tight">{pkg.description}</p>
                      </div>
                      
                      {/* Features - Single column */}
                      <div className="space-y-1.5 mb-3">
                        {pkg.features.map((feature, idx) => (
                          <div key={idx} className="flex items-start gap-1.5 text-gray-700">
                            <span className="text-green-500 font-bold text-xs mt-0.5 flex-shrink-0">{feature.icon}</span>
                            <span className="text-xs md:text-sm leading-tight font-medium">{feature.text}</span>
                          </div>
                        ))}
                      </div>

                      {/* Pricing section */}
                      <div className="bg-gradient-to-r from-primary-50 via-blue-50 to-primary-50 rounded-xl p-3 mb-3 border-2 border-primary-100">
                        <div className="flex items-center justify-between flex-wrap gap-2">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-baseline gap-1.5 mb-1 flex-wrap">
                              <span className="text-gray-400 text-xs line-through font-medium">
                                ₹{pkg.actualPrice.toLocaleString()}
                              </span>
                              <span className="text-xl md:text-2xl font-extrabold bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">
                                ₹{pkg.discountPrice.toLocaleString()}
                              </span>
                            </div>
                            <p className="text-primary-600 text-[10px] font-bold bg-primary-100 px-1.5 py-0.5 rounded inline-block">{pkg.frequency}</p>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-2.5 py-1 rounded-lg font-bold text-[10px] md:text-xs shadow-lg whitespace-nowrap">
                              Save ₹{(pkg.actualPrice - pkg.discountPrice).toLocaleString()}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Book Now button */}
                      <a
                        href={`https://wa.me/917416060022?text=Hello%2C%20I%20would%20like%20to%20book%20${encodeURIComponent(pkg.name)}%20package.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full bg-gradient-to-r from-green-600 to-primary-600 text-white text-center py-2.5 rounded-xl font-bold text-sm hover:from-green-700 hover:to-primary-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
                      >
                        Book Now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation dots */}
          <div className="flex justify-center items-center gap-2 mt-6">
            {packages.map((_, index) => {
              // Show dots for positions where we can start showing 3 cards
              if (index > packages.length - 3) return null;
              return (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? "bg-primary-600 w-8 scale-110"
                      : "bg-gray-300 hover:bg-gray-400 w-2.5"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              );
            })}
          </div>
        </div>

        <div className="text-center mt-8">
          <a
            href="https://wa.me/917416060022?text=Hello%2C%20I%20would%20like%20to%20view%20all%20available%20tests."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-gradient-to-r from-green-600 to-primary-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-green-700 hover:to-primary-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            View All 500+ Tests
          </a>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
