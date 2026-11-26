// AuthContext.jsx - FINAL - Place: src/Context/AuthContext.jsx
import { createContext, useContext, useState } from 'react';
const AuthContext = createContext();
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { const s = localStorage.getItem('peak_user'); return s ? JSON.parse(s) : null; } catch { return null; }
  });
  const login = (u) => { setUser(u); localStorage.setItem('peak_user', JSON.stringify(u)); };
  const logout = () => { setUser(null); localStorage.removeItem('peak_user'); localStorage.removeItem('peak_admin'); localStorage.removeItem('peak_user_admin_backup'); };
  const isLoggedIn = !!user;
  return <AuthContext.Provider value={{ user, isLoggedIn, login, logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);