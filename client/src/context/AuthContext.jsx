import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";
import { disconnectSocket } from "../sockets/socket";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("forum_user") || "null"));
  const [loading, setLoading] = useState(false);

  const saveAuth = (data) => {
    localStorage.setItem("forum_token", data.token);
    localStorage.setItem("forum_user", JSON.stringify(data.user));
    setUser(data.user);
  };

  const register = async (payload) => { setLoading(true); try { const { data } = await api.post("/auth/register", payload); saveAuth(data); return data; } finally { setLoading(false); } };
  const login = async (payload) => { setLoading(true); try { const { data } = await api.post("/auth/login", payload); saveAuth(data); return data; } finally { setLoading(false); } };
  const logout = () => { localStorage.removeItem("forum_token"); localStorage.removeItem("forum_user"); disconnectSocket(); setUser(null); };
  const refreshMe = async () => { const { data } = await api.get("/auth/me"); setUser(data); localStorage.setItem("forum_user", JSON.stringify(data)); };

  useEffect(() => { if (localStorage.getItem("forum_token")) refreshMe().catch(logout); }, []);
  return <AuthContext.Provider value={{ user, loading, register, login, logout, refreshMe, setUser }}>{children}</AuthContext.Provider>;
}
