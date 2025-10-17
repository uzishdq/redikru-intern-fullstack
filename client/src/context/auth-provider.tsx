import React, { useState, useEffect } from "react";
import { AuthContext, type DecodedToken } from "./auth-context";
import { jwtDecode } from "jwt-decode";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // ✅ Cek token saat load awal
  useEffect(() => {
    const storedToken = localStorage.getItem("accessToken");
    if (storedToken && !isTokenExpired(storedToken)) {
      setToken(storedToken);
      setIsAuthenticated(true);
    } else {
      localStorage.removeItem("accessToken");
    }
    setLoading(false);
  }, []);

  const login = (newToken: string) => {
    localStorage.setItem("accessToken", newToken);
    setToken(newToken);
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem("accessToken");
    setToken(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, loading, login, logout, token }}
    >
      {children}
    </AuthContext.Provider>
  );
};

function isTokenExpired(token: string): boolean {
  try {
    const decoded = jwtDecode<DecodedToken>(token);
    const now = Date.now() / 1000; // waktu sekarang dalam detik
    return decoded.exp < now; // true kalau sudah kadaluarsa
  } catch {
    return true; // kalau token tidak valid
  }
}
