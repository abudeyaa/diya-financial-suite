
import { useState } from 'react';
import { RolePermission } from '@/types/roleManagement';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { isMainDeveloperEmail, checkIsAdmin } from '@/utils/adminUtils';

export const useRolePermissions = () => {
  const [rolePermissions, setRolePermissions] = useState<RolePermission[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const fetchRolePermissions = async (roleId?: string) => {
    try {
      setIsLoading(true);
      
      const { data: { session } } = await supabase.auth.getSession();
      const isMD = isMainDeveloperEmail(session?.user?.email);
      
      if (!isMD) {
        const isUserAdmin = await checkIsAdmin();
        if (!isUserAdmin) {
          setRolePermissions([]);
          setIsLoading(false);
          return;
        }
      }
      
      let query = supabase
        .from('role_permissions')
        .select(`
          *,
          permission:permissions(*)
        `);
        
      if (roleId) {
        query = query.eq('role_id', roleId);
      }
      
      const { data, error } = await query;
        
      if (error) {
        throw error;
      }
      
      setRolePermissions(data || []);
    } catch (error: any) {
      console.error('Error fetching role permissions:', error);
      toast({
        title: 'Error',
        description: 'Failed to fetch role permissions: ' + error.message,
        variant: 'destructive',
      });
      setRolePermissions([]);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const assignPermissionToRole = async (roleId: string, permissionId: string) => {
    try {
      const { error } = await supabase
        .from('role_permissions')
        .insert({ role_id: roleId, permission_id: permissionId });
        
      if (error) {
        throw error;
      }
      
      toast({
        title: 'Success',
        description: 'Permission assigned to role successfully',
      });
      
      await fetchRolePermissions(roleId);
      return true;
    } catch (error: any) {
      console.error('Error assigning permission to role:', error);
      toast({
        title: 'Error',
        description: 'Failed to assign permission: ' + error.message,
        variant: 'destructive',
      });
      throw error;
    }
  };

  const removePermissionFromRole = async (rolePermissionId: string, roleId?: string) => {
    try {
      const { error } = await supabase
        .from('role_permissions')
        .delete()
        .eq('id', rolePermissionId);
        
      if (error) {
        throw error;
      }
      
      toast({
        title: 'Success',
        description: 'Permission removed from role successfully',
      });
      
      await fetchRolePermissions(roleId);
      return true;
    } catch (error: any) {
      console.error('Error removing permission from role:', error);
      toast({
        title: 'Error',
        description: 'Failed to remove permission: ' + error.message,
        variant: 'destructive',
      });
      throw error;
    }
  };

  return {
    rolePermissions,
    isLoading,
    fetchRolePermissions,
    assignPermissionToRole,
    removePermissionFromRole
  };
};
