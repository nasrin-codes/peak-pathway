// HotelItinerary.jsx - FINAL CREATIVE - No messy login message in travelogue - Clean subtle lock
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Destinations as InitialDestinations } from './Destinations.jsx';
import { useAuth } from '../Context/AuthContext.jsx';

export default function HotelItinerary() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isLoggedIn, user } = useAuth();
  const currentId = id || InitialDestinations[0]?.id || "paris";

  const [allDestinations] = useState(() => {
    try {
      const saved = localStorage.getItem('peak_pathway_destinations');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.length) {
          const adminIds = new Set(parsed.map(d => d.id));
          return [...parsed, ...InitialDestinations.filter(s => !adminIds.has(s.id))];
        }
      }
    } catch { }
    return InitialDestinations;
  });

  const destination = allDestinations.find(item => item.id === currentId) || InitialDestinations[0];
  const [showBooking, setShowBooking] = useState(false);
  const [detailPanel, setDetailPanel] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [checkIn, setCheckIn] = useState(new Date());
  const [checkOut, setCheckOut] = useState(() => { const d = new Date(); d.setDate(d.getDate() + 3); return d; });
  const [guests, setGuests] = useState(2);
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [specialRequest, setSpecialRequest] = useState('');
  const [selectedDateField, setSelectedDateField] = useState('checkIn');

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [currentId]);

  if (!destination) return <div className="min-h-screen grid place-items-center">Not Found</div>;

  const stayData = destination.stay || destination.hotel || {};
  const rawFeatures = stayData.features || stayData.amenities || [];
  const features = Array.isArray(rawFeatures) ? rawFeatures.map(f => typeof f === 'string' ? f : `${f.icon||''} ${f.title||''}`.trim()) : typeof rawFeatures === 'string' ? rawFeatures.split(',').map(s => s.trim()) : [];
  const getPriceNum = () => {
    if (stayData.priceValue) return stayData.priceValue;
    if (stayData.price && typeof stayData.price === 'number') return stayData.price;
    if (destination.price) { const num = parseInt(String(destination.price).replace(/[^0-9]/g, '')); return isNaN(num) ? 150 : num; }
    return 150;
  };
  const basePriceNum = getPriceNum();
  const currency = String(stayData.price || destination.price || '').includes('₹') || basePriceNum > 1000 ? '₹' : '$';
  const diffDays = Math.max(1, Math.round((checkOut - checkIn) / (1000 * 60 * 60 * 24)));
  const total = basePriceNum * diffDays + Math.round(basePriceNum * diffDays * 0.12);
  const getImg = (img) => typeof img === 'string' ? img : img?.default || '';
  const imgList = destination.imageList || [destination.image, destination.image];
  const destMainImg = getImg(imgList[0] || destination.image) || 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200';
  const destSecondImg = getImg(imgList[1] || imgList[0] || destination.image) || destMainImg;
  const stayImg = getImg(stayData.image) || destMainImg;
  const stayImg1 = getImg(stayData.image1 || stayData.image) || destSecondImg;
  const tripItems = destination.tripHighlights?.length ? destination.tripHighlights : (destination.highlights || []).map((h, i) => ({ stage: `0${i + 1}`, title: typeof h === 'string' ? h : h.title || 'Highlight', desc: typeof h === 'string' ? h : h.desc || '' }));
  const displayRating = destination.rating > 4.5 ? 4.2 : (destination.rating || stayData.rating || 4.0);

  const handleBookClick = () => {
    if (!isLoggedIn) {
      navigate('/profile');
      return;
    }
    setShowBooking(true);
  };

  const handleConfirmBooking = () => {
    if (!isLoggedIn) { navigate('/profile'); return; }
    if (!guestName.trim()) return alert('Guest name required');
    const booking = { id: Date.now(), destinationId: destination.id, destinationTitle: destination.title, hotel: stayData.name || destination.title, location: destination.country, checkIn: checkIn.toDateString(), checkOut: checkOut.toDateString(), guests, guestName, phone, specialRequest, total, email: user?.email, userEmail: user?.email, createdAt: new Date().toISOString(), status: 'Confirmed' };
    const existing = JSON.parse(localStorage.getItem('peak_pathway_bookings') || '[]');
    localStorage.setItem('peak_pathway_bookings', JSON.stringify([booking, ...existing]));
    setShowBooking(false); setShowSuccess(true); setTimeout(() => { setShowSuccess(false); navigate('/profile'); }, 1500);
  };

  const DetailPanel = () => {
    if (!detailPanel) return null;
    const isDest = detailPanel.type === 'destination';
    const wideImg = isDest ? (detailPanel.imageIndex === 0 ? destMainImg : destSecondImg) : (detailPanel.imageIndex === 0 ? stayImg : stayImg1);
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
        <div className="absolute inset-0 bg-stone-900/30 backdrop-blur-md" onClick={() => setDetailPanel(null)} />
        <div className="relative bg-white rounded-[24px] shadow-2xl w-full max-w-[1080px] max-h-[88vh] overflow-hidden flex flex-col md:flex-row">
          <button onClick={() => setDetailPanel(null)} className="absolute top-4 left-4 z-20 w-9 h-9 bg-white/90 rounded-full grid place-items-center shadow-lg border">✕</button>
          <div className="relative md:w-[58%] h-[360px] md:h-auto md:min-h-[560px] bg-stone-100 overflow-hidden">
            <img src={wideImg} className="w-full h-full object-cover" />
            <div className="absolute bottom-5 left-5 bg-white/90 backdrop-blur px-4 py-2 rounded-full text-xs font-bold">{isDest ? destination.title : stayData.name}</div>
          </div>
          <div className="md:w-[42%] bg-[#fcfbf9] overflow-auto p-7 space-y-6">
            <h1 className="font-serif text-[26px] font-bold">{isDest ? destination.title : stayData.name}</h1>
            <p className="text-sm text-stone-600 leading-7">{destination.description}</p>
            {!isLoggedIn && isDest === false && <p className="text-xs text-stone-400">Login to book this stay</p>}
            <button onClick={() => { setDetailPanel(null); isDest ? setDetailPanel({ type: 'hotel', imageIndex: 0 }) : handleBookClick(); }} className="w-full bg-stone-900 text-white py-3.5 rounded-full font-bold text-sm">{isDest ? 'Explore Stay →' : isLoggedIn ? 'Book Stay →' : 'Login to Book →'}</button>
          </div>
        </div>
      </div>
    );
  };

  const Calendar = () => {
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const year = currentMonth.getFullYear(); const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1).getDay(); const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const days = []; for (let i = 0; i < firstDay; i++) days.push(null); for (let d = 1; d <= daysInMonth; d++) days.push(new Date(year, month, d));
    return (
      <div className="bg-white rounded-2xl p-4 border">
        <div className="flex justify-between items-center mb-4">
          <button onClick={() => setCurrentMonth(new Date(year, month - 1, 1))} className="w-8 h-8 rounded-full bg-stone-100 grid place-items-center">‹</button>
          <span className="font-bold text-sm">{currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}</span>
          <button onClick={() => setCurrentMonth(new Date(year, month + 1, 1))} className="w-8 h-8 rounded-full bg-stone-100 grid place-items-center">›</button>
        </div>
        <div className="grid grid-cols-7 gap-1 text-xs text-center text-stone-400 mb-2">{['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => <span key={d}>{d}</span>)}</div>
        <div className="grid grid-cols-7 gap-1">{days.map((date, i) => { if (!date) return <div key={i} />; const disabled = date < today; const ci = new Date(checkIn); ci.setHours(0,0,0,0); const co = new Date(checkOut); co.setHours(0,0,0,0); const d = new Date(date); d.setHours(0,0,0,0); const selected = (selectedDateField === 'checkIn' ? d.getTime() === ci.getTime() : d.getTime() === co.getTime()); const inRange = d > ci && d < co; return <button key={i} disabled={disabled} onClick={() => { if (selectedDateField === 'checkIn') { setCheckIn(date); if (date >= checkOut) { const nCo = new Date(date); nCo.setDate(date.getDate()+1); setCheckOut(nCo); } setSelectedDateField('checkOut'); } else { if (date <= checkIn) return; setCheckOut(date); } }} className={`h-9 w-9 rounded-full text-xs grid place-items-center ${disabled?'text-stone-300':''} ${selected?'bg-stone-900 text-white font-bold':''} ${!selected&&inRange?'bg-stone-100':''} ${!selected&&!inRange&&!disabled?'hover:bg-stone-100':''}`}>{date.getDate()}</button> })}</div>
      </div>
    )
  };

  return (
    <div className="bg-[#fcfbf9] text-[#1c1917] min-h-screen pb-12">
      <nav className="bg-white border-b sticky top-[72px] z-20"><div className="max-w-7xl mx-auto px-4"><div className="flex gap-2 overflow-x-auto py-3 scrollbar-hide">{allDestinations.map(dest => { const isActive = dest.id === currentId; return <Link key={dest.id} to={`/hotel/${dest.id}`} className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold border ${isActive ? 'bg-stone-900 border-stone-900 text-white' : 'bg-white border-stone-200 text-stone-600'}`}>{dest.country || dest.id}</Link> })}</div></div></nav>

      <header className="max-w-7xl mx-auto px-4 pt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div onClick={() => setDetailPanel({ type: 'destination', imageIndex: 0 })} className="md:col-span-2 h-[380px] overflow-hidden rounded-[20px] relative shadow-sm cursor-pointer group">
          <img className="w-full h-full object-cover group-hover:scale-[1.02] transition duration-700" src={destMainImg} alt={destination.title} />
          <span className="absolute top-4 left-4 bg-white/90 backdrop-blur text-[10px] font-bold uppercase px-3.5 py-1.5 rounded-full shadow-sm">1 / 2 • {destination.title}</span>
        </div>
        <div onClick={() => setDetailPanel({ type: 'destination', imageIndex: 1 })} className="hidden md:block h-[380px] overflow-hidden rounded-[20px] relative shadow-sm cursor-pointer group">
          <img className="w-full h-full object-cover group-hover:scale-[1.02] transition duration-700" src={destSecondImg} alt='Second' />
          <span className="absolute top-4 left-4 bg-black/60 text-white text-[10px] font-bold uppercase px-3 py-1.5 rounded-full">2 / 2</span>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white p-7 rounded-[20px] border border-stone-100 shadow-sm">
            <div className="flex justify-between items-center"><span className="text-[11px] font-bold tracking-widest text-stone-500 bg-stone-50 px-3 py-1 rounded-full uppercase">{stayData.type || 'Boutique Stay'}</span><span className="bg-stone-50 border px-3 py-1.5 rounded-full text-xs font-bold">★ {displayRating}</span></div>
            <div className="grid grid-cols-2 gap-4 mt-5">
              <div onClick={() => setDetailPanel({ type: 'hotel', imageIndex: 0 })} className="h-[260px] overflow-hidden rounded-2xl relative cursor-pointer group bg-stone-100"><img src={stayImg} className="w-full h-full object-cover group-hover:scale-[1.03] transition" /><span className="absolute top-3 left-3 bg-white/90 text-[10px] font-bold px-3 py-1 rounded-full">Stay 1/2</span></div>
              <div onClick={() => setDetailPanel({ type: 'hotel', imageIndex: 1 })} className="h-[260px] overflow-hidden rounded-2xl relative cursor-pointer group bg-stone-100"><img src={stayImg1} className="w-full h-full object-cover group-hover:scale-[1.03] transition" /><span className="absolute top-3 left-3 bg-white/90 text-[10px] font-bold px-3 py-1 rounded-full">Stay 2/2</span></div>
            </div>
            <h1 className="text-2xl font-extrabold mt-5 tracking-tight">{stayData.name || destination.title}</h1>
            <p className="text-sm text-stone-500 mt-2">📍 {destination.country} • {destination.type}</p>
          </div>
          <div className="bg-white p-7 rounded-[20px] border shadow-sm"><h2 className="text-xs font-bold uppercase text-stone-400 tracking-widest">Features</h2><div className="flex flex-wrap gap-2.5 mt-4">{features.map((f, i) => <span key={i} className="border text-xs px-4 py-2 rounded-full bg-white">{f}</span>)}</div></div>
          <div className="bg-white p-7 rounded-[20px] border shadow-sm"><h2 className="text-xs font-bold uppercase tracking-widest">Trip Highlights</h2><div className="space-y-4 mt-6">{tripItems.map((item, idx) => <div key={idx} className="flex gap-4"><div className="w-8 h-8 rounded-full bg-stone-900 text-white grid place-items-center text-xs font-bold">{item.stage}</div><div className="flex-1 bg-stone-50 border rounded-2xl p-4"><h3 className="font-semibold text-sm">{item.title}</h3><p className="text-xs text-stone-500 mt-1">{item.desc}</p></div></div>)}</div></div>
        </div>

        {/* Right - Creative clean booking - No messy message */}
        <div className="lg:col-span-4">
          <div className="sticky top-[90px] bg-white p-6 rounded-[20px] border shadow-sm">
            <div className="flex justify-between items-start">
              <div><span className="text-xl font-black">{currency}{basePriceNum}</span><span className="text-xs text-stone-400"> / night</span><div className="text-xs mt-1 text-stone-500">★ {displayRating} • {diffDays} nights</div></div>
              {isLoggedIn ? <span className="text-[10px] bg-stone-900 text-white px-2.5 py-1 rounded-full font-bold">{user?.name?.[0]?.toUpperCase() || 'U'} • Ready</span> : <span className="text-[10px] bg-stone-100 border px-2.5 py-1 rounded-full">Explore mode</span>}
            </div>

            <div className="mt-5 border rounded-xl overflow-hidden grid grid-cols-2">
              <button onClick={() => { setShowBooking(true); setSelectedDateField('checkIn') }} className="p-3 border-r text-left hover:bg-stone-50"><p className="text-[10px] font-bold uppercase text-stone-400">Check-in</p><p className="text-sm font-semibold mt-1">{checkIn.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p></button>
              <button onClick={() => { setShowBooking(true); setSelectedDateField('checkOut') }} className="p-3 text-left hover:bg-stone-50"><p className="text-[10px] font-bold uppercase text-stone-400">Checkout</p><p className="text-sm font-semibold mt-1">{checkOut.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p></button>
            </div>

            <div className="mt-4 bg-stone-50 rounded-xl p-3 flex justify-between text-xs"><span className="text-stone-500">Total ({diffDays} nights + taxes)</span><span className="font-bold">{currency}{total.toLocaleString()}</span></div>

            {/* Creative lock - No long message */}
            <button onClick={handleBookClick} className={`w-full mt-5 text-xs font-bold uppercase py-3.5 rounded-xl transition ${isLoggedIn ? 'bg-stone-900 text-white hover:bg-black' : 'bg-white border-2 border-stone-900 text-stone-900 hover:bg-stone-50'}`}>
              {isLoggedIn ? 'Reserve →' : 'Login to Reserve →'}
            </button>
            
            {!isLoggedIn && (
              <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-stone-400">
                <span className="w-4 h-4 rounded-full border border-stone-300 grid place-items-center text-[9px]">🔒</span>
                <span>Sign in to confirm • No charge yet</span>
              </div>
            )}
          </div>
        </div>
      </main>

      {detailPanel && <DetailPanel />}

      {showBooking && (
        <div className="fixed inset-0 z-[70] bg-black/30 backdrop-blur-sm flex justify-end">
          <div className="bg-[#fcfbf9] w-full md:w-[420px] h-full overflow-y-auto shadow-2xl">
            <div className="sticky top-0 bg-white border-b p-5 flex justify-between items-center">
              <div><h2 className="font-bold">{isLoggedIn ? `Hey ${user?.name?.split(' ')[0] || ''} • Confirm` : 'Almost there'}</h2><p className="text-xs text-stone-500">{stayData.name}</p></div>
              <button onClick={() => setShowBooking(false)} className="w-8 h-8 rounded-full bg-stone-100 grid place-items-center">✕</button>
            </div>
            <div className="p-6 space-y-6">
              {!isLoggedIn ? (
                <div className="bg-white border rounded-[20px] p-8 text-center shadow-sm">
                  <div className="w-12 h-12 bg-stone-900 text-white rounded-full grid place-items-center font-bold mx-auto">{user?.name?.[0]?.toUpperCase() || '?'}</div>
                  <h3 className="font-bold mt-4">Login to continue</h3>
                  <p className="text-xs text-stone-500 mt-2 leading-5">Create an account or sign in to reserve this stay. You can explore freely without an account.</p>
                  <button onClick={()=>navigate('/profile')} className="mt-6 w-full bg-stone-900 text-white py-3 rounded-full font-bold text-sm">Go to Profile →</button>
                  <button onClick={()=>setShowBooking(false)} className="mt-2 text-xs text-stone-400">Continue exploring</button>
                </div>
              ) : (
                <>
                  <Calendar />
                  <div className="bg-white border rounded-2xl p-4 space-y-3">
                    <p className="text-xs font-bold uppercase tracking-widest text-stone-400">Guest • {user?.email}</p>
                    <input value={guestName} onChange={e => setGuestName(e.target.value)} placeholder={`Guest Name * (e.g. ${user?.name || 'Your name'})`} className="w-full border rounded-xl px-4 py-3.5 text-sm" />
                    <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Phone" className="w-full border rounded-xl px-4 py-3.5 text-sm" />
                    <textarea value={specialRequest} onChange={e => setSpecialRequest(e.target.value)} placeholder="Special request" rows={2} className="w-full border rounded-xl px-4 py-3 text-sm" />
                  </div>
                  <button onClick={handleConfirmBooking} className="w-full bg-stone-900 text-white font-bold py-4 rounded-xl">Confirm • {currency}{total.toLocaleString()}</button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {showSuccess && <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[80] bg-stone-900 text-white px-6 py-4 rounded-2xl flex items-center gap-3 shadow-2xl"><div className="w-8 h-8 bg-green-500 rounded-full grid place-items-center">✓</div><div><p className="font-bold text-sm">Reserved! 🎉</p><p className="text-xs text-stone-300">{user?.name} • Check Profile</p></div></div>}
    </div>
  );
}