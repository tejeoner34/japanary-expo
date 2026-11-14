import { createContext, ReactNode, useEffect, useState } from 'react';
import { auth, onAuthStateChanged } from '../config/firebase';
import { User } from 'firebase/auth';

interface AuthProviderProps {
  children: ReactNode;
}

export interface AuthContextType {
  userData: undefined | User;
  isUserLogged: boolean;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthContextProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [isUserLogged, setIsUserLogged] = useState(false);
  const [userData, setUserData] = useState<undefined | User>(undefined);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUserData(user ?? undefined);
      setIsUserLogged(!!user);
    });
    return unsubscribe;
  }, []);

  const contextValue = {
    userData,
    isUserLogged,
  };

  return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>;
};