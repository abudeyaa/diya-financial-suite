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
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Plus, Pencil, Trash2, Check, X, RefreshCw } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { useUserManagement } from '@/hooks/useUserManagement';
import { supabase } from '@/integrations/supabase/client';
import { useTranslations } from '@/components/settings/TranslationService';
import { useToast } from '@/components/ui/use-toast';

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

  const { toast } = useToast();
  const { users } = useUserManagement();
  const [mainDeveloperOverride, setMainDeveloperOverride] = useState(false);
  const [language, setLanguage] = useState("ar");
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
  const [error, setError] = useState<string | null>(null);

  const t = useTranslations(language);

  // Load saved language from localStorage
  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") || "ar";
    setLanguage(savedLanguage);
    
    // Listen for language changes
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "language") {
        setLanguage(e.newValue || "ar");
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Special check for the main developer email
  useEffect(() => {
    const checkMainDeveloper = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      const currentUserEmail = session?.user?.email?.toLowerCase();
      if (currentUserEmail === 'abu.deyaa2019@gmail.com') {
        console.log('Main developer detected in component');
        setMainDeveloperOverride(true);
      }
    };
    
    checkMainDeveloper();
  }, []);

  useEffect(() => {
    if (isAdmin || mainDeveloperOverride) {
      fetchRoles().catch(err => {
        console.error("Error fetching roles:", err);
        setError(language === 'ar' 
          ? "فشل في جلب الأدوار: " + (err.message || "خطأ غير معروف")
          : "Failed to fetch roles: " + (err.message || "Unknown error"));
        
        toast({
          title: language === 'ar' ? 'خطأ' : 'Error',
          description: language === 'ar' 
            ? "فشل في جلب الأدوار: " + (err.message || "خطأ غير معروف")
            : "Failed to fetch roles: " + (err.message || "Unknown error"),
          variant: 'destructive',
        });
      });
      
      fetchPermissions().catch(err => {
        console.error("Error fetching permissions:", err);
        setError(language === 'ar' 
          ? "فشل في جلب الصلاحيات: " + (err.message || "خطأ غير معروف")
          : "Failed to fetch permissions: " + (err.message || "Unknown error"));
        
        toast({
          title: language === 'ar' ? 'خطأ' : 'Error',
          description: language === 'ar' 
            ? "فشل في جلب الصلاحيات: " + (err.message || "خطأ غير معروف")
            : "Failed to fetch permissions: " + (err.message || "Unknown error"),
          variant: 'destructive',
        });
      });
    }
  }, [isAdmin, mainDeveloperOverride, language, toast]);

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
      fetchRolePermissions(selectedRole.id).catch(err => {
        console.error("Error fetching role permissions:", err);
        setError("Failed to fetch role permissions: " + (err.message || "Unknown error"));
      });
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
    setError(null);
    
    try {
      await fetchRoles();
      await fetchPermissions();
      if (selectedRole) {
        await fetchRolePermissions(selectedRole.id);
      }
      
      toast({
        title: language === 'ar' ? 'تم التحديث' : 'Refreshed',
        description: language === 'ar' ? 'تم تحديث البيانات بنجاح' : 'Data refreshed successfully',
      });
    } catch (err: any) {
      console.error("Error refreshing data:", err);
      const errorMessage = language === 'ar' 
        ? "فشل في تحديث البيانات: " + (err.message || "خطأ غير معروف")
        : "Failed to refresh data: " + (err.message || "Unknown error");
      
      setError(errorMessage);
      
      toast({
        title: language === 'ar' ? 'خطأ' : 'Error',
        description: errorMessage,
        variant: 'destructive',
      });
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleCreateRole = async () => {
    if (!newRoleName.trim()) return;
    
    setIsCreating(true);
    setError(null);
    
    try {
      const createdRole = await createRole(newRoleName.trim(), newRoleDescription.trim() || null);
      
      if (createdRole) {
        setNewRoleName('');
        setNewRoleDescription('');
        setIsDialogOpen(false);
        
        toast({
          title: language === 'ar' ? 'تم الإنشاء' : 'Created',
          description: language === 'ar' 
            ? `تم إنشاء الدور "${newRoleName}" بنجاح`
            : `Role "${newRoleName}" created successfully`,
        });
      }
    } catch (err: any) {
      console.error("Error creating role:", err);
      const errorMessage = language === 'ar' 
        ? "فشل في إنشاء الدور: " + (err.message || "خطأ غير معروف")
        : "Failed to create role: " + (err.message || "Unknown error");
      
      setError(errorMessage);
      
      toast({
        title: language === 'ar' ? 'خطأ' : 'Error',
        description: errorMessage,
        variant: 'destructive',
      });
    } finally {
      setIsCreating(false);
    }
  };

  const handleUpdateRole = async () => {
    if (!selectedRole || !newRoleName.trim()) return;
    
    setIsCreating(true);
    setError(null);
    
    try {
      const updated = await updateRole(selectedRole.id, {
        name: newRoleName.trim(),
        description: newRoleDescription.trim() || null
      });
      
      if (updated) {
        setIsDialogOpen(false);
      }
    } catch (err: any) {
      console.error("Error updating role:", err);
      setError("Failed to update role: " + (err.message || "Unknown error"));
    } finally {
      setIsCreating(false);
    }
  };

  const handleDeleteRole = async () => {
    if (!selectedRole) return;
    
    setError(null);
    
    try {
      const deleted = await deleteRole(selectedRole.id);
      
      if (deleted) {
        setSelectedRole(null);
        setIsDeleteDialogOpen(false);
      }
    } catch (err: any) {
      console.error("Error deleting role:", err);
      setError("Failed to delete role: " + (err.message || "Unknown error"));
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
    
    setError(null);
    
    try {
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
    } catch (err: any) {
      console.error("Error toggling permission:", err);
      setError("Failed to update permission: " + (err.message || "Unknown error"));
    }
  };

  const getFormattedDate = (dateStr: string | null) => {
    if (!dateStr) return t.unknown;
    return new Date(dateStr).toLocaleDateString(language === "ar" ? 'ar-SA' : 'en-US');
  };

  if (!isAdmin && !mainDeveloperOverride) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardHeader>
            <CardTitle>{t.accessDenied}</CardTitle>
            <CardDescription>
              {t.permissionDenied}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>{t.adminOnly}</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className={`container mx-auto px-4 py-8 ${language === "ar" ? "rtl" : "ltr"}`}>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">{t.roleManagement}</h1>
        <div className="flex space-x-2">
          <Button 
            variant="outline" 
            onClick={handleRefresh}
            disabled={isRefreshing}
            className={language === "ar" ? "space-x-reverse mr-2" : ""}
          >
            <RefreshCw size={16} className={isRefreshing ? `animate-spin ${language === "ar" ? "ml-2" : "mr-2"}` : language === "ar" ? "ml-2" : "mr-2"} />
            {t.refresh}
          </Button>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className={language === "ar" ? "space-x-reverse" : ""}>
                <Plus size={16} className={language === "ar" ? "ml-2" : "mr-2"} />
                {t.addRole}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{selectedRole ? t.editRole : t.createNewRole}</DialogTitle>
                <DialogDescription>
                  {selectedRole ? t.updateRoleDetails : t.enterRoleDetails}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name">{t.roleName}</Label>
                  <Input 
                    id="name"
                    value={newRoleName}
                    onChange={(e) => setNewRoleName(e.target.value)}
                    className={language === "ar" ? "text-right" : ""}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">{t.description}</Label>
                  <Textarea
                    id="description"
                    value={newRoleDescription}
                    onChange={(e) => setNewRoleDescription(e.target.value)}
                    rows={3}
                    className={language === "ar" ? "text-right" : ""}
                  />
                </div>
              </div>
              <DialogFooter className={language === "ar" ? "flex-row-reverse" : ""}>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setIsDialogOpen(false);
                    if (selectedRole) {
                      setSelectedRole(null);
                    }
                  }}
                >
                  {t.cancel}
                </Button>
                <Button 
                  onClick={selectedRole ? handleUpdateRole : handleCreateRole}
                  disabled={isCreating || !newRoleName.trim()}
                >
                  {isCreating ? t.processing : selectedRole ? t.save : t.addRole}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {error && (
        <div className="bg-red-500 text-white p-4 mb-6 rounded-md">
          <strong>{t.error}</strong>: {error}
        </div>
      )}

      <Tabs defaultValue="roles" value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="mb-6">
          <TabsTrigger value="roles">{t.roles}</TabsTrigger>
          <TabsTrigger value="permissions">{t.permissions}</TabsTrigger>
        </TabsList>

        <TabsContent value="roles">
          <Card>
            <CardHeader>
              <CardTitle>{t.manageRoles}</CardTitle>
              <CardDescription>
                {t.createEditDelete}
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
                      <TableHead>{t.name}</TableHead>
                      <TableHead>{t.description}</TableHead>
                      <TableHead>{t.created}</TableHead>
                      <TableHead className={language === "ar" ? "text-left" : "text-right"}>{t.actions}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {roles.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center py-8 text-gray-500">
                          {t.noRoles}
                        </TableCell>
                      </TableRow>
                    ) : (
                      roles.map((role) => (
                        <TableRow key={role.id}>
                          <TableCell className="font-medium">{role.name}</TableCell>
                          <TableCell>{role.description || t.noDescription}</TableCell>
                          <TableCell>
                            {getFormattedDate(role.created_at)}
                          </TableCell>
                          <TableCell className={language === "ar" ? "text-left" : "text-right"}>
                            <div className={`flex ${language === "ar" ? "justify-start" : "justify-end"} space-x-2 ${language === "ar" ? "space-x-reverse" : ""}`}>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleOpenPermissions(role)}
                              >
                                {t.permissions}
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
              <CardTitle>{t.allPermissions}</CardTitle>
              <CardDescription>
                {t.viewPermissions}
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
                      {t.noPermissions}
                    </div>
                  ) : (
                    Object.entries(permissionsByModule).map(([module, modulePermissions]) => (
                      <div key={module} className="space-y-4">
                        <h3 className="text-lg font-medium capitalize">{module}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {modulePermissions.map((permission) => (
                            <Card key={permission.id}>
                              <CardHeader className="py-3">
                                <CardTitle className="text-sm font-medium">{permission.name}</CardTitle>
                              </CardHeader>
                              {permission.description && (
                                <CardContent className="py-2 text-sm text-muted-foreground">
                                  {permission.description}
                                </CardContent>
                              )}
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
            <AlertDialogTitle>{t.areYouSure}</AlertDialogTitle>
            <AlertDialogDescription>
              {t.deleteWarning.replace("{name}", selectedRole?.name || "")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className={language === "ar" ? "flex-row-reverse" : ""}>
            <AlertDialogCancel>{t.cancel}</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDeleteRole}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              {t.delete}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Role Permissions Dialog */}
      <Dialog open={isPermissionsDialogOpen} onOpenChange={setIsPermissionsDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{t.permissionsFor.replace("{name}", selectedRole?.name || "")}</DialogTitle>
            <DialogDescription>
              {t.selectPermissions}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            {Object.entries(permissionsByModule).map(([module, modulePermissions]) => (
              <div key={module} className="space-y-4">
                <h3 className="text-lg font-medium capitalize">{module}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {modulePermissions.map((permission) => {
                    const rolePermission = rolePermissions.find(
                      rp => rp.permission?.id === permission.id
                    );
                    const isSelected = !!rolePermission;
                    
                    return (
                      <div key={permission.id} className={`flex items-start space-x-3 ${language === "ar" ? "space-x-reverse" : ""}`}>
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
                          {permission.description && (
                            <p className="text-sm text-muted-foreground">
                              {permission.description}
                            </p>
                          )}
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
              {t.done}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default RoleManagement;
