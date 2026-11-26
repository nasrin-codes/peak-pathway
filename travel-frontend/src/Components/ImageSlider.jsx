import React, { useState, useEffect } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import './ImageSlider.css';

export default function ImageSlider({ images, title }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Safely manage image array access fallback strings
  const imageList = Array.isArray(images) ? images : [images];

  useEffect(() => {
    if (imageList.length <= 1) return;

    const autoCycleTimer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex === imageList.length - 1 ? 0 : prevIndex + 1));
    }, 5000);

    return () => clearInterval(autoCycleTimer);
  }, [imageList.length]);

  const prevSlide = (e) => {
    e.preventDefault();
    e.stopPropagation(); // Avoid triggering any unwanted outer click event closures
    setCurrentIndex((prev) => (prev === 0 ? imageList.length - 1 : prev - 1));
  };

  const nextSlide = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === imageList.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="slider-container h-[340px] md:h-[420px] bg-gray-900 group relative w-full overflow-hidden">
      
      {/* Dynamic Slide Counter Badge Overlay */}
      <span className="absolute top-4 left-4 z-20 px-2.5 py-1 bg-black/40 backdrop-blur-md text-[10px] text-gray-200 font-mono tracking-widest rounded-md uppercase">
        {currentIndex + 1} / {imageList.length}
      </span>

      {/* Primary Banner Rendering Window */}
      <img 
        src={imageList[currentIndex]} 
        alt={`${title} view ${currentIndex + 1}`} 
        className="w-full h-full object-cover transition-all duration-700 ease-in-out"
      />

      {/* Manual Left Controls */}
      {imageList.length > 1 && (
        <>
          <button 
            onClick={prevSlide}
            className="slider-btn absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/30 backdrop-blur-xs text-white w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-md hover:scale-105 border border-white/20 cursor-pointer"
          >
            <FaChevronLeft className="text-xs" />
          </button>

          {/* Manual Right Controls */}
          <button 
            onClick={nextSlide}
            className="slider-btn absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/30 backdrop-blur-xs text-white w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-md hover:scale-105 border border-white/20 cursor-pointer"
          >
            <FaChevronRight className="text-xs" />
          </button>

          {/* Navigational Indicator Pagination Tray */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20 bg-gray-900/40 px-3 py-1.5 rounded-full backdrop-blur-md border border-white/10 shadow-xs">
            {imageList.map((_, idx) => (
              <span 
                key={idx} 
                className={`indicator-dot rounded-full transition-all duration-300 ${
                  idx === currentIndex 
                    ? 'active w-5 bg-amber-500 h-1.5' 
                    : 'bg-white/40 w-1.5 h-1.5 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}