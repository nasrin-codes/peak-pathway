// App.jsx - FIXED - Single Navbar, No duplicate, All tabs opening//

import React from 'react';
import { BrowserRouter, Routes, Route, Outlet, Navigate } from 'react-router-dom';

import { AuthProvider } from './Context/AuthContext.jsx';
import Navbar from './Components/Navbar';
import HomeBlog from './Components/HomeBlog';
import HomeCarousel from './Components/HomeCarousel';
import HotelItinerary from './Components/HotelItinerary';
import About from './Components/About';
import Contact from './Components/Contact';
import BucketList from './Components/BucketList';
import AdminPanel from './Components/AdminPanel';
import Profile from './Components/Profile';
import Breadcrumb from './Components/Breadcrumb';

const Home = () => (
  <div>
    <HomeCarousel />
    <div className="px-4 max-w-7xl mx-auto mt-2">
      <HomeBlog />
    </div>
  </div>
);

// Protected - peak_admin + peak_user role
const ProtectedRoute = ({ children }) => {
  const isAuthed = localStorage.getItem('peak_admin') === 'true' || localStorage.getItem('peak_admin') === 'yes';
  const user = (() => { try { return JSON.parse(localStorage.getItem('peak_user') || 'null'); } catch { return null; } })();
  if (!isAuthed && user?.role !== 'admin') return <Navigate to="/profile" replace />;
  return children;
};

// Layout - SINGLE Navbar for ALL pages - Fixes duplicate + tabs not opening
const SiteLayout = () => {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#fcf8f3] pb-12 pt-[80px]">
        <Breadcrumb />
        <Outlet />
      </main>
    </>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* SINGLE SiteLayout - All pages under one layout = One Navbar only */}
          <Route element={<SiteLayout />}>
            <Route index element={<Home />} />
            <Route path="destinations" element={<HomeBlog />} />
            <Route path="explore" element={<HomeBlog />} />
            <Route path="guides" element={<div className="px-6 max-w-4xl mx-auto pt-4"><HotelItinerary /></div>} />
            <Route path="hotel/:id" element={<HotelItinerary />} />
            <Route path="travelogue/:id" element={<HotelItinerary />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="bucket-list" element={<BucketList />} />
            <Route path="profile" element={<Profile />} />
            <Route path="login" element={<Profile />} />
            <Route path="admin" element={<ProtectedRoute><AdminPanel /></ProtectedRoute>} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}