
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

export interface Role {
  id: string;
  name: string;
  description: string | null;
  created_at: string | null;
  updated_at: string | null;
}

export interface Permission {
  id: string;
  name: string;
  description: string | null;
  module: string;
  created_at: string | null;
  updated_at: string | null;
}

export interface UserRole {
  id: string;
  user_id: string;
  role_id: string;
  created_at: string | null;
  role?: Role; // Optional joined data
}

export interface RolePermission {
  id: string;
  role_id: string;
  permission_id: string;
  created_at: string | null;
  permission?: Permission; // Optional joined data
}

export const useRoleManagement = () => {
  const [roles, setRoles] = useState<Role[]>([]);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [userRoles, setUserRoles] = useState<UserRole[]>([]);
  const [rolePermissions, setRolePermissions] = useState<RolePermission[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const { toast } = useToast();

  const isMainDeveloperEmail = (email: string | null): boolean => {
    if (!email) return false;
    const lowerEmail = email.toLowerCase();
    return lowerEmail === 'abu.deyaa2019@gmail.com';
  };

  const checkIsAdmin = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        setIsAdmin(false);
        return false;
      }

      if (isMainDeveloperEmail(session.user.email)) {
        console.log('Main developer detected in checkIsAdmin hook');
        setIsAdmin(true);
        return true;
      }

      // Using is_admin function instead of is_user_admin_safe
      const { data, error } = await supabase.rpc('is_admin');
      
      if (error) {
        console.error('Error checking admin status:', error);
        const { data: userData, error: userError } = await supabase
          .from('app_users')
          .select('role')
          .eq('id', session.user.id)
          .maybeSingle();
        
        if (userError) {
          console.error('Fallback error checking admin status:', userError);
          setIsAdmin(false);
          return false;
        }
        
        const isUserAdmin = userData?.role === 'admin';
        setIsAdmin(isUserAdmin);
        return isUserAdmin;
      }
      
      setIsAdmin(!!data);
      return !!data;
    } catch (error: any) {
      console.error('Error in checkIsAdmin:', error);
      setIsAdmin(false);
      return false;
    }
  };

  const fetchRoles = async () => {
    try {
      setIsLoading(true);
      
      const { data: { session } } = await supabase.auth.getSession();
      const isMD = isMainDeveloperEmail(session?.user?.email);
      
      if (isMD) {
        console.log('Main developer fetching roles directly');
        
        const { data, error } = await supabase
          .from('roles')
          .select('*')
          .order('name');
          
        if (error) {
          throw error;
        }
        
        setRoles(data || []);
        return;
      }
      
      const adminCheck = await checkIsAdmin();
      
      if (!adminCheck) {
        setRoles([]);
        setIsLoading(false);
        return;
      }
      
      const { data, error } = await supabase
        .from('roles')
        .select('*')
        .order('name');
        
      if (error) {
        throw error;
      }
      
      setRoles(data || []);
    } catch (error: any) {
      console.error('Error fetching roles:', error);
      toast({
        title: 'Error',
        description: 'Failed to fetch roles: ' + error.message,
        variant: 'destructive',
      });
      setRoles([]);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const fetchPermissions = async () => {
    try {
      setIsLoading(true);
      
      const { data: { session } } = await supabase.auth.getSession();
      const isMD = isMainDeveloperEmail(session?.user?.email);
      
      if (isMD) {
        console.log('Main developer fetching permissions directly');
        
        const { data, error } = await supabase
          .from('permissions')
          .select('*')
          .order('module', { ascending: true })
          .order('name', { ascending: true });
          
        if (error) {
          throw error;
        }
        
        setPermissions(data || []);
        return;
      }
      
      const adminCheck = await checkIsAdmin();
      
      if (!adminCheck) {
        setPermissions([]);
        setIsLoading(false);
        return;
      }
      
      const { data, error } = await supabase
        .from('permissions')
        .select('*')
        .order('module', { ascending: true })
        .order('name', { ascending: true });
        
      if (error) {
        throw error;
      }
      
      setPermissions(data || []);
    } catch (error: any) {
      console.error('Error fetching permissions:', error);
      toast({
        title: 'Error',
        description: 'Failed to fetch permissions: ' + error.message,
        variant: 'destructive',
      });
      setPermissions([]);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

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

  const createRole = async (name: string, description: string | null = null) => {
    try {
      const { data, error } = await supabase
        .from('roles')
        .insert({ name, description })
        .select()
        .single();
        
      if (error) {
        throw error;
      }
      
      toast({
        title: 'Success',
        description: `Role "${name}" created successfully`,
      });
      
      await fetchRoles();
      return data;
    } catch (error: any) {
      console.error('Error creating role:', error);
      toast({
        title: 'Error',
        description: 'Failed to create role: ' + error.message,
        variant: 'destructive',
      });
      throw error;
    }
  };

  const updateRole = async (id: string, updates: { name?: string; description?: string }) => {
    try {
      const { error } = await supabase
        .from('roles')
        .update(updates)
        .eq('id', id);
        
      if (error) {
        throw error;
      }
      
      toast({
        title: 'Success',
        description: 'Role updated successfully',
      });
      
      await fetchRoles();
      return true;
    } catch (error: any) {
      console.error('Error updating role:', error);
      toast({
        title: 'Error',
        description: 'Failed to update role: ' + error.message,
        variant: 'destructive',
      });
      throw error;
    }
  };

  const deleteRole = async (id: string) => {
    try {
      const { error } = await supabase
        .from('roles')
        .delete()
        .eq('id', id);
        
      if (error) {
        throw error;
      }
      
      toast({
        title: 'Success',
        description: 'Role deleted successfully',
      });
      
      await fetchRoles();
      return true;
    } catch (error: any) {
      console.error('Error deleting role:', error);
      toast({
        title: 'Error',
        description: 'Failed to delete role: ' + error.message,
        variant: 'destructive',
      });
      throw error;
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

  useEffect(() => {
    checkIsAdmin();
  }, []);

  return {
    roles,
    permissions,
    userRoles,
    rolePermissions,
    isLoading,
    isAdmin,
    fetchRoles,
    fetchPermissions,
    fetchUserRoles,
    fetchRolePermissions,
    createRole,
    updateRole,
    deleteRole,
    assignRoleToUser,
    removeRoleFromUser,
    assignPermissionToRole,
    removePermissionFromRole,
    checkIsAdmin
  };
};
