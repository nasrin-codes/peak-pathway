// AdminPanel.jsx - FINAL - Bin Guaranteed Working + Add Destination + No Debug Buttons
import React, { useState, useEffect } from 'react';

export default function AdminPanel() {
    const [destinations, setDestinations] = useState([]);
    const [trash, setTrash] = useState([]);
    const [users, setUsers] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [activeTab, setActiveTab] = useState('destinations');
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState({
        id: '', title: '', location: '', season: 'All Season', type: 'Mountain',
        destImages: ['', '', ''], hotelImages: [''],
        hotel: '', price: '', rating: '4.8',
        hotelPackages: ['Breakfast', 'WiFi'],
        highlights: [{ no: '01', title: '', desc: '' }, { no: '02', title: '', desc: '' }, { no: '03', title: '', desc: '' }]
    });

    const loadAll = () => {
        setDestinations(JSON.parse(localStorage.getItem('peak_pathway_destinations') || '[]'));
        setTrash(JSON.parse(localStorage.getItem('peak_trash') || '[]'));
        setUsers(JSON.parse(localStorage.getItem('peak_pathway_users') || '[]'));
        setBookings(JSON.parse(localStorage.getItem('peak_pathway_bookings') || '[]'));
    };

    useEffect(() => { loadAll(); }, []);

    const saveDests = (newDests) => {
        localStorage.setItem('peak_pathway_destinations', JSON.stringify(newDests));
        setDestinations(newDests);
    };

    const saveTrash = (newTrash) => {
        localStorage.setItem('peak_trash', JSON.stringify(newTrash));
        setTrash(newTrash);
    };

    // BIN - GUARANTEED WORKING - Direct localStorage
    const moveToBin = (id) => {
        const dests = JSON.parse(localStorage.getItem('peak_pathway_destinations') || '[]');
        const bin = JSON.parse(localStorage.getItem('peak_trash') || '[]');
        const toDel = dests.find(d => String(d.id) === String(id));
        if (!toDel) return;
        if (!confirm(`Move "${toDel.title}" to Bin? Restore anytime.`)) return;
        const newDests = dests.filter(d => String(d.id) !== String(id));
        const withTime = { ...toDel, deletedAt: new Date().toISOString() };
        const newBin = [withTime, ...bin];
        localStorage.setItem('peak_pathway_destinations', JSON.stringify(newDests));
        localStorage.setItem('peak_trash', JSON.stringify(newBin));
        setDestinations(newDests);
        setTrash(newBin);
        setActiveTab('bin');
    };

    const restoreFromBin = (id) => {
        const dests = JSON.parse(localStorage.getItem('peak_pathway_destinations') || '[]');
        const bin = JSON.parse(localStorage.getItem('peak_trash') || '[]');
        const toRes = bin.find(d => String(d.id) === String(id));
        if (!toRes) return;
        const { deletedAt, ...clean } = toRes;
        const newDests = [clean, ...dests];
        const newBin = bin.filter(d => String(d.id) !== String(id));
        localStorage.setItem('peak_pathway_destinations', JSON.stringify(newDests));
        localStorage.setItem('peak_trash', JSON.stringify(newBin));
        setDestinations(newDests);
        setTrash(newBin);
        setActiveTab('destinations');
    };

    const deleteForever = (id) => {
        const bin = JSON.parse(localStorage.getItem('peak_trash') || '[]');
        if (!confirm('Delete FOREVER? Cannot undo!')) return;
        const newBin = bin.filter(d => String(d.id) !== String(id));
        localStorage.setItem('peak_trash', JSON.stringify(newBin));
        setTrash(newBin);
    };

    const handleFile = (e, type, index) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            if (type === 'dest') {
                const n = [...form.destImages]; n[index] = ev.target.result;
                setForm({ ...form, destImages: n });
            } else {
                const n = [...form.hotelImages]; n[index] = ev.target.result;
                setForm({ ...form, hotelImages: n });
            }
        };
        reader.readAsDataURL(file);
    };

    const handleSave = (e) => {
        e.preventDefault();
        if (!form.title) return alert('Title required');
        const dests = JSON.parse(localStorage.getItem('peak_pathway_destinations') || '[]');
        const id = form.id || Date.now();
        const newDest = { ...form, id, _id: id, image: form.destImages[0] || form.hotelImages[0], imageList: [...form.destImages, ...form.hotelImages].filter(Boolean) };
        let newDests;
        if (editing) newDests = dests.map(d => String(d.id) === String(editing.id) ? newDest : d);
        else newDests = [newDest, ...dests];
        localStorage.setItem('peak_pathway_destinations', JSON.stringify(newDests));
        setDestinations(newDests);
        setEditing(null);
        setActiveTab('destinations');
        setForm({ id: '', title: '', location: '', season: 'All Season', type: 'Mountain', destImages: ['', '', ''], hotelImages: [''], hotel: '', price: '', rating: '4.8', hotelPackages: ['Breakfast', 'WiFi'], highlights: [{ no: '01', title: '', desc: '' }, { no: '02', title: '', desc: '' }, { no: '03', title: '', desc: '' }] });
        alert(editing ? 'Updated!' : 'Added! - Id: ' + id);
    };

    const handleEdit = (dest) => {
        setEditing(dest);
        setForm({
            id: dest.id, title: dest.title || '', location: dest.location || '', season: dest.season || 'All Season', type: dest.type || 'Mountain',
            destImages: dest.destImages || [dest.imageList?.[0] || '', dest.imageList?.[1] || '', ''], hotelImages: dest.hotelImages || [dest.imageList?.[2] || ''],
            hotel: dest.hotel || '', price: dest.price || '', rating: dest.rating || '4.8',
            hotelPackages: dest.hotelPackages || ['Breakfast', 'WiFi'],
            highlights: dest.highlights || [{ no: '01', title: '', desc: '' }, { no: '02', title: '', desc: '' }, { no: '03', title: '', desc: '' }]
        });
        setActiveTab('form');
    };

    const handleAddNew = () => {
        setEditing(null);
        setForm({ id: 'dest-' + Date.now(), title: '', location: '', season: 'All Season', type: 'Mountain', destImages: ['', '', ''], hotelImages: [''], hotel: '', price: '', rating: '4.8', hotelPackages: ['Breakfast', 'WiFi'], highlights: [{ no: '01', title: '', desc: '' }, { no: '02', title: '', desc: '' }, { no: '03', title: '', desc: '' }] });
        setActiveTab('form');
    };

    const totalRevenue = bookings.reduce((sum, b) => sum + (parseInt(b.total || b.price || 0) || 0), 0);

    return (
        <div className="min-h-screen bg-[#fefaf6]">
            <div className="sticky top-[72px] z-30 bg-white border-b px-6 py-4 flex items-center justify-between">
                <h1 className="font-serif text-xl font-bold">Peak and Pathway Admin</h1>
                <div className="flex items-center gap-2">
                    <div className="flex bg-stone-100 rounded-full p-1">
                        <button onClick={() => setActiveTab('destinations')} className={`px-4 py-1.5 rounded-full text-xs font-bold ${activeTab === 'destinations' ? 'bg-stone-900 text-white' : 'text-stone-600'}`}>Destinations ({destinations.length})</button>
                        <button onClick={() => setActiveTab('bin')} className={`px-4 py-1.5 rounded-full text-xs font-bold ${activeTab === 'bin' ? 'bg-red-500 text-white' : 'bg-red-50 text-red-600 border'}`}>Bin ({trash.length})</button>
                        <button onClick={() => setActiveTab('users')} className={`px-4 py-1.5 rounded-full text-xs font-bold ${activeTab === 'users' ? 'bg-stone-900 text-white' : 'text-stone-600'}`}>Users ({users.length})</button>
                        <button onClick={() => setActiveTab('bookings')} className={`px-4 py-1.5 rounded-full text-xs font-bold ${activeTab === 'bookings' ? 'bg-green-600 text-white' : 'text-stone-600'}`}>Bookings ({bookings.length})</button>
                        <button onClick={() => setActiveTab('analytics')} className={`px-4 py-1.5 rounded-full text-xs font-bold ${activeTab === 'analytics' ? 'bg-amber-500 text-white' : 'text-stone-600'}`}>Analytics</button>
                    </div>
                    <button onClick={handleAddNew} className="bg-stone-900 text-white px-5 py-2 rounded-full text-xs font-bold">+ Add New</button>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-12 gap-6">
                <div className="col-span-7 space-y-3">
                    {activeTab === 'destinations' && destinations.map(dest => (
                        <div key={dest.id} className="bg-white border rounded-2xl p-4 flex items-center gap-4">
                            <img src={typeof dest.image === 'string' ? dest.image : dest.imageList?.[0] || 'https://via.placeholder.com/60'} className="w-12 h-12 rounded-lg object-cover bg-stone-100" alt="" />
                            <div className="flex-1 min-w-0">
                                <h3 className="font-bold text-sm truncate">{dest.title} - Id: {dest.id} - {dest.season} - {dest.type}</h3>
                                <p className="text-xs text-stone-500 truncate">{dest.type} - {dest.season} - {dest.imageList?.length || 1} images - Hotel: {dest.hotel?.slice?.(0, 20) || dest.hotel || 'N/A'} - ₹{dest.price}</p>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={() => handleEdit(dest)} className="bg-stone-900 text-white px-4 py-1.5 rounded-full text-xs font-bold">Edit</button>
                                <button onClick={() => moveToBin(dest.id)} className="bg-red-50 text-red-600 border border-red-200 px-4 py-1.5 rounded-full text-xs font-bold">Bin</button>
                            </div>
                        </div>
                    ))}

                    {activeTab === 'destinations' && destinations.length === 0 && <div className="bg-white border-2 border-dashed rounded-2xl p-12 text-center"><p className="font-bold">No destinations</p><button onClick={handleAddNew} className="mt-4 bg-stone-900 text-white px-6 py-2 rounded-full text-xs">+ Add New Destination</button></div>}

                    {activeTab === 'bin' && (
                        <div className="space-y-3">
                            <div className="bg-[#fff5f5] border-2 border-red-200 rounded-2xl p-4 flex justify-between items-center">
                                <div><p className="font-black text-red-700 text-sm">BIN - Where items can be deleted and restored also</p><p className="text-xs text-red-600">Restore Anytime - No auto delete - {trash.length} items</p></div>
                                <div className="flex gap-2">
                                    <button onClick={() => { if (trash.length === 0) return; if (!confirm(`Restore all ${trash.length}?`)) return; const dests = JSON.parse(localStorage.getItem('peak_pathway_destinations') || '[]'); const bin = JSON.parse(localStorage.getItem('peak_trash') || '[]'); const toAdd = bin.map(({ deletedAt, ...c }) => c); const newDests = [...toAdd, ...dests]; localStorage.setItem('peak_pathway_destinations', JSON.stringify(newDests)); localStorage.setItem('peak_trash', JSON.stringify([])); setDestinations(newDests); setTrash([]); }} className="px-4 py-2 bg-green-600 text-white rounded-full text-xs font-bold">Restore All</button>
                                    <button onClick={() => { if (trash.length === 0) return; if (!confirm(`Empty Bin? Delete ${trash.length} FOREVER?`)) return; localStorage.setItem('peak_trash', JSON.stringify([])); setTrash([]); }} className="px-3 py-2 bg-white border text-red-600 rounded-full text-xs">Empty Forever</button>
                                </div>
                            </div>
                            {trash.length === 0 ? <div className="bg-white border-2 border-dashed rounded-2xl p-12 text-center"><p className="text-4xl">🗑️</p><p className="font-bold mt-2">Bin Empty</p></div> :
                                trash.map(d => (
                                    <div key={d.id} className="bg-white border-2 border-red-100 rounded-2xl p-4 flex gap-4 items-center">
                                        <img src={typeof d.image === 'string' ? d.image : d.imageList?.[0] || ''} className="w-16 h-12 rounded-lg object-cover opacity-70" alt="" />
                                        <div className="flex-1 min-w-0"><p className="font-bold text-sm truncate">{d.title} - Id: {d.id} - In Bin - {d.season} - {d.type}</p><p className="text-xs text-stone-500">Deleted {d.deletedAt ? new Date(d.deletedAt).toLocaleDateString() : ''} - Can restore anytime</p></div>
                                        <div className="flex flex-col gap-2"><button onClick={() => restoreFromBin(d.id)} className="px-5 py-2 bg-green-600 text-white rounded-full text-xs font-black">Restore Anytime</button><button onClick={() => deleteForever(d.id)} className="px-3 py-1 bg-white border text-stone-500 rounded-full text-[11px]">Delete Forever</button></div>
                                    </div>
                                ))}
                        </div>
                    )}

                    {activeTab === 'users' && <div className="space-y-3"><div className="bg-white border rounded-2xl p-5"><h3 className="font-bold">Users Logged In - {users.length}</h3></div>{users.map((u, i) => <div key={i} className="bg-white border rounded-2xl p-4 flex gap-3"><div className="w-10 h-10 bg-stone-900 text-white rounded-full grid place-items-center font-bold">{u.name?.[0] || 'U'}</div><div><p className="font-bold text-sm">{u.name} - {u.email} - Id: {u.id}</p><p className="text-xs text-stone-500">{u.role}</p></div></div>)}</div>}

                    {activeTab === 'bookings' && <div className="space-y-3"><div className="bg-white border rounded-2xl p-5"><h3 className="font-bold">Bookings - {bookings.length} - ₹{totalRevenue}</h3></div>{bookings.map((b, i) => <div key={i} className="bg-white border rounded-2xl p-4"><p className="font-bold text-sm">{b.destinationTitle || b.destinationId} - {b.userEmail}</p><p className="text-xs text-stone-500">{b.checkIn} - {b.guests} guests - ₹{b.price || b.total}</p></div>)}</div>}

                    {activeTab === 'analytics' && <div className="bg-white border rounded-2xl p-6"><h3 className="font-bold">Analytics</h3><div className="grid grid-cols-2 gap-4 mt-4"><div className="bg-stone-50 border rounded-xl p-4"><p className="text-xs font-bold">USERS</p><p className="text-2xl font-bold">{users.length}</p></div><div className="bg-green-50 border rounded-xl p-4"><p className="text-xs font-bold text-green-700">BOOKINGS</p><p className="text-2xl font-bold">{bookings.length}</p></div><div className="bg-amber-50 border rounded-xl p-4"><p className="text-xs font-bold">REVENUE</p><p className="text-2xl font-bold">₹{totalRevenue}</p></div><div className="bg-red-50 border rounded-xl p-4"><p className="text-xs font-bold text-red-700">BIN</p><p className="text-2xl font-bold">{trash.length}</p><p className="text-[10px] text-green-600 font-bold">Restore anytime</p></div></div></div>}
                </div>

                <div className="col-span-5">
                    <div className="bg-white border rounded-2xl p-6 sticky top-[160px]">
                        {activeTab !== 'form' && !editing ? (
                            <div className="text-center py-16 border border-dashed rounded-xl">
                                <p className="font-serif text-lg text-stone-400">Select a destination to edit</p>
                                <p className="text-xs text-stone-400 mt-2">or click Add New - Bin where items can be deleted and restored also</p>
                                <button onClick={handleAddNew} className="mt-6 bg-stone-900 text-white px-6 py-2.5 rounded-full text-sm font-bold">+ Add New Destination</button>
                            </div>
                        ) : (
                            <form onSubmit={handleSave} className="space-y-4 max-h-[80vh] overflow-auto">
                                <div className="flex justify-between"><h2 className="font-bold">{editing ? 'Edit' : 'Add New'} - {form.id} - {form.season} - {form.type}</h2><button type="button" onClick={() => { setEditing(null); setActiveTab('destinations'); }} className="text-xs bg-stone-100 px-3 py-1 rounded-full">Close</button></div>
                                <div className="grid grid-cols-3 gap-2 bg-stone-50 border rounded-xl p-3">
                                    <div><label className="text-[10px] font-bold">ID *</label><input value={form.id} onChange={e => setForm({ ...form, id: e.target.value })} className="w-full border rounded-xl px-3 py-2 text-xs font-mono mt-1" /></div>
                                    <div><label className="text-[10px] font-bold">SEASON *</label><select value={form.season} onChange={e => setForm({ ...form, season: e.target.value })} className="w-full border rounded-xl px-3 py-2 text-xs mt-1"><option>All Season</option><option>Spring</option><option>Summer</option><option>Autumn</option><option>Winter</option></select></div>
                                    <div><label className="text-[10px] font-bold">TYPE *</label><select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} className="w-full border rounded-xl px-3 py-2 text-xs mt-1"><option>Adventure</option><option>Beach</option><option>Mountain</option><option>Cultural</option></select></div>
                                </div>
                                <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Title e.g. Switzerland" className="w-full border rounded-xl px-3 py-2.5 text-sm" />
                                <input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} placeholder="Location" className="w-full border rounded-xl px-3 py-2.5 text-sm" />
                                <div><p className="text-xs font-bold">Destination Images - 2+ Images - File or URL</p>
                                    {form.destImages.map((img, i) => <div key={i} className="flex gap-2 mt-2"><input value={img} onChange={e => { const n = [...form.destImages]; n[i] = e.target.value; setForm({ ...form, destImages: n }); }} placeholder={`Dest Image ${i + 1} URL`} className="flex-1 border rounded-xl px-3 py-2 text-xs" /><input type="file" accept="image/*" onChange={e => handleFile(e, 'dest', i)} className="w-24 text-[10px]" /></div>)}
                                </div>
                                <div><p className="text-xs font-bold">Hotel Images - 2 Images</p>
                                    {form.hotelImages.map((img, i) => <div key={i} className="flex gap-2 mt-2"><input value={img} onChange={e => { const n = [...form.hotelImages]; n[i] = e.target.value; setForm({ ...form, hotelImages: n }); }} placeholder={`Hotel Image ${i + 1} URL`} className="flex-1 border rounded-xl px-3 py-2 text-xs bg-amber-50" /><input type="file" accept="image/*" onChange={e => handleFile(e, 'hotel', i)} className="w-24 text-[10px]" /></div>)}
                                </div>
                                <input value={form.hotel} onChange={e => setForm({ ...form, hotel: e.target.value })} placeholder="Hotel Name" className="w-full border rounded-xl px-3 py-2.5 text-sm" />
                                <input value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} placeholder="Price" className="w-full border rounded-xl px-3 py-2.5 text-sm" />
                                <div><p className="text-xs font-bold">Hotel Packages</p><input value={form.hotelPackages.join(', ')} onChange={e => setForm({ ...form, hotelPackages: e.target.value.split(',').map(s => s.trim()) })} placeholder="Breakfast, WiFi" className="w-full border rounded-xl px-3 py-2.5 text-xs mt-1" /></div>
                                <div><p className="text-xs font-bold">Trip Highlights 01,02,03</p>{form.highlights.map((h, i) => <div key={i} className="flex gap-2 mt-2"><span className="text-xs font-bold bg-black text-white w-7 h-7 grid place-items-center rounded-full">{h.no}</span><input value={h.title} onChange={e => { const n = [...form.highlights]; n[i].title = e.target.value; setForm({ ...form, highlights: n }); }} placeholder={`Highlight ${h.no} Title`} className="flex-1 border rounded-xl px-2 py-2 text-xs" /><input value={h.desc} onChange={e => { const n = [...form.highlights]; n[i].desc = e.target.value; setForm({ ...form, highlights: n }); }} placeholder="Desc" className="flex-1 border rounded-xl px-2 py-2 text-xs" /></div>)}</div>
                                <button type="submit" className="w-full bg-stone-900 text-white py-3 rounded-xl text-sm font-bold">Save - {form.id} - {form.season} - {form.type} - Bin Support</button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}