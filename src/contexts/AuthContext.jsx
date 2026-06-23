import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

const DEMO_USERS = [
  { id: 1, name: "Alex Guest", email: "guest@junctionhotel.com", role: "guest" },
  { id: 2, name: "Maria Staff", email: "staff@junctionhotel.com", role: "staff" },
  { id: 3, name: "James Admin", email: "admin@junctionhotel.com", role: "admin" },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(DEMO_USERS[0]);

  return (
    <AuthContext.Provider value={{
      user,
      setUser,
      isStaff: user?.role === "staff" || user?.role === "admin",
      isAdmin: user?.role === "admin",
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export { DEMO_USERS };
