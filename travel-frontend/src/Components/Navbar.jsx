// Navbar.jsx - FIXED - Dropdown will open - No AuthContext blocking - Simple man icon
import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FaBars, FaTimes, FaSearch, FaGlobeAmericas, FaUser, FaSignOutAlt, FaBookmark, FaPlus, FaShieldAlt, FaUserCircle } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Simple auth from localStorage - No AuthContext to avoid blocking
  const getUser = () => {
    try {
      const saved = localStorage.getItem('peak_user');
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  };
  
  const [user, setUser] = useState(() => getUser());
  
  useEffect(() => {
    const interval = setInterval(() => {
      const u = getUser();
      setUser(u);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const isLoggedIn = !!user;

  const toggleMenu = () => setIsOpen(!isOpen);

  const getInitial = () => {
    if (!isLoggedIn || !user) return '?';
    if (user.role === 'admin') return 'A';
    if (user.name) return user.name.trim()[0].toUpperCase();
    if (user.email) return user.email[0].toUpperCase();
    return 'U';
  };

  const getColor = () => {
    if (!isLoggedIn) return 'bg-white text-stone-900 border border-stone-200';
    if (user?.role === 'admin') return 'bg-gradient-to-br from-amber-400 to-amber-600 text-white';
    return 'bg-stone-900 text-white';
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('peak_user');
    localStorage.removeItem('peak_admin');
    localStorage.removeItem('peak_user_admin_backup');
    setUser(null);
    setShowDropdown(false);
    navigate('/');
    window.location.reload();
  };

  return (
    <nav className="fixed w-full z-[100] bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          <Link to="/" className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <div className="bg-amber-500 text-white p-2 rounded-full shadow-md">
              <FaGlobeAmericas className="text-2xl" />
            </div>
            <span className="font-serif text-2xl font-bold tracking-wider text-gray-800">
              Peak<span className="text-amber-500"> & Pathway</span>
            </span>
          </Link>

          <div className="hidden md:flex space-x-7 items-center text-gray-600 font-medium text-sm tracking-wide">
            <Link to="/" className={`hover:text-amber-500 transition-colors ${location.pathname==='/' ? 'text-amber-500 font-bold' : ''}`}>Dashboard</Link>
            <Link to="/destinations" className={`hover:text-amber-500 transition-colors ${location.pathname==='/destinations' ? 'text-amber-500 font-bold' : ''}`}>Explore</Link>
            <Link to="/guides" className={`hover:text-amber-500 transition-colors ${location.pathname==='/guides' ? 'text-amber-500 font-bold' : ''}`}>Travelogue</Link>
            <Link to="/about" className={`hover:text-amber-500 transition-colors ${location.pathname==='/about' ? 'text-amber-500 font-bold' : ''}`}>Our Story</Link>
            <Link to="/bucket-list" className={`hover:text-amber-500 transition-colors ${location.pathname==='/bucket-list' ? 'text-amber-500 font-bold' : ''}`}>BucketList</Link>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center relative">
              <input type="text" placeholder="Search journeys..." className="bg-gray-100 text-gray-800 placeholder-gray-400 pl-4 pr-10 py-2 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 w-52" />
              <FaSearch className="absolute right-4 text-gray-400 text-sm" />
            </div>

            {/* MAN ICON WITH DROPDOWN - WILL OPEN NOW */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  console.log('Man icon clicked, dropdown:', !showDropdown);
                  setShowDropdown(!showDropdown);
                }}
                className={`w-10 h-10 rounded-full grid place-items-center font-bold text-sm hover:scale-105 transition-all cursor-pointer ${getColor()}`}
                type="button"
              >
                {isLoggedIn ? getInitial() : <FaUser className="text-[13px]" />}
              </button>

              {/* DROPDOWN */}
              {showDropdown && (
                <div className="absolute right-0 top-[50px] w-72 bg-white rounded-[20px] shadow-2xl border border-stone-200 overflow-hidden z-[200]">
                  <div className="p-5 bg-[#fcfbf9] border-b">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-full grid place-items-center font-bold text-[16px] ${getColor()}`}>{isLoggedIn ? getInitial() : '?'}</div>
                      <div className="flex-1 min-w-0">
                        {isLoggedIn ? (
                          <>
                            <p className="font-bold text-sm truncate">{user?.name}</p>
                            <p className="text-[11px] text-stone-500 truncate">{user?.email}</p>
                          </>
                        ) : (
                          <>
                            <p className="font-bold text-sm">Welcome Guest</p>
                            <p className="text-[11px] text-stone-500">Click Login</p>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="p-2 bg-white">
                    {!isLoggedIn ? (
                      <>
                        <button onClick={() => { navigate('/profile'); setShowDropdown(false); }} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-stone-50 text-left cursor-pointer">
                          <div className="w-8 h-8 bg-stone-900 text-white rounded-full grid place-items-center"><FaUserCircle className="text-sm" /></div>
                          <div className="flex-1"><p className="text-sm font-bold">Login</p><p className="text-[11px] text-stone-500">Access your trips</p></div>
                          <span>→</span>
                        </button>
                        <button onClick={() => { navigate('/profile'); setShowDropdown(false); }} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-stone-50 text-left cursor-pointer">
                          <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded-full grid place-items-center">✦</div>
                          <div className="flex-1"><p className="text-sm font-bold">Signup</p><p className="text-[11px] text-stone-500">Create account</p></div>
                          <span>→</span>
                        </button>
                      </>
                    ) : (
                      <>
                        <button onClick={() => { navigate('/profile'); setShowDropdown(false); }} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-stone-50 text-left cursor-pointer">
                          <div className="w-8 h-8 bg-stone-100 rounded-full grid place-items-center">👤</div>
                          <div className="flex-1"><p className="text-sm font-bold">My Profile - {getInitial()}</p><p className="text-[11px] text-stone-500">View details</p></div>
                        </button>
                        <button onClick={() => { navigate('/profile'); setShowDropdown(false); }} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-amber-50 text-left cursor-pointer">
                          <div className="w-8 h-8 bg-amber-100 text-amber-700 rounded-full grid place-items-center"><FaBookmark className="text-xs" /></div>
                          <div className="flex-1"><p className="text-sm font-bold">My Bookings</p><p className="text-[11px] text-stone-500">{JSON.parse(localStorage.getItem('peak_pathway_bookings') || '[]').length} trips</p></div>
                        </button>
                        <button onClick={() => { navigate('/bucket-list'); setShowDropdown(false); }} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-stone-50 text-left cursor-pointer">
                          <div className="w-8 h-8 bg-stone-100 rounded-full grid place-items-center">♡</div>
                          <div className="flex-1"><p className="text-sm font-bold">Bucket List</p></div>
                        </button>
                        {user?.role === 'admin' && (
                          <>
                            <div className="my-2 border-t" />
                            <button onClick={() => { navigate('/admin'); setShowDropdown(false); }} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-amber-50 hover:bg-amber-100 text-left border border-amber-200 cursor-pointer">
                              <div className="w-8 h-8 bg-amber-500 text-white rounded-full grid place-items-center"><FaPlus className="text-xs" /></div>
                              <div className="flex-1"><p className="text-sm font-bold text-amber-900">Create Destination</p></div>
                            </button>
                          </>
                        )}
                        <div className="my-2 border-t" />
                        <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-red-50 text-left text-stone-600 cursor-pointer">
                          <FaSignOutAlt className="text-sm" /><span className="text-sm font-medium">Logout</span>
                        </button>
                      </>
                    )}
                  </div>
                  <div className="p-3 bg-stone-50 text-center"><p className="text-[10px] text-stone-400">Peak & Pathway • Click {getInitial()} to close</p></div>
                </div>
              )}
            </div>

            {isLoggedIn ? (
              <>
                <span className="hidden lg:block text-xs font-bold">{user?.name?.split(' ')[0]}</span>
                <button onClick={handleLogout} className="text-[11px] text-stone-400 hover:text-stone-600">Logout</button>
              </>
            ) : (
              <Link to="/profile" className="bg-stone-900 text-white px-4 py-2 rounded-full text-xs font-bold hover:bg-black">Login</Link>
            )}
          </div>

          <div className="md:hidden flex items-center gap-3">
            <div className="relative">
              <button onClick={(e) => { e.stopPropagation(); setShowDropdown(!showDropdown); }} className={`w-9 h-9 rounded-full grid place-items-center font-bold text-sm ${getColor()}`}>
                {isLoggedIn ? getInitial() : <FaUser className="text-[11px]" />}
              </button>
            </div>
            <button onClick={toggleMenu} className="text-gray-700">
              {isOpen ? <FaTimes className="text-2xl" /> : <FaBars className="text-2xl" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-b shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-4 flex flex-col items-center">
            <Link to="/" className="text-gray-600 py-2 w-full text-center border-b" onClick={toggleMenu}>Home</Link>
            <Link to="/destinations" className="text-gray-600 py-2 w-full text-center border-b" onClick={toggleMenu}>Destinations</Link>
            <Link to="/profile" className="text-gray-600 py-2 w-full text-center bg-amber-50 rounded-full" onClick={toggleMenu}>👤 Profile - {getInitial()}</Link>
          </div>
        </div>
      )}

      {showDropdown && (
        <div className="md:hidden fixed inset-0 z-[200] bg-black/20 backdrop-blur-sm" onClick={() => setShowDropdown(false)}>
          <div className="absolute right-4 top-20 w-80 bg-white rounded-[24px] shadow-2xl border overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="p-5 bg-[#fcfbf9] border-b">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-full grid place-items-center font-bold ${getColor()}`}>{getInitial()}</div>
                <div>{isLoggedIn ? <><p className="font-bold text-sm">{user?.name}</p><p className="text-[11px] text-stone-500">{user?.email}</p></> : <><p className="font-bold text-sm">Guest</p><p className="text-[11px] text-stone-500">Login</p></>}</div>
              </div>
            </div>
            <div className="p-3 space-y-1">
              {!isLoggedIn ? (
                <>
                  <Link to="/profile" onClick={() => setShowDropdown(false)} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-stone-900 text-white">Login</Link>
                  <Link to="/profile" onClick={() => setShowDropdown(false)} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-stone-100">Signup</Link>
                </>
              ) : (
                <>
                  <Link to="/profile" onClick={() => setShowDropdown(false)} className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-stone-50">👤 My Profile - {getInitial()}</Link>
                  <Link to="/profile" onClick={() => setShowDropdown(false)} className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-amber-50">My Bookings</Link>
                  <Link to="/bucket-list" onClick={() => setShowDropdown(false)} className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-stone-50">♡ Bucket List</Link>
                  {user?.role === 'admin' && <Link to="/admin" onClick={() => setShowDropdown(false)} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-amber-50 border">+ Create Destination</Link>}
                  <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-50 text-left">Logout</button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;