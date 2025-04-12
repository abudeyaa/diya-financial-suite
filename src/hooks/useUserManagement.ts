
import { useState, useEffect } from 'react';
import { useToast } from '@/components/ui/use-toast';
import { supabase } from '@/integrations/supabase/client';

export type UserRole = 'admin' | 'user';

export interface AppUser {
  id: string;
  email: string;
  display_name: string | null;
  role: UserRole;
  created_at: string | null;
  updated_at: string | null;
}

export const useUserManagement = () => {
  const [users, setUsers] = useState<AppUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [currentUser, setCurrentUser] = useState<AppUser | null>(null);
  const { toast } = useToast();

  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      const { data: userData, error } = await supabase
        .from('app_users')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching users:', error);
        throw error;
      }

      setUsers(userData as AppUser[]);
    } catch (error: any) {
      console.error('Error fetching users:', error);
      toast({
        title: 'Error',
        description: 'Failed to fetch users: ' + error.message,
        duration: 3000,
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const checkAdminStatus = async () => {
    setIsLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        setIsAdmin(false);
        setCurrentUser(null);
        setIsLoading(false);
        return;
      }

      // Special case for the main developer account
      const isMainDeveloper = user.email === 'Abu.deyaa2019@gmail.com' || 
                             user.email === 'abu.deyaa2019@gmail.com';
      
      if (isMainDeveloper) {
        // For the main developer, set admin status directly without checking database
        const tempUser: AppUser = {
          id: user.id,
          email: user.email || '',
          display_name: user.user_metadata?.full_name || user.user_metadata?.display_name || user.email,
          role: 'admin',
          created_at: null,
          updated_at: null
        };
        
        setCurrentUser(tempUser);
        setIsAdmin(true);
        
        // Fetch all users for the admin
        await fetchUsers();
        
        // Try to update or insert the user record in app_users table
        const { error: upsertError } = await supabase
          .from('app_users')
          .upsert({
            id: user.id,
            email: user.email,
            display_name: tempUser.display_name,
            role: 'admin'
          });
          
        if (upsertError) {
          console.error('Error updating admin user record:', upsertError);
        }
        
        setIsLoading(false);
        return;
      }
      
      // For other users, check the database
      try {
        // Get user info from app_users table
        const { data, error } = await supabase
          .from('app_users')
          .select('*')
          .eq('id', user.id)
          .maybeSingle();

        if (error) {
          console.error('Error fetching user from app_users:', error);
          throw error;
        }

        // If user exists in app_users table
        if (data) {
          setCurrentUser(data as AppUser);
          const isUserAdmin = data.role === 'admin';
          setIsAdmin(isUserAdmin);
          
          // If user is admin, fetch all users
          if (isUserAdmin) {
            await fetchUsers();
          }
        } else {
          // User exists in auth but not in app_users table
          console.log('User found in auth but not in app_users table:', user.email);
          
          // Create a temporary user object
          const tempUser: AppUser = {
            id: user.id,
            email: user.email || '',
            display_name: user.user_metadata?.full_name || user.user_metadata?.display_name || user.email,
            role: 'user', // Default role
            created_at: null,
            updated_at: null
          };
          
          setCurrentUser(tempUser);
          setIsAdmin(false);
          
          // Attempt to insert the user into app_users table
          const { error: insertError } = await supabase
            .from('app_users')
            .insert({
              id: user.id,
              email: user.email,
              display_name: tempUser.display_name,
              role: tempUser.role
            });
            
          if (insertError) {
            console.error('Error creating user record:', insertError);
          }
        }
      } catch (error) {
        console.error('Error checking user status:', error);
        setIsAdmin(false);
      }
    } catch (error: any) {
      console.error('Error checking admin status:', error);
      toast({
        title: 'Error',
        description: 'Failed to check admin status: ' + error.message,
        duration: 3000,
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const createUser = async (email: string, password: string, displayName: string, role: UserRole) => {
    try {
      // Admin creates a user through Supabase auth
      const { data, error } = await supabase.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: { display_name: displayName }
      });

      if (error) throw error;

      // If user creation was successful, refresh the user list
      await fetchUsers();
      
      return { success: true };
    } catch (error: any) {
      console.error('Error creating user:', error);
      return { 
        success: false, 
        error: error.message || 'Failed to create user' 
      };
    }
  };

  const updateUser = async (id: string, updates: Partial<AppUser>) => {
    try {
      const { error } = await supabase
        .from('app_users')
        .update(updates)
        .eq('id', id);

      if (error) throw error;
      
      // Refresh the user list
      await fetchUsers();
      
      // If current user was updated, refresh current user data
      if (currentUser && id === currentUser.id) {
        checkAdminStatus();
      }
      
      return { success: true };
    } catch (error: any) {
      console.error('Error updating user:', error);
      return { 
        success: false, 
        error: error.message || 'Failed to update user' 
      };
    }
  };

  const deleteUser = async (id: string) => {
    try {
      // Delete the user from auth (will cascade to app_users due to FK)
      const { error } = await supabase.auth.admin.deleteUser(id);

      if (error) throw error;
      
      await fetchUsers();
      return { success: true };
    } catch (error: any) {
      console.error('Error deleting user:', error);
      return { 
        success: false, 
        error: error.message || 'Failed to delete user' 
      };
    }
  };

  // Reset user password
  const resetUserPassword = async (email: string) => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin + '/settings?tab=users',
      });

      if (error) throw error;
      
      return { success: true };
    } catch (error: any) {
      console.error('Error resetting password:', error);
      return { 
        success: false, 
        error: error.message || 'Failed to reset password' 
      };
    }
  };

  useEffect(() => {
    checkAdminStatus();
  }, []);

  return {
    users,
    isLoading,
    isAdmin,
    currentUser,
    fetchUsers,
    createUser,
    updateUser,
    deleteUser,
    resetUserPassword,
    checkAdminStatus
  };
};
