
import React, { useEffect, useState } from 'react';
import { useRoleManagement, Role, Permission } from '@/hooks/useRoleManagement';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Plus, Pencil, Trash2, Check, X, RefreshCw } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { useUserManagement } from '@/hooks/useUserManagement';
import { supabase } from '@/integrations/supabase/client';

const RoleManagement = () => {
  const {
    roles,
    permissions,
    rolePermissions,
    isLoading,
    isAdmin,
    fetchRoles,
    fetchPermissions,
    fetchRolePermissions,
    createRole,
    updateRole,
    deleteRole,
    assignPermissionToRole,
    removePermissionFromRole,
  } = useRoleManagement();

  const { users } = useUserManagement();
  const [mainDevOverride, setMainDevOverride] = useState(false);

  const [selectedTab, setSelectedTab] = useState('roles');
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [selectedPermissions, setSelectedPermissions] = useState<Record<string, boolean>>({});
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isPermissionsDialogOpen, setIsPermissionsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [newRoleName, setNewRoleName] = useState('');
  const [newRoleDescription, setNewRoleDescription] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [permissionsByModule, setPermissionsByModule] = useState<Record<string, Permission[]>>({});

  // Special check for the main developer email
  useEffect(() => {
    const checkMainDeveloper = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      const currentUserEmail = session?.user?.email?.toLowerCase();
      if (currentUserEmail === 'abu.deyaa2019@gmail.com') {
        console.log('Main developer detected, overriding admin check');
        setMainDevOverride(true);
      }
    };
    
    checkMainDeveloper();
  }, []);

  useEffect(() => {
    if (isAdmin || mainDevOverride) {
      fetchRoles();
      fetchPermissions();
    }
  }, [isAdmin, mainDevOverride]);

  useEffect(() => {
    // Group permissions by module
    const groupedPermissions = permissions.reduce((groups: Record<string, Permission[]>, permission) => {
      const module = permission.module;
      if (!groups[module]) {
        groups[module] = [];
      }
      groups[module].push(permission);
      return groups;
    }, {});
    
    setPermissionsByModule(groupedPermissions);
  }, [permissions]);

  useEffect(() => {
    if (selectedRole) {
      fetchRolePermissions(selectedRole.id);
    }
  }, [selectedRole]);

  useEffect(() => {
    // Initialize selected permissions based on role_permissions
    const permissionsMap: Record<string, boolean> = {};
    rolePermissions.forEach(rp => {
      if (rp.permission) {
        permissionsMap[rp.permission.id] = true;
      }
    });
    setSelectedPermissions(permissionsMap);
  }, [rolePermissions]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await fetchRoles();
    await fetchPermissions();
    if (selectedRole) {
      await fetchRolePermissions(selectedRole.id);
    }
    setIsRefreshing(false);
  };

  const handleCreateRole = async () => {
    if (!newRoleName.trim()) return;
    
    setIsCreating(true);
    const createdRole = await createRole(newRoleName.trim(), newRoleDescription.trim() || null);
    setIsCreating(false);
    
    if (createdRole) {
      setNewRoleName('');
      setNewRoleDescription('');
      setIsDialogOpen(false);
    }
  };

  const handleUpdateRole = async () => {
    if (!selectedRole || !newRoleName.trim()) return;
    
    setIsCreating(true);
    const updated = await updateRole(selectedRole.id, {
      name: newRoleName.trim(),
      description: newRoleDescription.trim() || null
    });
    setIsCreating(false);
    
    if (updated) {
      setIsDialogOpen(false);
    }
  };

  const handleDeleteRole = async () => {
    if (!selectedRole) return;
    
    const deleted = await deleteRole(selectedRole.id);
    
    if (deleted) {
      setSelectedRole(null);
      setIsDeleteDialogOpen(false);
    }
  };

  const handleEditRole = (role: Role) => {
    setSelectedRole(role);
    setNewRoleName(role.name);
    setNewRoleDescription(role.description || '');
    setIsDialogOpen(true);
  };

  const handleOpenPermissions = (role: Role) => {
    setSelectedRole(role);
    setIsPermissionsDialogOpen(true);
  };

  const handleTogglePermission = async (permissionId: string, isChecked: boolean) => {
    if (!selectedRole) return;
    
    if (isChecked) {
      // Add permission to role
      await assignPermissionToRole(selectedRole.id, permissionId);
    } else {
      // Find the role_permission record to remove
      const rolePermission = rolePermissions.find(
        rp => rp.permission?.id === permissionId
      );
      
      if (rolePermission) {
        await removePermissionFromRole(rolePermission.id, selectedRole.id);
      }
    }
  };

  if (!isAdmin && !mainDevOverride) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Access Denied</CardTitle>
            <CardDescription>
              You do not have permission to access role management.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>Only administrators can manage roles and permissions.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Role Management</h1>
        <div className="flex space-x-2">
          <Button 
            variant="outline" 
            onClick={handleRefresh}
            disabled={isRefreshing}
          >
            <RefreshCw size={16} className={isRefreshing ? 'animate-spin mr-2' : 'mr-2'} />
            Refresh
          </Button>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus size={16} className="mr-2" />
                Add Role
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{selectedRole ? 'Edit Role' : 'Create New Role'}</DialogTitle>
                <DialogDescription>
                  {selectedRole 
                    ? 'Update the role details below.' 
                    : 'Enter details for the new role.'}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Role Name</Label>
                  <Input
                    id="name"
                    value={newRoleName}
                    onChange={(e) => setNewRoleName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description (Optional)</Label>
                  <Textarea
                    id="description"
                    value={newRoleDescription}
                    onChange={(e) => setNewRoleDescription(e.target.value)}
                    rows={3}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button 
                  variant="outline" 
                  onClick={() => setIsDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button 
                  onClick={selectedRole ? handleUpdateRole : handleCreateRole}
                  disabled={isCreating || !newRoleName.trim()}
                >
                  {isCreating ? 'Processing...' : selectedRole ? 'Update' : 'Create'}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Tabs defaultValue="roles" value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="mb-6">
          <TabsTrigger value="roles">Roles</TabsTrigger>
          <TabsTrigger value="permissions">Permissions</TabsTrigger>
        </TabsList>

        <TabsContent value="roles">
          <Card>
            <CardHeader>
              <CardTitle>Manage Roles</CardTitle>
              <CardDescription>
                Create, edit and delete roles, and configure their permissions.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex justify-center py-8">
                  <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></div>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {roles.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center py-8 text-gray-500">
                          No roles found. Create a new role to get started.
                        </TableCell>
                      </TableRow>
                    ) : (
                      roles.map((role) => (
                        <TableRow key={role.id}>
                          <TableCell className="font-medium">{role.name}</TableCell>
                          <TableCell>{role.description || 'No description'}</TableCell>
                          <TableCell>
                            {role.created_at 
                              ? new Date(role.created_at).toLocaleDateString() 
                              : 'Unknown'}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end space-x-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleOpenPermissions(role)}
                              >
                                Permissions
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => handleEditRole(role)}
                              >
                                <Pencil size={16} />
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => {
                                  setSelectedRole(role);
                                  setIsDeleteDialogOpen(true);
                                }}
                                disabled={role.name === 'admin'} // Prevent deleting the admin role
                              >
                                <Trash2 size={16} className="text-red-500" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="permissions">
          <Card>
            <CardHeader>
              <CardTitle>Permissions</CardTitle>
              <CardDescription>
                View all available permissions in the system.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex justify-center py-8">
                  <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></div>
                </div>
              ) : (
                <div className="space-y-8">
                  {Object.keys(permissionsByModule).length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      No permissions found.
                    </div>
                  ) : (
                    Object.entries(permissionsByModule).map(([module, modulePermissions]) => (
                      <div key={module} className="space-y-4">
                        <h3 className="text-lg font-medium capitalize">{module}</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                          {modulePermissions.map(permission => (
                            <Card key={permission.id} className="h-full">
                              <CardHeader className="pb-2">
                                <CardTitle className="text-base">{permission.name}</CardTitle>
                              </CardHeader>
                              <CardContent className="pb-2">
                                <p className="text-sm text-gray-500">
                                  {permission.description || 'No description'}
                                </p>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Delete Role Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the 
              role "{selectedRole?.name}" and remove it from any users who have it.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDeleteRole}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Role Permissions Dialog */}
      <Dialog open={isPermissionsDialogOpen} onOpenChange={setIsPermissionsDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Permissions for "{selectedRole?.name}"</DialogTitle>
            <DialogDescription>
              Select the permissions this role should have.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            {Object.entries(permissionsByModule).map(([module, modulePermissions]) => (
              <div key={module} className="space-y-4">
                <h3 className="text-lg font-medium capitalize">{module}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {modulePermissions.map(permission => {
                    const rolePermission = rolePermissions.find(
                      rp => rp.permission?.id === permission.id
                    );
                    const isSelected = !!rolePermission;
                    
                    return (
                      <div key={permission.id} className="flex items-start space-x-3">
                        <Checkbox 
                          id={`permission-${permission.id}`}
                          checked={isSelected}
                          onCheckedChange={(checked) => {
                            handleTogglePermission(permission.id, checked as boolean);
                          }}
                        />
                        <div className="space-y-1">
                          <label
                            htmlFor={`permission-${permission.id}`}
                            className="text-sm font-medium leading-none cursor-pointer"
                          >
                            {permission.name}
                          </label>
                          <p className="text-sm text-gray-500">
                            {permission.description || 'No description'}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          <DialogFooter>
            <Button 
              variant="outline"
              onClick={() => setIsPermissionsDialogOpen(false)}
            >
              Done
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default RoleManagement;
