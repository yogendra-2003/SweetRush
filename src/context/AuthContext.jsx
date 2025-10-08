import React, { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Hardcoded sample user
  const sampleUser = {
    username: "demo@sweet.com",
    password: "12345",
    name: "Demo User",
  };

  const [user, setUser] = useState(null);

  const login = (username, password) => {
    if (username === sampleUser.username && password === sampleUser.password) {
      setUser(sampleUser);
      return true;
    } else {
      return false;
    }
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
