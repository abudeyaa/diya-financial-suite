
import { useState } from 'react';
import { UserRole } from '@/types/roleManagement';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { isMainDeveloperEmail, checkIsAdmin } from '@/utils/adminUtils';

export const useUserRoles = () => {
  const [userRoles, setUserRoles] = useState<UserRole[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const fetchUserRoles = async () => {
    try {
      setIsLoading(true);
      
      const { data: { session } } = await supabase.auth.getSession();
      const isMD = isMainDeveloperEmail(session?.user?.email);
      
      if (!isMD) {
        const isUserAdmin = await checkIsAdmin();
        if (!isUserAdmin) {
          setUserRoles([]);
          setIsLoading(false);
          return;
        }
      }
      
      const { data, error } = await supabase
        .from('user_roles')
        .select(`
          *,
          role:roles(*)
        `);
        
      if (error) {
        throw error;
      }
      
      setUserRoles(data || []);
    } catch (error: any) {
      console.error('Error fetching user roles:', error);
      toast({
        title: 'Error',
        description: 'Failed to fetch user roles: ' + error.message,
        variant: 'destructive',
      });
      setUserRoles([]);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const assignRoleToUser = async (userId: string, roleId: string) => {
    try {
      const { error } = await supabase
        .from('user_roles')
        .insert({ user_id: userId, role_id: roleId });
        
      if (error) {
        throw error;
      }
      
      toast({
        title: 'Success',
        description: 'Role assigned to user successfully',
      });
      
      await fetchUserRoles();
      return true;
    } catch (error: any) {
      console.error('Error assigning role to user:', error);
      toast({
        title: 'Error',
        description: 'Failed to assign role: ' + error.message,
        variant: 'destructive',
      });
      throw error;
    }
  };

  const removeRoleFromUser = async (userRoleId: string) => {
    try {
      const { error } = await supabase
        .from('user_roles')
        .delete()
        .eq('id', userRoleId);
        
      if (error) {
        throw error;
      }
      
      toast({
        title: 'Success',
        description: 'Role removed from user successfully',
      });
      
      await fetchUserRoles();
      return true;
    } catch (error: any) {
      console.error('Error removing role from user:', error);
      toast({
        title: 'Error',
        description: 'Failed to remove role: ' + error.message,
        variant: 'destructive',
      });
      throw error;
    }
  };

  return {
    userRoles,
    isLoading,
    fetchUserRoles,
    assignRoleToUser,
    removeRoleFromUser
  };
};
