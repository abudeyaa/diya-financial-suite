
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export type UserRole = 'admin' | 'user';

export interface AuthUser {
  id: string;
  email: string;
  display_name: string | null;
  role: UserRole;
  isMainDeveloper: boolean;
}

interface AuthContextType {
  user: AuthUser | null;
  isLoading: boolean;
  isAdmin: boolean;
  isMainDeveloper: boolean;
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signOut: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  // Check if email is main developer email
  const isMainDeveloperEmail = (email: string | null): boolean => {
    if (!email) return false;
    const lowerEmail = email.toLowerCase();
    return lowerEmail === 'abu.deyaa2019@gmail.com';
  };

  const refreshUser = async () => {
    try {
      setIsLoading(true);
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        setUser(null);
        return;
      }
      
      const userId = session.user.id;
      const userEmail = session.user.email;
      
      // Special case for main developer
      if (isMainDeveloperEmail(userEmail)) {
        setUser({
          id: userId,
          email: userEmail || '',
          display_name: session.user.user_metadata?.display_name || userEmail,
          role: 'admin',
          isMainDeveloper: true
        });
        return;
      }
      
      // Get user data from app_users table
      const { data: userData, error } = await supabase
        .from('app_users')
        .select('*')
        .eq('id', userId)
        .single();
        
      if (error) {
        console.error('Error fetching user data:', error);
        setUser(null);
        return;
      }
      
      setUser({
        id: userData.id,
        email: userData.email,
        display_name: userData.display_name,
        role: userData.role,
        isMainDeveloper: isMainDeveloperEmail(userData.email)
      });
      
    } catch (error: any) {
      console.error('Error refreshing user:', error);
      toast({
        title: 'Error',
        description: 'Failed to refresh user data: ' + error.message,
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Initial session check
    refreshUser();
    
    // Set up auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (session) {
          // User signed in - refresh user data
          refreshUser();
        } else {
          // User signed out
          setUser(null);
          setIsLoading(false);
        }
      }
    );
    
    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const signIn = async (email: string, password: string) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });
      
      if (error) {
        throw error;
      }
      
      return { success: true };
    } catch (error: any) {
      console.error('Error signing in:', error);
      return { 
        success: false, 
        error: error.message || 'Failed to sign in' 
      };
    }
  };

  const signOut = async () => {
    try {
      await supabase.auth.signOut();
      setUser(null);
    } catch (error: any) {
      console.error('Error signing out:', error);
      toast({
        title: 'Error',
        description: 'Failed to sign out: ' + error.message,
        variant: 'destructive',
      });
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAdmin: user?.role === 'admin',
        isMainDeveloper: user?.isMainDeveloper || false,
        signIn,
        signOut,
        refreshUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
