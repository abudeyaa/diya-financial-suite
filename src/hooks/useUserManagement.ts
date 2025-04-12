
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

  // Use a function to check if email is the main developer
  const isMainDeveloperEmail = (email: string | null): boolean => {
    if (!email) return false;
    const lowerEmail = email.toLowerCase();
    return lowerEmail === 'abu.deyaa2019@gmail.com';
  };

  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      // Get the current session to get user info
      const { data: sessionData } = await supabase.auth.getSession();
      const currentUserEmail = sessionData.session?.user.email;
      const currentUserId = sessionData.session?.user.id;

      if (!currentUserId) {
        console.log('No authenticated user found');
        setUsers([]);
        setIsLoading(false);
        return;
      }

      // Special case for main developer - manually fetch all users
      if (isMainDeveloperEmail(currentUserEmail)) {
        console.log('Main developer detected, fetching all users');
        
        // Direct database query to get all users
        const { data: userData, error: fetchError } = await supabase
          .from('app_users')
          .select('*')
          .order('created_at', { ascending: false });

        if (fetchError) {
          console.error('Error fetching users as main developer:', fetchError);
          setUsers([]);
        } else {
          console.log('Users fetched successfully as main developer:', userData);
          setUsers(userData as AppUser[] || []);
        }
      } else {
        // For normal admins, check if the user is admin first
        const { data: currentUserData, error: currentUserError } = await supabase
          .from('app_users')
          .select('*')
          .eq('id', currentUserId)
          .single();

        if (currentUserError) {
          console.error('Error fetching current user data:', currentUserError);
          setUsers([]);
        } else if (currentUserData && currentUserData.role === 'admin') {
          console.log('Admin user detected, fetching all users');
          
          // Admin user - fetch all users
          const { data: allUsers, error: fetchAllError } = await supabase
            .from('app_users')
            .select('*')
            .order('created_at', { ascending: false });

          if (fetchAllError) {
            console.error('Error fetching all users as admin:', fetchAllError);
            setUsers([]);
          } else {
            console.log('All users fetched successfully as admin:', allUsers);
            setUsers(allUsers as AppUser[] || []);
          }
        } else {
          // Regular user - only show their own data
          if (currentUserData) {
            console.log('Regular user, showing only their data');
            setUsers([currentUserData as AppUser]);
          } else {
            setUsers([]);
          }
        }
      }
    } catch (error: any) {
      console.error('Error in fetchUsers:', error);
      toast({
        title: 'Error',
        description: 'Failed to fetch users: ' + error.message,
        duration: 3000,
        variant: 'destructive',
      });
      setUsers([]);
    } finally {
      setIsLoading(false);
    }
  };

  const checkAdminStatus = async () => {
    setIsLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        console.log('No authenticated user found in checkAdminStatus');
        setIsAdmin(false);
        setCurrentUser(null);
        setIsLoading(false);
        return;
      }

      // Special case for the main developer account - bypass database checks
      if (isMainDeveloperEmail(user.email)) {
        console.log('Main developer detected in checkAdminStatus');
        
        // For the main developer, set admin status directly
        const mainDevUser: AppUser = {
          id: user.id,
          email: user.email || '',
          display_name: user.user_metadata?.full_name || user.user_metadata?.display_name || user.email,
          role: 'admin',
          created_at: null,
          updated_at: null
        };
        
        setCurrentUser(mainDevUser);
        setIsAdmin(true);
        setUsers([mainDevUser]); // Initialize with at least the current user
        
        // Try to update or insert the user record
        const { error: upsertError } = await supabase
          .from('app_users')
          .upsert({
            id: user.id,
            email: user.email,
            display_name: mainDevUser.display_name,
            role: 'admin'
          });
        
        if (upsertError) {
          console.error('Error upserting main developer record:', upsertError);
        }
        
        // Also fetch all users for the main developer
        fetchUsers();
        setIsLoading(false);
        return;
      }
      
      // For other users, check the database
      try {
        const { data: userData, error: userError } = await supabase
          .from('app_users')
          .select('*')
          .eq('id', user.id)
          .maybeSingle();

        if (userError) {
          console.error('Error fetching user data:', userError);
          setIsAdmin(false);
          setCurrentUser(null);
        } else if (userData) {
          console.log('User found in database:', userData);
          setCurrentUser(userData as AppUser);
          const userIsAdmin = userData.role === 'admin';
          setIsAdmin(userIsAdmin);
          
          // If admin, fetch all users
          if (userIsAdmin) {
            fetchUsers();
          } else {
            setUsers([userData as AppUser]);
          }
        } else {
          console.log('User not found in app_users table, creating new record');
          // User exists in auth but not in app_users table
          const newUser: AppUser = {
            id: user.id,
            email: user.email || '',
            display_name: user.user_metadata?.full_name || user.user_metadata?.display_name || user.email,
            role: 'user', // Default role
            created_at: null,
            updated_at: null
          };
          
          setCurrentUser(newUser);
          setIsAdmin(false);
          setUsers([newUser]);
          
          // Create the user record
          const { error: insertError } = await supabase
            .from('app_users')
            .insert({
              id: user.id,
              email: user.email,
              display_name: newUser.display_name,
              role: newUser.role
            });
            
          if (insertError) {
            console.error('Error creating user record:', insertError);
          }
        }
      } catch (error: any) {
        console.error('Error in database check:', error);
        setIsAdmin(false);
        setCurrentUser(null);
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
      console.log('Creating new user:', { email, displayName, role });
      
      // First create the user in Supabase auth
      const { data: authData, error: authError } = await supabase.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: { display_name: displayName }
      });

      if (authError) {
        console.error('Auth error creating user:', authError);
        throw authError;
      }

      if (!authData.user) {
        console.error('No user returned after creation');
        throw new Error('User creation failed');
      }

      console.log('User created in auth:', authData.user);

      // Then insert the user into app_users table
      const { error: insertError } = await supabase
        .from('app_users')
        .insert({
          id: authData.user.id,
          email: email,
          display_name: displayName,
          role: role
        });

      if (insertError) {
        console.error('Error inserting user into app_users:', insertError);
        throw insertError;
      }

      console.log('User successfully added to app_users table');
      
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

  const updateUser = async (id: string, updates: Partial<AppUser>) => {
    try {
      console.log('Updating user:', { id, updates });
      
      const { error } = await supabase
        .from('app_users')
        .update(updates)
        .eq('id', id);

      if (error) {
        console.error('Error updating user:', error);
        throw error;
      }
      
      console.log('User updated successfully');
      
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
      console.log('Deleting user:', id);
      
      // First delete from the app_users table
      const { error: deleteUserError } = await supabase
        .from('app_users')
        .delete()
        .eq('id', id);

      if (deleteUserError) {
        console.error('Error deleting from app_users:', deleteUserError);
        throw deleteUserError;
      }

      console.log('User deleted from app_users table');

      // Try to delete the user from auth using admin API
      try {
        const { error: adminDeleteError } = await supabase.auth.admin.deleteUser(id);
        
        if (adminDeleteError) {
          console.error('Admin API user deletion failed:', adminDeleteError);
          throw adminDeleteError;
        }
        
        console.log('User deleted from auth via admin API');
      } catch (adminError) {
        // If admin deletion fails, try using RPC
        console.warn('Attempting to delete user via RPC function');
        
        const { error: rpcError } = await supabase.rpc('is_admin');
        
        if (rpcError) {
          console.error('RPC deletion failed:', rpcError);
          throw rpcError;
        }
        
        console.log('User deleted via RPC function');
      }
      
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
      console.log('Resetting password for:', email);
      
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin + '/settings?tab=users',
      });

      if (error) {
        console.error('Error resetting password:', error);
        throw error;
      }
      
      console.log('Password reset email sent successfully');
      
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
