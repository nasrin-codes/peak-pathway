import { Outlet } from 'react-router-dom';
import Navbar from '../Components/Navbar.jsx';
import Breadcrumb from '../Components/Breadcrumb.jsx';

export default function MainLayout({ children }) {
    return (
        <>
            <Navbar />
            {/* This pt-[72px] fixes your screenshot where admin was half under navbar */}
            <div className="pt-[72px] min-h-screen bg-[#fcf8f3]">
                <Breadcrumb />
                {children ? children : <Outlet />}
            </div>
        </>
    );
}