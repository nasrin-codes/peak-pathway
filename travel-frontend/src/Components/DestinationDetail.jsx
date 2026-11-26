// DestinationDetail.jsx - CLASSY WIDE IMAGE + SIDE DESCRIPTION PANEL
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function DestinationDetail({ dest, onClose }) {
  const getImg = (img) => typeof img === 'string' ? img : img?.default || '';
  const imgList = dest.imageList || [dest.image, dest.image];
  const img1 = getImg(imgList[0] || dest.image);
  const img2 = getImg(imgList[1] || imgList[0] || dest.image);
  const stay = dest.stay || dest.hotel || {};
  const hotelImg = getImg(stay.image || '');
  const hotelImg1 = getImg(stay.image1 || stay.image || '');
  const features = Array.isArray(stay.features) ? stay.features : Array.isArray(stay.amenities) ? stay.amenities : typeof stay.amenities === 'string' ? stay.amenities.split(',') : [];

  const [activeImg, setActiveImg] = useState(0);
  const allImages = [img1, img2, hotelImg, hotelImg1].filter(Boolean);
  const currentWideImg = allImages[activeImg] || img1;

  const tripItems = dest.tripHighlights || dest.highlights || [];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-stone-900/30 backdrop-blur-md" onClick={onClose} />

      {/* Classy Centered Card */}
      <div className="relative bg-white rounded-[24px] shadow-2xl w-full max-w-[1080px] max-h-[88vh] overflow-hidden flex flex-col md:flex-row animate-in fade-in zoom-in duration-300">
        <button onClick={onClose} className="absolute top-4 left-4 z-20 w-9 h-9 bg-white/90 backdrop-blur rounded-full grid place-items-center shadow-lg hover:bg-white border">✕</button>

        {/* LEFT - Wide Image */}
        <div className="relative md:w-[58%] h-[320px] md:h-auto md:min-h-[560px] bg-stone-100 overflow-hidden">
          <img src={currentWideImg} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

          {/* Image Switcher - Thumbnails */}
          <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
            <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-full text-xs font-bold shadow-sm">
              {activeImg < 2 ? `📍 Destination ${activeImg + 1}/2` : `🏨 Hotel ${activeImg - 1}/2`} • {dest.title.slice(0, 20)}
            </div>
            <div className="flex gap-2">
              {allImages.slice(0, 4).map((img, i) => (
                <button key={i} onClick={() => setActiveImg(i)} className={`w-[56px] h-[40px] rounded-xl overflow-hidden border-2 shadow-md transition ${activeImg === i ? 'border-white scale-105' : 'border-white/50 opacity-70 hover:opacity-100'}`}>
                  <img src={img} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT - Side Description */}
        <div className="md:w-[42%] bg-[#fcfbf9] overflow-auto">
          <div className="p-7 space-y-6">
            <div>
              <div className="flex gap-2 mb-3">
                <span className="bg-stone-900 text-white text-[10px] font-bold uppercase px-3 py-1.5 rounded-full tracking-widest">{dest.type}</span>
                <span className="bg-white border text-[10px] font-bold uppercase px-3 py-1.5 rounded-full">{dest.season}</span>
              </div>
              <h1 className="font-serif text-[26px] font-bold leading-tight">{dest.title}</h1>
              <p className="text-[13px] text-stone-500 mt-2">📍 {dest.country} • {dest.days || 5} Days • {dest.vibe || 'Adventure'}</p>
              <div className="flex items-center gap-2 mt-3">
                <span className="bg-white border px-3 py-1 rounded-full text-xs font-bold">★ {dest.rating > 4.5 ? '4.2' : dest.rating || '4.8'} • Verified</span>
                <span className="text-xs text-stone-400">{dest.excerpt?.slice(0, 30) || 'Local experience'}</span>
              </div>
            </div>

            <div className="bg-white border border-stone-100 rounded-2xl p-5 shadow-sm">
              <h3 className="text-[11px] font-bold uppercase tracking-widest text-stone-400">About This Place</h3>
              <p className="text-[14px] leading-7 text-stone-700 mt-3">{dest.description}</p>
              {activeImg >= 2 && stay.name && (
                <div className="mt-4 bg-amber-50 border border-amber-100 rounded-xl p-3">
                  <p className="text-[10px] font-bold uppercase text-amber-700">Stay: {stay.name}</p>
                  <p className="text-xs mt-1">{stay.type || stay.rooms || 'Boutique Hotel'} • {stay.location || dest.country}</p>
                </div>
              )}
            </div>

            {features.length > 0 && (
              <div>
                <h3 className="text-[11px] font-bold uppercase tracking-widest text-stone-400 mb-2.5">Hotel Features • 2 Images</h3>
                <div className="flex flex-wrap gap-1.5">
                  {features.slice(0, 6).map((f, i) => <span key={i} className="bg-white border px-3 py-1.5 rounded-full text-[11px]">{typeof f === 'string' ? f : f.title || f}</span>)}
                </div>
              </div>
            )}

            {tripItems.length > 0 && (
              <div>
                <h3 className="text-[11px] font-bold uppercase tracking-widest text-stone-400 mb-3">Trip Highlights</h3>
                <div className="space-y-2.5">
                  {tripItems.slice(0, 3).map((h, i) => (
                    <div key={i} className="bg-white border rounded-xl p-3 flex gap-3 shadow-sm">
                      <div className="w-6 h-6 bg-stone-900 text-white rounded-full grid place-items-center text-[10px] font-bold shrink-0">{h.stage || i + 1}</div>
                      <div><p className="font-bold text-xs">{h.title || h}</p><p className="text-[11px] text-stone-500 mt-0.5">{h.desc || ''}</p></div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-white border rounded-2xl p-5 shadow-sm">
              <h3 className="text-[11px] font-bold uppercase tracking-widest text-stone-400">Local Stories</h3>
              <p className="text-[13px] leading-7 text-stone-600 mt-3">{dest.localStory || `In ${dest.country}, this view has been cherished for generations. The colors at sunset paint ${dest.title} in gold, a moment that stays with travelers. Local artisans preserve traditions that you can experience during your stay at ${stay.name || 'this boutique hotel'}.`}</p>
            </div>

            <Link to={`/hotel/${dest.id}`} onClick={onClose} className="block w-full bg-stone-900 text-white text-center py-3.5 rounded-full font-bold text-sm hover:bg-black transition">View Full Itinerary →</Link>
          </div>
        </div>
      </div>
    </div>
  );
}