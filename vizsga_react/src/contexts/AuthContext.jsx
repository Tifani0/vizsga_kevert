import { createContext, useState, useContext, useEffect } from "react";
import * as authService from "../services/authService";

// 1. Context létrehozása
const AuthContext = createContext();

// 2. Provider komponens
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Alkalmazás indulásakor ellenőrizzük, van-e mentett token
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");

    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }

    setLoading(false);
  }, []);

  // Login függvény
  const login = async (email, password) => {
    try {
      const { user, token } = await authService.login(email, password);

      // Token és user mentése
      setToken(token);
      setUser(user);
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      return { success: true };
    } catch (error) {
      console.error("Login hiba:", error);
      throw error;
    }
  };

      // Register függvény
      const register = async (name, email, phonenumber, password) => {
    try {
      const result = await authService.register(name, email, phonenumber, password);
      return result;
    } catch (error) {
      console.error("Regisztráció hiba:", error);
      throw error;
    }
  };

  // Logout függvény
  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error("Logout hiba:", error);
    } finally {
      // Token és user törlése
      setToken(null);
      setUser(null);
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
  };

  const value = {
    user,
    token,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!token,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// 3. Custom hook a Context használatához
export function useAuth() {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}