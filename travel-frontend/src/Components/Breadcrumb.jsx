import { Link, useLocation } from 'react-router-dom';

const pathNames = {
    '': 'Dashboard',
    'explore': 'Explore',
    'travelogue': 'Travelogue',
    'bucket': 'BucketList',
    'hotel': 'Stay Details',
    'admin': 'Admin Panel',
    'our-story': 'Our Story',
    'connect': "Let's Connect",
};

export default function Breadcrumb() {
    const location = useLocation();
    const paths = location.pathname.split('/').filter(Boolean);

    if (paths.length === 0) return null;
    if (paths[0] === 'admin' || paths[0] === 'login') return null;

    return (
        <div className="max-w-[1280px] mx-auto px-6 py-3 flex items-center gap-2 text-[12px] bg-[#fcf8f3] border-b border-stone-100">
            <Link to="/" className="text-stone-400 hover:text-stone-900 flex items-center gap-1">
                Home
            </Link>
            {paths.map((path, idx) => {
                const to = '/' + paths.slice(0, idx + 1).join('/');
                const isLast = idx === paths.length - 1;
                const label = pathNames[path] || decodeURIComponent(path).replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

                return (
                    <span key={to} className="flex items-center gap-2">
                        <span className="text-stone-300">/</span>
                        {isLast ? (
                            <span className="font-semibold text-stone-900 capitalize">{label}</span>
                        ) : (
                            <Link to={to} className="text-stone-500 hover:text-stone-900 capitalize">{label}</Link>
                        )}
                    </span>
                );
            })}
        </div>
    );
}