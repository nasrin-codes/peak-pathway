import React, { useState, useEffect } from 'react';
import { Destinations as StaticDestinations } from './Destinations.jsx';
import SearchBar from './SearchBar.jsx';
import SeasonFilter from './SeasonFilter.jsx';
import DestinationDetail from './DestinationDetail.jsx';

const API = 'http://localhost:5000/api';

export default function HomeBlog() {
  const [allDestinations, setAllDestinations] = useState(() => {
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

  // MERGED LOADER - Backend + localStorage - Works on any PC
  useEffect(() => {
    const load = async () => {
      // 1. Try backend first - works on any PC
      try {
        const res = await fetch(`${API}/destinations`);
        if (res.ok) {
          const admin = await res.json();
          if (admin.length) {
            const adminIds = new Set(admin.map(d => d.id));
            const merged = [...admin, ...StaticDestinations.filter(s => !adminIds.has(s.id))];
            setAllDestinations(merged);
            localStorage.setItem('peak_pathway_destinations', JSON.stringify(admin));
            return;
          }
        }
      } catch {
        // Backend offline - fallback to localStorage
      }

      // 2. Fallback - localStorage (for offline or if backend empty)
      try {
        const saved = localStorage.getItem('peak_pathway_destinations');
        if (!saved) return;
        const parsed = JSON.parse(saved);
        if (!parsed?.length) return;
        const adminIds = new Set(parsed.map(d => d.id));
        const merged = [...parsed, ...StaticDestinations.filter(s => !adminIds.has(s.id))];
        setAllDestinations(merged);
      } catch { }
    };

    load(); // Initial load from backend

    window.addEventListener('peak_destinations_updated', load);
    window.addEventListener('storage', load);
    const interval = setInterval(load, 5000); // Poll backend every 5s for new destinations from other PC
    return () => {
      window.removeEventListener('peak_destinations_updated', load);
      window.removeEventListener('storage', load);
      clearInterval(interval);
    };
  }, []);

  const [destination, setDestination] = useState('');
  const [type, setType] = useState('All Types');
  const [activeSeason, setActiveSeason] = useState('All');
  const [visibleDestinations, setVisibleDestinations] = useState(allDestinations);
  const [selectedDest, setSelectedDest] = useState(null);

  useEffect(() => {
    const filtered = allDestinations.filter((dest) => {
      const matchesDest = destination.trim() === '' || dest.title.toLowerCase().includes(destination.toLowerCase()) || dest.country.toLowerCase().includes(destination.toLowerCase());
      const matchesType = type === 'All Types' || dest.type.toLowerCase() === type.toLowerCase();
      const matchesSeason = activeSeason === 'All' || dest.season.toLowerCase() === activeSeason.toLowerCase();
      return matchesDest && matchesType && matchesSeason;
    });
    setVisibleDestinations(filtered);
  }, [destination, type, activeSeason, allDestinations]);

  return (
    <div className="w-full">
      <div className="text-center mb-10">
        <SearchBar destination={destination} setDestination={setDestination} type={type} setType={setType} />
        <SeasonFilter activeSeason={activeSeason} setActiveSeason={setActiveSeason} />
      </div>

      {/* SINGLE IMAGE GRID - As it was before */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleDestinations.map((dest) => (
          <div
            key={dest.id}
            onClick={() => setSelectedDest(dest)}
            className="cursor-pointer border border-slate-200/60 bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 p-4 transform hover:-translate-y-0.5"
          >
            <img src={typeof dest.image === 'string' ? dest.image : dest.image?.default || ''} alt={dest.title} className="w-full h-48 object-cover rounded-xl mb-4" />
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] uppercase font-black text-emerald-600 tracking-wider bg-emerald-50 px-2 py-0.5 rounded">
                {dest.type}
              </span>
              <span className="text-xs text-slate-400 font-medium">🍁 {dest.season}</span>
            </div>
            <h3 className="font-extrabold text-slate-800 text-base line-clamp-1">{dest.title}</h3>
            <p className="text-slate-500 text-xs mt-1.5 line-clamp-2 leading-relaxed">{dest.excerpt}</p>
          </div>
        ))}
      </div>

      {visibleDestinations.length === 0 && (
        <div className="text-center py-16 bg-white border border-dashed border-slate-200 rounded-2xl max-w-md mx-auto">
          <p className="text-slate-400 font-semibold text-sm">No adventures match those parameters.</p>
          <button onClick={() => { setDestination(''); setType('All Types'); setActiveSeason('All'); }} className="mt-3 text-xs bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-full font-bold text-white shadow transition-colors cursor-pointer">Reset Filters</button>
        </div>
      )}

      {/* Clicking opens classy wide + side desc panel */}
      {selectedDest && (
        <DestinationDetail
          dest={selectedDest}
          onClose={() => setSelectedDest(null)}
        />
      )}
    </div>
  );
}