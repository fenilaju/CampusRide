import { createContext, useContext, useState } from "react";
import { saveAuth, getAuth, clearAuth } from "../utils/authStorage";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Restore authentication immediately when the app starts
  const [user, setUser] = useState(() => {
    try {
      return getAuth();
    } catch (error) {
      console.error("Failed to restore authentication:", error);
      return null;
    }
  });

  const [loading, setLoading] = useState(false);

  const login = (userData) => {
    saveAuth(userData);
    setUser(userData);
  };

  const logout = () => {
    clearAuth();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);