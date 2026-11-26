import React from 'react';

export default function SearchBar({ destination, setDestination, type, setType }) {
  return (
    <div className="w-full max-w-2xl mx-auto mb-6">
      <div className="bg-white p-4 md:p-3 rounded-2xl md:rounded-full shadow-xl border border-slate-100 flex flex-col md:flex-row items-center gap-4 md:gap-2">
        
        {/* Destination Location Input Element */}
        <div className="flex items-center gap-3 pl-4 w-full md:w-3/5 border-b md:border-b-0 md:border-r border-slate-100 pb-3 md:pb-0">
          <svg className="w-5 h-5 text-emerald-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <div className="w-full text-left">
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Where to?</label>
            <input
              type="text"
              placeholder="Explore destinations..."
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full bg-transparent text-slate-700 placeholder-slate-400 text-sm font-medium focus:outline-none mt-0.5"
            />
          </div>
        </div>

        {/* Escape Type Selection Field Menu Element */}
        <div className="flex items-center gap-3 pl-4 md:pl-2 w-full md:w-2/5">
          <svg className="w-5 h-5 text-emerald-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
          <div className="w-full text-left relative">
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Escape Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full bg-transparent text-slate-700 text-sm font-medium focus:outline-none mt-0.5 appearance-none cursor-pointer pr-4 uppercase"
            >
              <option value="All Types">All Escapes</option>
              <option value="international">International</option>
              <option value="domestic">Domestic</option>
            </select>
          </div>
        </div>

      </div>
    </div>
  );
}