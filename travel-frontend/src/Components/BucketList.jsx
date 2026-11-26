import React, { useState, useMemo } from 'react';
import { FaCheck, FaCompass, FaMapPin, FaPlus, FaTrash, FaFire } from 'react-icons/fa';
import lights from '../assets/lights.jpg';
import ballon from '../assets/ballon.jpg';
import italy from '../assets/italy.jpg';
import macchu from '../assets/macchu.jpg';
import penguin from '../assets/penguin.jpg';
import ice from '../assets/ice.jpg';
import bar from '../assets/bar.jpg';

const FALLBACKS = [
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600',
  'https://images.unsplash.com/photo-1476514525535-07fb6b4ae8f1?w=600',
];

const CATEGORY_STYLE = {
  Adventure: { color: 'bg-emerald-50 text-emerald-700 border-emerald-100', dot: 'bg-emerald-500' },
  Wander: { color: 'bg-amber-50 text-amber-700 border-amber-100', dot: 'bg-amber-500' },
  Culture: { color: 'bg-violet-50 text-violet-700 border-violet-100', dot: 'bg-violet-500' },
};

export default function BucketList() {
  const [items, setItems] = useState([
    { id: 1, title: 'Sleep under the Northern Lights', place: 'Tromsø, Norway', category: 'Adventure', done: true, image: lights, year: '2024' },
    { id: 2, title: 'Hot air balloon ride at sunrise', place: 'Cappadocia, Turkey', category: 'Wander', done: false, image: ballon, year: 'Dream' },
    { id: 3, title: 'Learn to cook authentic pasta', place: 'Bologna, Italy', category: 'Culture', done: true, image: italy, year: '2023' },
    { id: 4, title: 'Hike the Inca Trail to Machu Picchu', place: 'Cusco, Peru', category: 'Adventure', done: false, image: macchu, year: '2025' },
    { id: 5, title: 'See the King Penguins', place: 'Falkland Islands', category: 'Wander', done: false, image: penguin, year: 'Dream' },
    { id: 6, title: 'Sleep in an Ice Hotel', place: 'Jukkasjärvi, Sweden', category: 'Adventure', done: false, image: ice, year: 'Dream' },
    { id: 7, title: 'Drink in Tokyo Golden Gai', place: 'Tokyo, Japan', category: 'Culture', done: false, image: bar, year: '2025' },
  ]);

  const [filter, setFilter] = useState('All');
  const [newItem, setNewItem] = useState({ title: '', place: '', category: 'Adventure' });

  const filtered = useMemo(() => {
    return filter === 'All' ? items : items.filter((i) => i.category === filter);
  }, [items, filter]);

  const completed = items.filter((i) => i.done).length;
  const progress = items.length ? Math.round((completed / items.length) * 100) : 0;

  const R = 36;
  const CIRC = 2 * Math.PI * R;
  const offset = CIRC - (progress / 100) * CIRC;

  const toggleDone = (id) => {
    setItems(items.map((i) => (i.id === id ? { ...i, done: !i.done } : i)));
  };

  const deleteItem = (id) => {
    setItems(items.filter((i) => i.id !== id));
  };

  const addItem = (e) => {
    e.preventDefault();
    if (!newItem.title.trim() || !newItem.place.trim()) return;
    const randomImg = FALLBACKS[Math.floor(Math.random() * FALLBACKS.length)];
    setItems([
      { id: Date.now(), ...newItem, done: false, year: 'Dream', image: randomImg },
      ...items,
    ]);
    setNewItem({ title: '', place: '', category: 'Adventure' });
  };

  return (
    <div className="min-h-screen bg-[#fcf8f3] text-stone-800 font-sans">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 pt-10">
        <div className="flex flex-wrap justify-between items-end gap-8 border-b border-stone-200 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] uppercase text-stone-500 mb-3">
              <span className="w-6 h-px bg-stone-400 inline-block"></span>
              <span>Field Notes • {new Date().getFullYear()}</span>
            </div>
            <h1 className="font-serif text-[44px] lg:text-[64px] leading-[0.9] tracking-tight text-stone-900">
              The <span className="italic font-light">Wishlist</span>
              <br />
              <span className="text-[20px] font-sans font-normal tracking-normal text-stone-500 ml-1">
                a map of things worth chasing
              </span>
            </h1>
          </div>

          <div className="flex gap-4 items-center">
            <div className="relative w-[88px] h-[88px] shrink-0">
              <svg className="w-[88px] h-[88px] -rotate-90" viewBox="0 0 88 88">
                <circle cx="44" cy="44" r={R} fill="none" stroke="#e7e5e4" strokeWidth="8" />
                <circle
                  cx="44"
                  cy="44"
                  r={R}
                  fill="none"
                  stroke="#1c1917"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={String(CIRC)}
                  strokeDashoffset={String(offset)}
                />
              </svg>
              <span className="absolute inset-0 grid place-items-center font-serif text-xl font-bold">
                {progress}%
              </span>
            </div>
            <div>
              <p className="font-bold text-stone-900 leading-tight">
                {completed} of {items.length} checked
              </p>
              <p className="text-xs text-stone-500 mt-1 max-w-[18ch]">
                You are building a life, not a to-do list.
              </p>
              <div className="flex gap-1.5 mt-3">
                {['All', 'Adventure', 'Wander', 'Culture'].map((c) => (
                  <button
                    key={c}
                    onClick={() => setFilter(c)}
                    className={
                      filter === c
                        ? 'text-[11px] px-3 py-1 rounded-full border font-medium bg-stone-900 text-white border-stone-900'
                        : 'text-[11px] px-3 py-1 rounded-full border font-medium bg-white border-stone-200 hover:bg-stone-50'
                    }
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 pb-20 items-start">
        <div className="lg:col-span-8">
          <div className="columns-1 md:columns-2 gap-6 space-y-6">
            {filtered.map((item) => {
              const style = CATEGORY_STYLE[item.category] || CATEGORY_STYLE.Adventure;
              return (
                <div
                  key={item.id}
                  className={
                    item.done
                      ? 'break-inside-avoid group relative bg-white rounded-[22px] border p-3 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 opacity-85'
                      : 'break-inside-avoid group relative bg-white rounded-[22px] border p-3 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300'
                  }
                >
                  <div className="relative overflow-hidden rounded-[16px] h-[260px] bg-stone-100">
                    <img
                      src={typeof item.image === 'string' ? item.image : FALLBACKS[0]}
                      alt={item.title}
                      className={
                        item.done
                          ? 'w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale-[30%]'
                          : 'w-full h-full object-cover transition-transform duration-700 group-hover:scale-105'
                      }
                    />
                    <div className="absolute top-3 left-3 right-3 flex justify-between items-start">
                      <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full border backdrop-blur bg-white/90 shadow-sm ${style.color}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`}></span>
                        {item.category}
                      </span>
                      <button
                        onClick={() => deleteItem(item.id)}
                        className="w-7 h-7 rounded-full bg-white/90 backdrop-blur grid place-items-center text-stone-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition"
                      >
                        <FaTrash className="text-[11px]" />
                      </button>
                    </div>
                    <div className="absolute -bottom-1 right-6 bg-[#fef08a] rotate-[-2deg] text-[11px] font-bold px-3 py-1 shadow-sm border border-amber-200">
                      {item.year}
                    </div>
                    {item.done ? (
                      <div className="absolute inset-0 grid place-items-center">
                        <div className="bg-white/95 backdrop-blur border border-stone-900 text-stone-900 px-4 py-2 rounded-full font-serif italic text-lg -rotate-12 shadow-lg border-dashed">
                          done
                        </div>
                      </div>
                    ) : null}
                  </div>
                  <div className="px-3 pt-4 pb-2">
                    <div className="flex gap-3 items-start">
                      <button
                        onClick={() => toggleDone(item.id)}
                        className={
                          item.done
                            ? 'mt-0.5 w-6 h-6 rounded-full border-2 grid place-items-center flex-shrink-0 bg-stone-900 border-stone-900 text-white'
                            : 'mt-0.5 w-6 h-6 rounded-full border-2 grid place-items-center flex-shrink-0 border-stone-300 hover:border-stone-900 bg-white'
                        }
                      >
                        {item.done ? <FaCheck className="text-[10px]" /> : null}
                      </button>
                      <div className="flex-1">
                        <h3
                          className={
                            item.done
                              ? 'font-serif text-[19px] leading-[1.15] tracking-tight line-through text-stone-400'
                              : 'font-serif text-[19px] leading-[1.15] tracking-tight text-stone-900'
                          }
                        >
                          {item.title}
                        </h3>
                        <p className="flex items-center gap-1 text-[13px] text-stone-500 mt-1.5">
                          <FaMapPin className="text-[11px]" />
                          {item.place}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-4 sticky top-8 space-y-6">
          <div className="bg-stone-900 text-stone-100 rounded-[26px] p-7 shadow-xl relative overflow-hidden">
            <div className="relative">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-amber-400 text-stone-900 grid place-items-center">
                    <FaFire />
                  </div>
                  <h2 className="font-serif text-xl">Manifest</h2>
                </div>
                <span className="text-[10px] tracking-widest uppercase text-stone-400 border border-stone-700 px-2.5 py-1 rounded-full">
                  {items.length} pins
                </span>
              </div>
              <p className="text-sm text-stone-400 mt-4 leading-relaxed">
                Add a dream with intention. It shows up like a polaroid from the future.
              </p>
              <form onSubmit={addItem} className="mt-6 space-y-4">
                <div>
                  <label className="text-[10px] font-bold tracking-[0.18em] uppercase text-stone-400">The Experience</label>
                  <input
                    value={newItem.title}
                    onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                    placeholder="Dive the Great Barrier Reef"
                    className="mt-2 w-full px-4 py-3.5 rounded-xl bg-stone-800 border border-stone-700 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/30"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-bold tracking-[0.18em] uppercase text-stone-400">Location</label>
                    <input
                      value={newItem.place}
                      onChange={(e) => setNewItem({ ...newItem, place: e.target.value })}
                      placeholder="Queensland, AU"
                      className="mt-2 w-full px-4 py-3 rounded-xl bg-stone-800 border border-stone-700 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/30"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold tracking-[0.18em] uppercase text-stone-400">Vibe</label>
                    <select
                      value={newItem.category}
                      onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                      className="mt-2 w-full px-4 py-3 rounded-xl bg-stone-800 border border-stone-700 text-sm"
                    >
                      <option>Adventure</option>
                      <option>Wander</option>
                      <option>Culture</option>
                    </select>
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full mt-2 bg-[#f5f3ef] text-stone-900 font-bold text-xs tracking-widest uppercase py-3.5 rounded-xl hover:bg-white transition flex items-center justify-center gap-2"
                >
                  <FaPlus />
                  Pin to Dream Board
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}