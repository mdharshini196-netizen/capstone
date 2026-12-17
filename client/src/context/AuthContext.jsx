import { createContext, useContext, useState } from 'react';
import { request } from '../api.js';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

const read = (key) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

export function AuthProvider({ children }) {
  const [token, setToken] = useState(read('wsp_token'));
  const [admin, setAdmin] = useState(() => {
    try {
      return JSON.parse(read('wsp_admin'));
    } catch {
      return null;
    }
  });

  async function login(email, password) {
    const data = await request('/auth/login', { method: 'POST', body: { email, password } });
    try {
      localStorage.setItem('wsp_token', data.token);
      localStorage.setItem('wsp_admin', JSON.stringify(data.admin));
    } catch {}
    setToken(data.token);
    setAdmin(data.admin);
  }

  function logout() {
    try {
      localStorage.removeItem('wsp_token');
      localStorage.removeItem('wsp_admin');
    } catch {}
    setToken(null);
    setAdmin(null);
  }

  return <AuthContext.Provider value={{ token, admin, login, logout }}>{children}</AuthContext.Provider>;
}
