import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Destinations } from './Destinations.jsx'; 
import { FaCompass, FaChevronRight, FaChevronLeft, FaArrowRight } from 'react-icons/fa';

export default function HomeCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fadeKey, setFadeKey] = useState(0); 

  const featured = Destinations.slice(0,11);

  useEffect(() => {
    if (featured.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === featured.length - 1 ? 0 : prev + 1));
    }, 8000);
    return () => clearInterval(timer);
  }, [featured.length]);

  useEffect(() => {
    setFadeKey((prev) => prev + 1);
  }, [currentIndex]);

  if (!featured.length) return null;
  const current = featured[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === featured.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? featured.length - 1 : prev - 1));
  };

  return (
    <div className="relative w-full h-[90vh] min-h-[650px] max-h-[850px] bg-[#FAF8F5] overflow-hidden p-4 md:p-8 font-sans">
      
      {/* Outer Editorial Framing */}
      <div className="w-full h-full rounded-[2.5rem] bg-[#F4EFEA] border-4 border-white shadow-[0_20px_50px_rgba(139,92,26,0.08)] overflow-hidden relative grid grid-cols-1 lg:grid-cols-12">
        
        {/* LEFT CANVAS BLOCK: Warm Cream/Sand Editorial Storyboard (5 Columns) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-[#FCFAF7] to-[#F3EFE9] p-8 md:p-14 flex flex-col justify-between relative z-20 border-r border-[#E6DDD3]">
          
          {/* Subtle architectural background detailing lines */}
          <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-[#E6DDD3] to-transparent" />
          
          {/* Section 1: Header Metadata Tickers */}
          <div 
            key={`meta-${fadeKey}`}
            className="flex items-center justify-between border-b border-[#E6DDD3] pb-6 animate-[fadeIn_0.5s_ease-out]"
          >
            <span className="bg-[#EAE1D4] text-[#785936] font-mono font-bold text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-md border border-[#DCD0C0]">
              📍 {current.type || "Expedition"} Diary
            </span>
            <div className="flex items-center gap-1.5 text-[#8C765C] text-xs font-semibold tracking-wide">
              <FaCompass className="text-[#C27D38] animate-[spin_10s_linear_infinite]" />
              <span>{current.season || "Best Season"}</span>
            </div>
          </div>

          {/* Section 2: Big Editorial Typography Box */}
          <div 
            key={`text-${fadeKey}`}
            className="space-y-6 my-auto py-8 transform transition-all duration-700 animate-[fadeInUp_0.6s_ease-out]"
          >
            <h2 className="text-3xl md:text-5xl font-serif font-black tracking-tight text-[#2B231A] leading-[1.15]">
              {current.title}
            </h2>
            <p className="text-[#615343] text-sm md:text-base leading-relaxed line-clamp-4 font-light">
              {current.description}
            </p>
            
            {/* Sun-Drenched Terracotta Action Trigger (Highly attractive alternative to flat green/black) */}
            <div className="pt-4">
              <Link
                to={`/hotel/${current.id}`}
                className="group/btn relative bg-gradient-to-r from-[#D37943] to-[#BC5E29] hover:from-[#BC5E29] hover:to-[#A34B1B] text-white font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-xl transition-all duration-300 shadow-[0_10px_25px_rgba(211,121,67,0.35)] hover:shadow-[0_15px_30px_rgba(211,121,67,0.5)] transform hover:-translate-y-0.5 flex items-center gap-3 w-fit cursor-pointer"
              >
                <span>Explore Full Itinerary</span>
                <FaArrowRight className="transform group-hover/btn:translate-x-1 transition-transform duration-300 text-sm" />
              </Link>
            </div>
          </div>

          {/* Section 3: Luxury Navigation Index Progress Bar */}
          <div className="flex items-center justify-between pt-6 border-t border-[#E6DDD3]">
            <div className="font-serif italic text-[#8C765C] text-sm whitespace-nowrap">
              <span className="text-[#2B231A] font-bold font-sans not-italic text-lg">0{currentIndex + 1}</span>of {featured.length} 
            </div>

            {/* Manual Clickable Mini-Chevron Shifters */}
            <div className="flex items-center gap-2">
              <button 
                onClick={handlePrev}
                className="p-3 rounded-lg bg-white border border-[#E6DDD3] text-[#615343] hover:bg-[#D37943] hover:text-white transition-all duration-300 shadow-sm cursor-pointer"
                aria-label="Previous Story"
              >
                <FaChevronLeft className="text-[10px]" />
              </button>
              <button 
                onClick={handleNext}
                className="p-3 rounded-lg bg-white border border-[#E6DDD3] text-[#615343] hover:bg-[#D37943] hover:text-white transition-all duration-300 shadow-sm cursor-pointer"
                aria-label="Next Story"
              >
                <FaChevronRight className="text-[10px]" />
              </button>
            </div>
          </div>

        </div>

        {/* RIGHT VISUAL PANEL: Razor-Sharp Scenic Photo Engine (7 Columns) */}
        <div className="lg:col-span-7 relative h-full w-full bg-[#EAE1D4] overflow-hidden">
          {featured.map((slide, idx) => {
            const isActive = idx === currentIndex;
            return (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-all duration-1000 ease-in-out transform ${
                  isActive ? 'opacity-100 scale-100 rotate-0 z-10' : 'opacity-0 scale-102 pointer-events-none z-0'
                }`}
              >
                {/* 100% Razor Sharp Canvas with minimal soft lighting filter overlay */}
                <img
                  src={slide.image}
                  alt={slide.title}
                  className={`w-full h-full object-cover transition-transform duration-[8500ms] ease-out ${
                    isActive ? 'scale-105' : 'scale-100'
                  }`}
                />
                
                {/* Lightweight high-contrast sunlit mask (replaces muddy solid blacks) */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#2B231A]/20 via-transparent to-transparent pointer-events-none" />
              </div>
            );
          })}

          {/* Floating Linear Index Timeline Links on top of the image container */}
          <div className="absolute bottom-6 right-6 z-30 hidden sm:flex items-center gap-2.5 bg-white/80 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/40 shadow-md">
            {featured.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-1.5 transition-all duration-300 rounded-full cursor-pointer ${
                  idx === currentIndex ? 'w-8 bg-[#D37943]' : 'w-2 bg-[#615343]/30 hover:bg-[#615343]/60'
                }`}
                aria-label={`Go to story ${idx + 1}`}
              />
            ))}
          </div>

        </div>

      </div>
    </div>
  );
}