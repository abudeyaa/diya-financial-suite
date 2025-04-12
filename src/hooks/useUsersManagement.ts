
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

export interface UserData {
  id: string;
  email: string;
  display_name: string | null;
  role: 'admin' | 'user';
  created_at: string | null;
  updated_at: string | null;
}

export const useUsersManagement = () => {
  const [users, setUsers] = useState<UserData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { user: currentUser, isAdmin, isMainDeveloper } = useAuth();
  const { toast } = useToast();

  const fetchUsers = async () => {
    if (!currentUser) return;
    
    try {
      setIsLoading(true);
      
      // Only admins and main developer can fetch all users
      if (!isAdmin && !isMainDeveloper) {
        // Convert AuthUser to UserData by adding the missing fields
        setUsers(currentUser ? [{
          id: currentUser.id,
          email: currentUser.email,
          display_name: currentUser.display_name,
          role: currentUser.role,
          created_at: null,
          updated_at: null
        }] : []);
        return;
      }
      
      const { data, error } = await supabase
        .from('app_users')
        .select('*')
        .order('created_at', { ascending: false });
        
      if (error) {
        throw error;
      }
      
      setUsers(data as UserData[]);
    } catch (error: any) {
      console.error('Error fetching users:', error);
      toast({
        title: 'Error',
        description: 'Failed to fetch users: ' + error.message,
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const createUser = async (email: string, password: string, displayName: string, role: 'admin' | 'user') => {
    try {
      console.log('Creating new user:', { email, displayName, role });
      
      // Use regular signup
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { display_name: displayName }
        }
      });

      if (error) {
        throw error;
      }

      if (!data.user) {
        throw new Error('User creation failed');
      }

      // Insert the user into app_users table
      const { error: insertError } = await supabase
        .from('app_users')
        .insert({
          id: data.user.id,
          email: email,
          display_name: displayName,
          role: role
        });

      if (insertError) {
        throw insertError;
      }
      
      // Refresh the user list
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

  const updateUser = async (id: string, updates: { display_name?: string; role?: 'admin' | 'user' }) => {
    try {
      const { error } = await supabase
        .from('app_users')
        .update(updates)
        .eq('id', id);

      if (error) {
        throw error;
      }
      
      // Refresh the user list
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
      // Delete from app_users
      const { error } = await supabase
        .from('app_users')
        .delete()
        .eq('id', id);

      if (error) {
        throw error;
      }
      
      // Call edge function to delete the auth user
      try {
        const { error: functionError } = await supabase.functions.invoke('delete_user', {
          body: { user_id: id }
        });
        
        if (functionError) {
          console.error('Could not delete auth user:', functionError);
        }
      } catch (e) {
        console.log('Could not delete auth user, may require manual cleanup:', e);
      }
      
      // Refresh the user list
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

  const resetPassword = async (email: string) => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin + '/settings?tab=users',
      });

      if (error) {
        throw error;
      }
      
      return { success: true };
    } catch (error: any) {
      console.error('Error resetting password:', error);
      return { 
        success: false, 
        error: error.message || 'Failed to reset password' 
      };
    }
  };

  return {
    users,
    isLoading,
    fetchUsers,
    createUser,
    updateUser,
    deleteUser,
    resetPassword
  };
};
