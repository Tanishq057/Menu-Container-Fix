import { useState, useEffect, useCallback } from 'react';
import { User, MOCK_USERS } from '@/lib/index';

/**
 * JD Chase Authentication Hook
 * Manages user session, profile data, and simulated auth actions for the 2026 platform.
 */
export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  /**
   * Initialize authentication state
   * In a real Supabase implementation, this would use supabase.auth.getSession()
   */
  useEffect(() => {
    const initializeSession = () => {
      try {
        const storedSession = localStorage.getItem('said_matter_session');
        
        if (storedSession) {
          setUser(JSON.parse(storedSession));
        } else {
          // For demonstration purposes, we default to the first mock user (Sarah Chen)
          // This ensures the UI is populated with 'logged-in' state immediately for the demo.
          const defaultDemoUser = MOCK_USERS[0];
          setUser(defaultDemoUser);
          localStorage.setItem('said_matter_session', JSON.stringify(defaultDemoUser));
        }
      } catch (error) {
        console.error('JD Chase Auth: Failed to restore session', error);
      } finally {
        // Remove loading delay to prevent authentication flash
        setIsLoading(false);
      }
    };

    initializeSession();
  }, []);

  /**
   * Login with a specific user profile (Simulated)
   */
  const login = useCallback(async (userData: User) => {
    setIsLoading(true);
    // Simulate network latency for authentic feel
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    setUser(userData);
    localStorage.setItem('said_matter_session', JSON.stringify(userData));
    setIsLoading(false);
  }, []);

  /**
   * Logout and clear local session
   */
  const logout = useCallback(async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    setUser(null);
    localStorage.removeItem('said_matter_session');
    setIsLoading(false);
  }, []);

  /**
   * Update the current user's profile details
   * Used for profile management features
   */
  const updateProfile = useCallback(async (updates: Partial<User>) => {
    // Simulate API call for updating profile
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    setUser((prevUser) => {
      if (!prevUser) return null;
      const updatedUser = { ...prevUser, ...updates };
      localStorage.setItem('said_matter_session', JSON.stringify(updatedUser));
      return updatedUser;
    });
  }, []);

  /**
   * Utility to check if the current user owns a specific item (Post/Tool)
   */
  const isOwner = useCallback((resourceUserId: string) => {
    return user?.id === resourceUserId;
  }, [user]);

  return {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
    updateProfile,
    isOwner,
    // Metadata for the current year context
    platformVersion: '2026.2.6-stable',
  };
};
