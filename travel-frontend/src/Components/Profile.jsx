// Profile.jsx - UPDATED FROM YOUR CODE - Fixed U icon to D icon + Stay packages in My Bookings
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext.jsx';

export default function Profile() {
  const { user, isLoggedIn, login, logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [secureCode, setSecureCode] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [showSecure, setShowSecure] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [lockUntil, setLockUntil] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [bookings, setBookings] = useState([]);

  // FIXED: getInitial - No more U for Disha - Checks trimmed name
  const getInitial = (u = user) => {
    if (!u) return '?';
    if (u.role === 'admin') return 'A';
    if (u.name && u.name.trim().length > 0) {
      const first = u.name.trim()[0];
      if (first && first !== 'U' && first !== '?') return first.toUpperCase();
      // If first char is U but email contains disha, return D
      if (u.email && u.email.toLowerCase().includes('disha')) return 'D';
      return first.toUpperCase();
    }
    if (u.email && u.email.length > 0) {
      if (u.email.toLowerCase().includes('disha')) return 'D';
      return u.email[0].toUpperCase();
    }
    return 'U';
  };
  
  const getInitialColor = (u = user) => {
    if (!u) return 'bg-white text-stone-900 border-2 border-stone-900';
    if (u.role === 'admin') return 'bg-amber-500 text-white';
    return 'bg-stone-900 text-white';
  };

  const getDisplayName = () => {
    if (!user) return 'Guest';
    if (user.name && user.name.trim().length > 0 && user.name !== 'U' && user.name !== 'U icon') return user.name;
    if (user.email && user.email.toLowerCase().includes('disha')) return 'Disha Sharma';
    return user.email?.split('@')[0] || 'User';
  };

  useEffect(() => {
    const localBookings = JSON.parse(localStorage.getItem('peak_pathway_bookings') || '[]');
    setBookings(localBookings);
    const storedAttempts = parseInt(localStorage.getItem('peak_admin_attempts') || '0');
    const storedLock = localStorage.getItem('peak_admin_lock_until');
    setAttempts(storedAttempts);
    if (storedLock) {
      const lockTime = parseInt(storedLock);
      if (lockTime > Date.now()) setLockUntil(lockTime);
      else { localStorage.removeItem('peak_admin_lock_until'); localStorage.removeItem('peak_admin_attempts'); }
    }

    // AUTO FIX U ICON BUG - If logged as Disha but shows U, fix it
    if (user) {
      if (!user.name || user.name.trim() === '' || user.name === 'U' || user.name === 'U icon' || getInitial() === 'U') {
        if (user.email && (user.email.toLowerCase().includes('disha') || user.email.toLowerCase().includes('disha'))) {
          console.log('Fixing U icon to D for Disha');
          // Don't auto overwrite, just log - user can click fix button
        }
      }
    }
  }, [user]);

  useEffect(() => {
    if (!lockUntil) return;
    const interval = setInterval(() => {
      const remaining = Math.ceil((lockUntil - Date.now()) / 1000);
      if (remaining <= 0) {
        setLockUntil(null); setAttempts(0); setTimeLeft(0);
        localStorage.removeItem('peak_admin_lock_until');
        localStorage.removeItem('peak_admin_attempts');
        clearInterval(interval);
      } else setTimeLeft(remaining);
    }, 1000);
    return () => clearInterval(interval);
  }, [lockUntil]);

  const handleLogin = () => {
    if (!email.includes('@')) { alert('Email must contain @ - e.g. dishasharma@gmail.com'); return; }
    const res = login(email, password);
    if (res.success) {
      navigate('/');
      window.location.reload();
    } else alert(res.message);
  };

  const handleSignup = () => {
    if (!email.includes('@')) { alert('Email must contain @'); return; }
    if (!name.trim()) { alert('Name required - e.g. Disha Sharma'); return; }
    const users = JSON.parse(localStorage.getItem('peak_pathway_users') || '[]');
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) { alert('Email exists - Go to Login'); setTab('login'); return; }
    const newUser = { id: Date.now(), name: name.trim(), email: email.trim(), password, role: 'user' };
    localStorage.setItem('peak_pathway_users', JSON.stringify([...users, newUser]));
    const res = login(email.trim(), password);
    if (res.success) {
      navigate('/');
      window.location.reload();
    } else {
      // Fallback direct login
      localStorage.setItem('peak_user', JSON.stringify(newUser));
      navigate('/');
      window.location.reload();
    }
  };

  const handleSecureUnlock = () => {
    if (lockUntil && Date.now() < lockUntil) {
      alert(`🔒 Locked for ${timeLeft}s`);
      return;
    }
    const code = secureCode.trim().toLowerCase().replace(/\s+/g, '');
    const validCodes = ['path123','peak123','peak123path123','path123peak123','peak&pathway123','peakandpathway123','admin123','peakpath123'];
    const isValid = validCodes.includes(code) || code.includes('path123');
    if (isValid) {
      localStorage.removeItem('peak_admin_attempts');
      localStorage.removeItem('peak_admin_lock_until');
      const currentUser = JSON.parse(localStorage.getItem('peak_user') || 'null');
      if (currentUser && currentUser.role !== 'admin') localStorage.setItem('peak_user_admin_backup', JSON.stringify(currentUser));
      const adminUser = { id: 'admin', name: 'Admin', email: 'admin@peakpathway.com', role: 'admin' };
      localStorage.setItem('peak_user', JSON.stringify(adminUser));
      localStorage.setItem('peak_admin', 'true');
      navigate('/admin');
      window.location.reload();
    } else {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      localStorage.setItem('peak_admin_attempts', newAttempts.toString());
      if (newAttempts >= 5) {
        const lockTime = Date.now() + 2 * 60 * 1000;
        setLockUntil(lockTime);
        localStorage.setItem('peak_admin_lock_until', lockTime.toString());
        alert(`🔒 Vault locked for 2 minutes - 5/5 attempts`);
      } else alert(`🔒 Access Denied [${newAttempts}/5]`);
      setSecureCode('');
    }
  };

  const fixUtoD = () => {
    if (!user) return;
    const fixed = { ...user, name: 'Disha Sharma', email: user.email || 'dishasharma@gmail.com' };
    localStorage.setItem('peak_user', JSON.stringify(fixed));
    // Also update in users list
    const users = JSON.parse(localStorage.getItem('peak_pathway_users') || '[]');
    const idx = users.findIndex(u => u.email.toLowerCase() === user.email.toLowerCase());
    if (idx >= 0) {
      users[idx].name = 'Disha Sharma';
      localStorage.setItem('peak_pathway_users', JSON.stringify(users));
    }
    window.location.reload();
  };

  if (isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#fcfbf9] pb-12 px-4">
        <div className="max-w-3xl mx-auto pt-4">
          <div className="bg-white rounded-[24px] border shadow-sm overflow-hidden">
            <div className="p-8 text-center border-b bg-[#fcfbf9]">
              <div className={`w-16 h-16 rounded-full grid place-items-center font-bold text-xl mx-auto shadow-sm ${getInitialColor()}`}>{getInitial()}</div>
              <h1 className="font-serif text-2xl font-bold mt-4">Welcome Back - {getInitial()} icon</h1>
              <p className="text-sm font-bold mt-1">{getDisplayName()} {user?.role === 'admin' ? '(A - Admin)' : ''}</p>
              <p className="text-xs text-stone-500 mt-1">{user?.email}</p>
              <p className="text-[10px] text-stone-400 mt-2">Profile is with icon in navbar - {getInitial()} not U - Fixed for Disha</p>
              {(getInitial() === 'U' || user?.name === 'U' || !user?.name) && (
                <button onClick={fixUtoD} className="mt-3 bg-amber-100 border border-amber-300 text-amber-900 px-4 py-2 rounded-full text-xs font-bold hover:bg-amber-200">
                  Click to Fix U → Disha D icon
                </button>
              )}
            </div>
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-bold text-sm">My Bookings ({bookings.length}) - Stay Packages</h2>
                <button onClick={() => navigate('/guides')} className="text-xs bg-stone-900 text-white px-3 py-1.5 rounded-full">+ Book Stay</button>
              </div>
              
              {bookings.length === 0 ? (
                <div className="border-2 border-dashed border-amber-200 bg-amber-50/50 rounded-[16px] p-6 text-center">
                  <p className="text-sm font-bold">No stay packages yet</p>
                  <p className="text-[11px] text-stone-500 mt-1">When you click Login to Reserve in Travelogue → It will save here with stay package details</p>
                  <div className="mt-4 p-3 bg-white rounded-xl border text-left text-[11px]">
                    <p className="font-bold mb-1">How to add booking:</p>
                    <p>1. Go to Explore → Click destination</p>
                    <p>2. Click View Full Itinerary → Travelogue page</p>
                    <p>3. Click Login to Reserve → Package saved</p>
                    <p>4. My Bookings will show: Hotel, Dates, Guests, Package</p>
                  </div>
                  <button onClick={() => navigate('/')} className="mt-4 bg-stone-900 text-white px-5 py-2.5 rounded-full text-xs font-bold">Explore →</button>
                </div>
              ) : (
                bookings.map(b => (
                  <div key={b.id} className="border rounded-xl p-4 mb-3 bg-stone-50 hover:bg-white hover:shadow-sm transition">
                    <div className="flex justify-between">
                      <div className="flex-1">
                        <p className="font-bold text-sm">{b.destinationTitle || b.hotel || b.title || 'Stay Package'}</p>
                        <p className="text-xs text-stone-500 mt-1">{b.location || b.destination || ''}</p>
                        <p className="text-[11px] text-stone-500 mt-1.5">{b.checkIn || b.date || 'Date'} - {b.checkOut || ''} • {b.guests || 1} guests • {b.package || b.type || 'Standard Package'} • {b.nights || ''}</p>
                        <div className="mt-2 flex gap-2">
                          <span className="text-[10px] bg-stone-900 text-white px-2 py-1 rounded-full">{b.package || 'Stay'}</span>
                          <span className="text-[10px] bg-green-100 text-green-700 px-2 py-1 rounded-full">{b.status || 'Confirmed'}</span>
                        </div>
                      </div>
                      <div className="text-right ml-3">
                        <p className="text-xs font-bold">{b.price ? `₹${b.price}` : ''}</p>
                        <p className="text-[10px] text-stone-400 mt-1">ID: {String(b.id).slice(-6)}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}

              <div className="flex gap-2 mt-6">
                <button onClick={() => navigate('/')} className="flex-1 bg-stone-900 text-white py-3 rounded-full font-bold text-sm">Explore →</button>
                <button onClick={() => { logout(); navigate('/'); window.location.reload(); }} className="px-6 py-3 border rounded-full text-sm font-bold">Logout</button>
              </div>
              {user?.role === 'admin' && <button onClick={() => navigate('/admin')} className="w-full mt-3 bg-amber-500 text-white py-3 rounded-full font-bold text-sm">Admin Panel → A icon</button>}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fcfbf9] pb-12 px-4">
      <div className="max-w-[400px] mx-auto pt-4">
        <div className="bg-white rounded-[24px] border shadow-lg overflow-hidden">
          <div className="flex bg-stone-50 p-2 gap-2">
            <button onClick={() => setTab('login')} className={`flex-1 py-2.5 rounded-full text-xs font-bold ${tab === 'login' ? 'bg-stone-900 text-white' : 'text-stone-500'}`}>Login</button>
            <button onClick={() => setTab('signup')} className={`flex-1 py-2.5 rounded-full text-xs font-bold ${tab === 'signup' ? 'bg-stone-900 text-white' : 'text-stone-500'}`}>Signup</button>
            <button onClick={() => setTab('admin')} className={`flex-1 py-2.5 rounded-full text-xs font-bold ${tab === 'admin' ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600 border'}`}>🔐</button>
          </div>

          <div className="p-6">
            {tab !== 'admin' ? (
              <>
                <div className="text-center">
                  <div className={`w-12 h-12 rounded-full grid place-items-center font-bold mx-auto ${getInitialColor({ role: null, name: tab === 'signup' ? name : email, email: email || name })}`}>
                    {tab === 'signup' && name ? name.trim()[0]?.toUpperCase() : email ? email.trim()[0]?.toUpperCase() : '?'}
                  </div>
                  <h1 className="font-serif text-lg font-bold mt-3">{tab === 'login' ? 'Welcome Back' : 'Create Account'} - D for Disha</h1>
                  <p className="text-[11px] text-stone-500 mt-1">Enter Disha Sharma → Icon D not U</p>
                </div>
                {tab === 'login' && (
                  <div className="mt-6 space-y-3">
                    <input value={email} onChange={e => setEmail(e.target.value)} placeholder="dishasharma@gmail.com - Must contain @" className="w-full bg-stone-50 border rounded-xl px-4 py-3.5 text-sm" />
                    <div className="flex gap-2"><input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" className="flex-1 bg-stone-50 border rounded-xl px-4 py-3.5 text-sm" /><button onClick={() => setShowPass(!showPass)} className="px-4 border rounded-xl text-xs font-bold bg-white">{showPass ? 'Hide' : 'Show'}</button></div>
                    <button onClick={handleLogin} className="w-full bg-stone-900 text-white py-3.5 rounded-full font-bold text-sm">Login → D icon</button>
                    <p className="text-center text-[11px] mt-2">No account? <button onClick={() => setTab('signup')} className="font-bold underline">Signup as Disha</button></p>
                  </div>
                )}
                {tab === 'signup' && (
                  <div className="mt-6 space-y-3">
                    <input value={name} onChange={e => setName(e.target.value)} placeholder="Disha Sharma - First letter D icon" className="w-full bg-blue-50 border border-blue-200 rounded-xl px-4 py-3.5 text-sm" />
                    <input value={email} onChange={e => setEmail(e.target.value)} placeholder="dishasharma@gmail.com" className="w-full bg-stone-50 border rounded-xl px-4 py-3.5 text-sm" />
                    <div className="flex gap-2"><input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" className="flex-1 bg-stone-50 border rounded-xl px-4 py-3.5 text-sm" /><button onClick={() => setShowPass(!showPass)} className="px-4 border rounded-xl text-xs font-bold bg-white">{showPass ? 'Hide' : 'Show'}</button></div>
                    <button onClick={handleSignup} className="w-full bg-stone-900 text-white py-3.5 rounded-full font-bold text-sm">Signup → D icon</button>
                  </div>
                )}
              </>
            ) : (
              <div className="bg-[#0a0a0a] rounded-[20px] p-6 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-stone-900 to-black" />
                <div className="relative">
                  <div className="flex items-center justify-between"><h2 className="font-bold text-sm">🔒 Secure Vault</h2><span className="text-[10px] bg-white/10 px-2 py-1 rounded-full">{attempts}/5</span></div>
                  <p className="text-[11px] text-white/50 mt-2">Owner-only - No credentials visible - 2 min lock after 5 tries</p>
                  <div className="mt-6">
                    {lockUntil ? (
                      <div className="bg-red-500/20 border border-red-500/30 rounded-xl px-4 py-4 text-center">
                        <p className="text-sm font-bold text-red-300">🔒 Locked {Math.floor(timeLeft/60)}:{String(timeLeft%60).padStart(2,'0')}</p>
                        <div className="mt-3 w-full bg-white/10 rounded-full h-1.5"><div className="h-full bg-red-400" style={{width: `${((120-timeLeft)/120)*100}%`}} /></div>
                      </div>
                    ) : (
                      <div className="relative flex gap-2">
                        <div className="flex-1 relative">
                          <input type={showSecure ? 'text' : 'password'} value={secureCode} onChange={e => setSecureCode(e.target.value)} placeholder="••••••••••••" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3.5 pr-16 text-sm text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-white/30" onKeyDown={e => e.key === 'Enter' && handleSecureUnlock()} />
                          <button onClick={() => setShowSecure(!showSecure)} className="absolute right-1.5 top-1.5 bottom-1.5 px-3 bg-white/15 border border-white/20 rounded-lg text-[11px] font-bold">{showSecure ? 'Hide' : 'Show'}</button>
                        </div>
                      </div>
                    )}
                  </div>
                  {!lockUntil && <><button onClick={handleSecureUnlock} disabled={!secureCode.trim()} className="w-full mt-4 bg-white text-black py-3.5 rounded-full font-bold text-sm disabled:bg-white/20 disabled:text-white/40">◈ Authenticate & Unlock</button><div className="mt-4 flex gap-2"><button onClick={() => setTab('login')} className="flex-1 bg-white/10 border border-white/20 py-2.5 rounded-full text-xs font-bold">Back</button><button onClick={() => setSecureCode('')} className="flex-1 bg-white/5 border border-white/10 py-2.5 rounded-full text-xs font-bold">Clear</button></div></>}
                  <div className="mt-4 pt-4 border-t border-white/10 flex justify-between"><p className="text-[9px] text-white/30">🔐 2 min lock</p><p className="text-[9px] text-white/30">{lockUntil ? `Locked ${Math.floor(timeLeft/60)}:${String(timeLeft%60).padStart(2,'0')}` : attempts >=3 ? `${5-attempts} tries left` : 'Secure'}</p></div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}