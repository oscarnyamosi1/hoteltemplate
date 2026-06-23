import { createContext, useContext, useState, ReactNode } from "react";

type UserRole = "guest" | "staff" | "admin";

interface User {
  id: number;
  email: string;
  name: string;
  role: UserRole;
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  switchRole: (role: UserRole | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const switchRole = (role: UserRole | null) => {
    if (!role) {
      setUser(null);
      return;
    }
    setUser({
      id: 1,
      email: `${role}@junctionhotel.com`,
      name: role === "admin" ? "Admin User" : role === "staff" ? "Staff User" : "Guest User",
      role,
      createdAt: new Date().toISOString(),
    });
  };

  return (
    <AuthContext.Provider value={{ user, setUser, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
