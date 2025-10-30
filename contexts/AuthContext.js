import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedUser = localStorage.getItem('tiktok_user');
      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch (error) {
          console.error('Error parsing stored user:', error);
        }
      }
    }
    setLoading(false);
  }, []);

  const signInWithGoogle = async () => {
    const mockUser = {
      uid: `user_${Date.now()}`,
      displayName: 'Demo User',
      email: 'demo@tiktok.com',
      photoURL: 'https://i.pravatar.cc/150?img=12',
    };
    
    if (typeof window !== 'undefined') {
      localStorage.setItem('tiktok_user', JSON.stringify(mockUser));
    }
    setUser(mockUser);
    return mockUser;
  };

  const signOut = async () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('tiktok_user');
    }
    setUser(null);
  };

  const value = {
    user,
    loading,
    signInWithGoogle,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
