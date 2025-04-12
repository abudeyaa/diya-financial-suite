
import { useState, useEffect } from 'react';
import { useRoles } from './useRoles';
import { usePermissions } from './usePermissions';
import { useUserRoles } from './useUserRoles';
import { useRolePermissions } from './useRolePermissions';
import { checkIsAdmin } from '@/utils/adminUtils';
import { Role, Permission, UserRole, RolePermission } from '@/types/roleManagement';

export type { Role, Permission, UserRole, RolePermission };

export const useRoleManagement = () => {
  const [isAdmin, setIsAdmin] = useState(false);
  
  const rolesHook = useRoles();
  const permissionsHook = usePermissions();
  const userRolesHook = useUserRoles();
  const rolePermissionsHook = useRolePermissions();
  
  const isLoading = 
    rolesHook.isLoading || 
    permissionsHook.isLoading || 
    userRolesHook.isLoading || 
    rolePermissionsHook.isLoading;

  useEffect(() => {
    const checkAdmin = async () => {
      const result = await checkIsAdmin();
      setIsAdmin(result);
    };
    
    checkAdmin();
  }, []);

  return {
    // Admin status
    isAdmin,
    checkIsAdmin: async () => {
      const result = await checkIsAdmin();
      setIsAdmin(result);
      return result;
    },
    
    // Loading state
    isLoading,
    
    // Roles
    roles: rolesHook.roles,
    fetchRoles: rolesHook.fetchRoles,
    createRole: rolesHook.createRole,
    updateRole: rolesHook.updateRole,
    deleteRole: rolesHook.deleteRole,
    
    // Permissions
    permissions: permissionsHook.permissions,
    fetchPermissions: permissionsHook.fetchPermissions,
    
    // User Roles
    userRoles: userRolesHook.userRoles,
    fetchUserRoles: userRolesHook.fetchUserRoles,
    assignRoleToUser: userRolesHook.assignRoleToUser,
    removeRoleFromUser: userRolesHook.removeRoleFromUser,
    
    // Role Permissions
    rolePermissions: rolePermissionsHook.rolePermissions,
    fetchRolePermissions: rolePermissionsHook.fetchRolePermissions,
    assignPermissionToRole: rolePermissionsHook.assignPermissionToRole,
    removePermissionFromRole: rolePermissionsHook.removePermissionFromRole
  };
};
