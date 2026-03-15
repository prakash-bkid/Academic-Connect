import { useState, useEffect } from 'react';
import { MOCK_USERS, User } from '@/lib/mock-data';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('skydo_auth');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setUser(parsed.user);
      } catch (e) {
        localStorage.removeItem('skydo_auth');
      }
    }
    setIsLoading(false);
  }, []);

  const login = (username: string, pass: string) => {
    // In a real app, this would be an API call
    // For prototype, we mock check
    const mockUser = MOCK_USERS[username];
    if (mockUser) {
      // Ignore password for prototype ease, or check specific ones
      const authData = { user: mockUser, token: 'mock-token-123' };
      localStorage.setItem('skydo_auth', JSON.stringify(authData));
      setUser(mockUser);
      return { success: true, role: mockUser.role };
    }
    return { success: false, message: 'Invalid credentials' };
  };

  const logout = () => {
    localStorage.removeItem('skydo_auth');
    setUser(null);
  };

  return { user, isLoading, login, logout };
}
