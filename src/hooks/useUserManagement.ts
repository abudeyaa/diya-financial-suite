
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
        throw error;
      }

      setUsers(userData as AppUser[]);
    } catch (error) {
      console.error('Error fetching users:', error);
      toast({
        title: 'Error',
        description: 'Failed to fetch users. Please try again.',
        duration: 3000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const checkAdminStatus = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (user) {
        // Use maybeSingle instead of single to handle cases where the user doesn't have an app_users record
        const { data, error } = await supabase
          .from('app_users')
          .select('*')
          .eq('id', user.id)
          .maybeSingle();

        if (error) {
          throw error;
        }

        // If user exists in app_users table
        if (data) {
          setCurrentUser(data as AppUser);
          setIsAdmin(data.role === 'admin');
        } else {
          // User exists in auth but not in app_users table
          // This might happen if the trigger didn't work properly
          console.log('User found in auth but not in app_users table');
          
          // Create a temporary user object
          const tempUser: AppUser = {
            id: user.id,
            email: user.email || '',
            display_name: user.user_metadata?.full_name || user.user_metadata?.display_name || null,
            role: 'user', // Default to user role
            created_at: null,
            updated_at: null
          };
          
          setCurrentUser(tempUser);
          setIsAdmin(user.email === 'Abu.deyaa2019@gmail.com'); // Set as admin if it's the special email
          
          // Attempt to insert the user into app_users table
          const { error: insertError } = await supabase
            .from('app_users')
            .insert({
              id: user.id,
              email: user.email,
              display_name: user.user_metadata?.full_name || user.user_metadata?.display_name || user.email,
              role: user.email === 'Abu.deyaa2019@gmail.com' ? 'admin' : 'user'
            });
            
          if (insertError) {
            console.error('Error creating user record:', insertError);
          } else {
            // Refresh users list if we're an admin
            if (user.email === 'Abu.deyaa2019@gmail.com') {
              fetchUsers();
            }
          }
        }
      } else {
        // No user logged in
        setIsAdmin(false);
        setCurrentUser(null);
      }
    } catch (error) {
      console.error('Error checking admin status:', error);
      setIsLoading(false);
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

      // The trigger will automatically add the user to app_users table
      // But we need to update the role if it's different from the default
      if (role === 'admin') {
        const { error: updateError } = await supabase
          .from('app_users')
          .update({ role: 'admin' })
          .eq('id', data.user.id);
        
        if (updateError) throw updateError;
      }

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
      
      await fetchUsers();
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

  useEffect(() => {
    checkAdminStatus();
  }, []);

  useEffect(() => {
    if (isAdmin) {
      fetchUsers();
    }
  }, [isAdmin]);

  return {
    users,
    isLoading,
    isAdmin,
    currentUser,
    fetchUsers,
    createUser,
    updateUser,
    deleteUser
  };
};
