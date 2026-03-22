import {
  getCurrentUser,
  saveUser,
  setCurrentUser,
  validateUser,
} from "@/utils/storage";
import { useCallback, useState } from "react";

export function useAuth() {
  const [currentUser, setUser] = useState<{ email: string } | null>(() =>
    getCurrentUser(),
  );

  const login = useCallback((email: string, password: string): boolean => {
    if (validateUser(email, password)) {
      const user = { email };
      setCurrentUser(user);
      setUser(user);
      return true;
    }
    return false;
  }, []);

  const register = useCallback((email: string, password: string): boolean => {
    return saveUser({ email, password });
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
    setUser(null);
  }, []);

  return { currentUser, login, register, logout };
}
