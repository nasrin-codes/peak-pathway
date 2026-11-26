import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children }) {
    const isAuthed = localStorage.getItem('peak_admin') === 'yes';

    if (!isAuthed) {
        return <Navigate to="/login" replace />;
    }

    return children;
}