import React, { useState } from 'react';
import { Destinations } from '../Components/Destinations.jsx';
import SearchBar from './SearchBar.jsx';
// Import your season filter component here once you have it ready!

export default function DestinationsList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSeason, setSelectedSeason] = useState('All'); // Matches your season selector

  // Dynamic filter query engine matching titles, countries, and chosen seasons
  const filteredDestinations = Destinations.filter((dest) => {
    const matchesSearch = 
      dest.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.country.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchesSeason = 
      selectedSeason === 'All' || 
      dest.season.toLowerCase() === selectedSeason.toLowerCase();

    return matchesSearch && matchesSeason;
  });

  return (
    <div>
      {/* 1. Filter Control Section Layout */}
      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      
      {/* 2. Responsive Render Loop Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {filteredDestinations.map((dest) => (
          <div key={dest.id}>{/* Your destination card layout component */}</div>
        ))}
      </div>
      
      {/* Empty Fallback State Notification Frame */}
      {filteredDestinations.length === 0 && (
        <div className="text-center py-12">
          <p className="font-serif text-lg text-gray-500">No travel destinations match your filters.</p>
        </div>
      )}
    </div>
  );
}