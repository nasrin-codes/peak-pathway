import React from 'react';
import { FaLeaf, FaTree, FaGlobe } from 'react-icons/fa';
import './SeasonFilter.css';

export default function SeasonFilter({ activeSeason, setActiveSeason }) {
  const seasons = [
    { name: 'All', icon: <FaGlobe /> },
    { name: 'Spring', icon: <FaLeaf /> },
    { name: 'Autumn', icon: <FaTree /> }
  ];

  // Map seasonal active colors dynamically to fit an elegant classic editorial style
  const getActiveStyle = (season) => {
    switch(season) {
      case 'Spring': 
        return 'bg-emerald-600 border-emerald-600 text-white shadow-sm font-semibold';
      case 'Autumn': 
        return 'bg-amber-700 border-amber-700 text-white shadow-sm font-semibold';
      default: 
        return 'bg-gray-800 border-gray-800 text-white shadow-sm font-semibold';
    }
  };

  return (
    <div className="flex justify-center items-center gap-2 mb-10 bg-gray-100 p-1.5 rounded-full w-fit mx-auto border border-gray-200/50 shadow-inner">
      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-4 pr-2 hidden sm:inline-block">
        Filter By:
      </span>
      {seasons.map((season) => {
        const isSelected = activeSeason === season.name;
        return (
          <button
            key={season.name}
            onClick={() => setActiveSeason(season.name)}
            className={`season-pill px-5 py-2 rounded-full text-xs transition-all duration-300 flex items-center gap-1.5 cursor-pointer border ${
              isSelected
                ? getActiveStyle(season.name)
                : 'bg-white text-gray-600 border-gray-200 hover:text-amber-600 hover:border-amber-200 font-medium'
            }`}
          >
            <span className={isSelected ? 'text-white' : 'text-gray-400 group-hover:text-amber-600 text-[10px]'}>
              {season.icon}
            </span>
            {season.name}
          </button>
        );
      })}
    </div>
  );
}