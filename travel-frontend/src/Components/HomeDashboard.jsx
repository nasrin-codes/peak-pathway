import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Destinations as StaticDestinations } from './Destinations.jsx';
import ImageSlider from './ImageSlider.jsx';
import HomeCarousel from './HomeCarousel.jsx';

export default function HomeDashboard() {
  // MERGE: Admin new destinations + Static - so new images show in dashboard
  const [destinations, setDestinations] = useState(() => {
    try {
      const saved = localStorage.getItem('peak_pathway_destinations');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.length) {
          const adminIds = new Set(parsed.map(d => d.id));
          return [...parsed, ...StaticDestinations.filter(s => !adminIds.has(s.id))];
        }
      }
    } catch { }
    return StaticDestinations;
  });

  useEffect(() => {
    const load = () => {
      try {
        const saved = localStorage.getItem('peak_pathway_destinations');
        if (!saved) return;
        const parsed = JSON.parse(saved);
        if (!parsed?.length) return;
        const adminIds = new Set(parsed.map(d => d.id));
        const merged = [...parsed, ...StaticDestinations.filter(s => !adminIds.has(s.id))];
        setDestinations(merged);
      } catch { }
    };
    // Listen for admin updates
    window.addEventListener('peak_destinations_updated', load);
    window.addEventListener('storage', load);
    const interval = setInterval(load, 1000);
    return () => {
      window.removeEventListener('peak_destinations_updated', load);
      window.removeEventListener('storage', load);
      clearInterval(interval);
    };
  }, []);

  const getImg = (img) => typeof img === 'string' ? img : img?.default || '';

  return (
    <div className="bg-gray-50 min-h-screen text-[#222222]">
      <main className="max-w-[1200px] mx-auto px-6 py-12">
        <h2 className="text-xl font-bold mb-8 text-gray-800 uppercase tracking-wider text-center md:text-left">
          Select Your Destination Itinerary • {destinations.length} Places (Including New)
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((dest) => {
            const img1 = getImg(dest.image);
            const img2 = getImg(dest.imageList?.[1] || dest.imageList?.[0] || dest.image);
            const hotelImg = getImg(dest.stay?.image || dest.hotel?.image || '');
            const isNew = destinations.indexOf(dest) < destinations.length - StaticDestinations.length || !StaticDestinations.find(s => s.id === dest.id);

            return (
              <div key={dest.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300 flex flex-col justify-between group">
                <div>
                  {/* 2-IMAGE BLEND - Destination */}
                  <div className="h-48 w-full overflow-hidden relative grid grid-cols-2 gap-[2px] bg-gray-100">
                    <div className="relative overflow-hidden">
                      <img src={img1} alt={dest.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <span className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm text-[9px] font-bold uppercase px-1.5 py-0.5 rounded">1/2</span>
                    </div>
                    <div className="relative overflow-hidden">
                      <img src={img2} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <span className="absolute top-2 left-2 bg-black/60 text-white text-[9px] font-bold uppercase px-1.5 py-0.5 rounded">2/2</span>
                      {isNew && <span className="absolute bottom-1 right-1 bg-[#ff4a57] text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full">NEW</span>}
                    </div>
                    {/* Season Badge */}
                    <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded text-gray-700">
                      {dest.season}
                    </span>
                    {/* Hotel 2-image indicator - bottom */}
                    {hotelImg && (
                      <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-black/60 backdrop-blur px-2 py-1 rounded-full">
                        <img src={hotelImg} className="w-5 h-5 rounded-full border border-white object-cover" />
                        <span className="text-[8px] text-white font-bold">+ Hotel 2 pics</span>
                      </div>
                    )}
                  </div>

                  <div className="p-5">
                    <span className="text-[10px] uppercase font-bold text-[#ff4a57] tracking-widest">{dest.country}</span>
                    <h3 className="font-extrabold text-base text-gray-900 mt-1 mb-2 leading-snug line-clamp-2">{dest.title}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{dest.excerpt}</p>
                    <div className="flex gap-1 mt-2.5">
                      <span className="text-[9px] bg-gray-50 border px-2 py-0.5 rounded-full">{dest.imageList?.length || 2} Photos</span>
                      <span className="text-[9px] bg-gray-50 border px-2 py-0.5 rounded-full">{dest.stay?.name?.slice(0, 12) || 'Stay'} • 2 imgs</span>
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <Link
                    to={`/hotel/${dest.id}`}
                    className="block w-full text-center bg-gray-900 hover:bg-[#ff4a57] text-white text-xs font-bold py-2.5 rounded-lg transition-colors duration-200"
                  >
                    View Hotel Itinerary
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}