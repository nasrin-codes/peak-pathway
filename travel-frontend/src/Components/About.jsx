import React, { useState } from 'react';
import { FaGlobeAmericas, FaCameraRetro, FaCompass, FaQuoteLeft } from 'react-icons/fa';

// Import local assets from your src directory
import portraitImg from '../assets/portrait.jpg';
import vanImg from '../assets/van.jpg';
import hikerImg from '../assets/hiker.jpg';
import landscapeImg from '../assets/landscape.jpg';

export default function About() {
  const [activeStoryTab, setActiveStoryTab] = useState(0);

  // Grouped local image references in a clean configuration constant
  const images = {
    portrait: portraitImg,
    landscape: vanImg,
    hiker: hikerImg,
    manifestoBg: landscapeImg,
  };

  const stories = [
    {
      title: "Chasing Horizons",
      subtitle: "The Genesis",
      text: "It started with a one-way ticket to Bangkok and a camera that didn't work half the time. What was meant to be a three-month escape turned into a multi-year deep dive into the rhythms of global life. I quickly learned that the real destination is rarely found on a map.",
      metric: "40+ Countries Covered"
    },
    {
      title: "Slow Travel Ethos",
      subtitle: "The Philosophy",
      text: "We don't count countries; we value deep immersion. Staying in a village for a month beats rushing through five cities in a week. This blog is a manifesto for the traveler who wants to step off the high-speed trains and talk to the person across from them.",
      metric: "100% Raw Itineraries"
    }
  ];

  return (
    <div className="bg-[#FAF9F5] min-h-screen text-stone-900 font-sans overflow-hidden">
      
      {/* Editorial Magazine Hero Section */}
      <div className="max-w-7xl mx-auto px-6 pt-12 pb-24 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Block: Big Typography Header */}
          <div className="lg:col-span-5 space-y-6 relative z-10">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-700 bg-amber-100/60 px-3 py-1 rounded-full w-fit block">
              The Faces Behind The Footprints
            </span>
            <h1 className="text-5xl sm:text-7xl font-serif font-black tracking-tight text-stone-950 leading-[1.05]">
              Stories from the <span className="underline decoration-amber-500/60 decoration-wavy">unpaved</span> road.
            </h1>
            <p className="text-stone-600 text-lg leading-relaxed font-light">
              We are a small collective of chronic backpackers, documentary photographers, and Nature obsessives. This platform is our living diary of the world's anomalies.
            </p>
            
            {/* Minimal Stat Strip */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-stone-200">
              <div>
                <div className="text-3xl font-serif font-bold text-stone-950">500K</div>
                <div className="text-[10px] uppercase font-bold tracking-wider text-stone-400">Travellers Yearly</div>
              </div>
              <div>
                <div className="text-3xl font-serif font-bold text-stone-950">15+</div>
                <div className="text-[10px] uppercase font-bold tracking-wider text-stone-400">Expeditions</div>
              </div>
              <div>
                <div className="text-3xl font-serif font-bold text-stone-950">100%</div>
                <div className="text-[10px] uppercase font-bold tracking-wider text-stone-400">Independent</div>
              </div>
            </div>
          </div>

          {/* Right Text Block: Asymmetric Multi-Layer Collage Grid */}
          <div className="lg:col-span-7 relative h-[550px] w-full sm:w-[85%] lg:w-full mx-auto mt-12 lg:mt-0">
            {/* Background architectural geometric shape placeholder */}
            <div className="absolute top-12 left-12 right-12 bottom-12 bg-amber-100/40 rounded-[2rem] -rotate-3 z-0" />
            
            {/* Image 1: Main Portrait */}
            <div className="absolute top-0 left-0 w-[55%] aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl z-20 border-4 border-white transform hover:-rotate-1 transition-transform duration-300">
              <img 
                src={images.portrait} 
                alt="Travelers mapping route" 
                className="w-full h-full object-cover"
              />
            </div>

            {/* Image 2: Landscape Inset */}
            <div className="absolute top-8 right-0 w-[50%] aspect-[4/3] rounded-2xl overflow-hidden shadow-xl z-10 border-4 border-white transform hover:rotate-2 transition-transform duration-300">
              <img 
                src={images.landscape} 
                alt="Roadtrip camper van" 
                className="w-full h-full object-cover"
              />
            </div>

            {/* Image 3: Detail Macro Snapshot */}
            <div className="absolute bottom-4 right-8 w-[42%] aspect-square rounded-2xl overflow-hidden shadow-2xl z-30 border-4 border-white transform hover:scale-102 transition-transform duration-300">
              <img 
                src={images.hiker} 
                alt="Hiker standing in dense jungle mist" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </div>

      {/* Interactive Storyteller Segment */}
      <div className="bg-stone-950 text-stone-100 py-24 relative px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Huge Visual Canvas Block */}
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden group shadow-inner">
            <img 
              src={images.manifestoBg} 
              alt="Backpacker resting looking across mountain landscape" 
              className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/30 to-transparent" />
            
            {/* Absolute Text Banner on Image */}
            <div className="absolute bottom-8 left-8 right-8">
              <FaQuoteLeft className="text-amber-400 text-3xl mb-4 opacity-60" />
              <p className="text-xl font-serif italic text-stone-200 leading-relaxed">
                "To move, to breathe, to fly, to float, to gain all while you give, to roam the roads of lands remote: To travel is to live."
              </p>
            </div>
          </div>

          {/* Right Column: Custom Navigational Tab Script */}
          <div className="space-y-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">Deep Dive Details</span>
              <h2 className="text-4xl font-serif font-bold text-white mt-1">Our Manifestos</h2>
            </div>

            {/* Custom Tab Selection Controls */}
            <div className="flex border-b border-stone-800 pb-2 gap-6">
              {stories.map((story, index) => (
                <button
                  key={index}
                  onClick={() => setActiveStoryTab(index)}
                  className={`text-sm font-semibold tracking-wider uppercase pb-2 transition-all relative ${
                    activeStoryTab === index ? 'text-amber-400' : 'text-stone-300'
                  }`}
                >
                  {story.subtitle}
                  {activeStoryTab === index && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-400" />
                  )}
                </button>
              ))}
            </div>

            {/* Dynamically Fading Content Block Container */}
            <div className="space-y-4 min-h-[180px]">
              <h3 className="text-2xl font-serif font-bold text-white tracking-wide">
                {stories[activeStoryTab].title}
              </h3>
              <p className="text-stone-400 text-base leading-relaxed font-light">
                {stories[activeStoryTab].text}
              </p>
              <div className="inline-block px-4 py-1.5 bg-stone-900 border border-stone-800 rounded-lg text-xs font-bold tracking-wider uppercase text-amber-300 mt-2">
                {stories[activeStoryTab].metric}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}