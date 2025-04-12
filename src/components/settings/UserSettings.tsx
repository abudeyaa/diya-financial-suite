
import React, { useState, useEffect } from 'react';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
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
} from "@/components/ui/alert-dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useUserManagement, AppUser } from '@/hooks/useUserManagement';
import UserForm, { UserFormData } from './UserForm';
import { Badge } from '@/components/ui/badge';
import { RefreshCw, UserPlus, UserCog, Trash2, Key } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

interface TranslationProps {
  language: string;
  t: any;
}

const UserSettings = ({ language, t }: TranslationProps) => {
  const { toast } = useToast();
  const {
    users,
    isLoading,
    isAdmin,
    currentUser,
    fetchUsers,
    createUser,
    updateUser,
    deleteUser,
    resetUserPassword
  } = useUserManagement();

  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<AppUser | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<AppUser | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [userToResetPassword, setUserToResetPassword] = useState<AppUser | null>(null);
  const [isResetPasswordDialogOpen, setIsResetPasswordDialogOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Add debug logging
  useEffect(() => {
    console.log("Current user in UserSettings:", currentUser);
    console.log("isAdmin status:", isAdmin);
    console.log("Users list:", users);
  }, [currentUser, isAdmin, users]);

  const handleRefreshUsers = async () => {
    if (isAdmin) {
      setIsRefreshing(true);
      await fetchUsers();
      setIsRefreshing(false);
    }
  };

  const handleAddUser = async (userData: UserFormData) => {
    const result = await createUser(
      userData.email,
      userData.password,
      userData.display_name,
      userData.role
    );

    if (result.success) {
      toast({
        title: language === 'ar' ? 'تم إضافة المستخدم بنجاح' : 'User added successfully',
        description: language === 'ar' 
          ? `تم إضافة ${userData.email} بنجاح` 
          : `${userData.email} has been added successfully`,
        duration: 3000,
      });
      setIsAddUserOpen(false);
      // Refresh the user list
      fetchUsers();
    } else {
      toast({
        title: language === 'ar' ? 'فشل في إضافة المستخدم' : 'Failed to add user',
        description: result.error,
        variant: 'destructive',
        duration: 5000,
      });
    }
  };

  const handleUpdateUser = async (userData: UserFormData) => {
    if (!editingUser) return;
    
    const result = await updateUser(editingUser.id, {
      display_name: userData.display_name,
      role: userData.role
    });

    if (result.success) {
      toast({
        title: language === 'ar' ? 'تم تحديث المستخدم بنجاح' : 'User updated successfully',
        description: language === 'ar' 
          ? `تم تحديث ${userData.email} بنجاح` 
          : `${userData.email} has been updated successfully`,
        duration: 3000,
      });
      setIsEditDialogOpen(false);
      setEditingUser(null);
    } else {
      toast({
        title: language === 'ar' ? 'فشل في تحديث المستخدم' : 'Failed to update user',
        description: result.error,
        variant: 'destructive',
        duration: 5000,
      });
    }
  };

  const handleDeleteConfirm = async () => {
    if (!userToDelete) return;
    
    const result = await deleteUser(userToDelete.id);

    if (result.success) {
      toast({
        title: language === 'ar' ? 'تم حذف المستخدم بنجاح' : 'User deleted successfully',
        description: language === 'ar' 
          ? `تم حذف ${userToDelete.email} بنجاح` 
          : `${userToDelete.email} has been deleted successfully`,
        duration: 3000,
      });
    } else {
      toast({
        title: language === 'ar' ? 'فشل في حذف المستخدم' : 'Failed to delete user',
        description: result.error,
        variant: 'destructive',
        duration: 5000,
      });
    }
    
    setIsDeleteDialogOpen(false);
    setUserToDelete(null);
  };

  const handleResetPasswordConfirm = async () => {
    if (!userToResetPassword) return;
    
    const result = await resetUserPassword(userToResetPassword.email);

    if (result.success) {
      toast({
        title: language === 'ar' ? 'تم إرسال رابط إعادة تعيين كلمة المرور' : 'Password reset link sent',
        description: language === 'ar' 
          ? `تم إرسال رابط إعادة تعيين كلمة المرور إلى ${userToResetPassword.email}` 
          : `A password reset link has been sent to ${userToResetPassword.email}`,
        duration: 5000,
      });
    } else {
      toast({
        title: language === 'ar' ? 'فشل في إرسال رابط إعادة تعيين كلمة المرور' : 'Failed to send password reset link',
        description: result.error,
        variant: 'destructive',
        duration: 5000,
      });
    }
    
    setIsResetPasswordDialogOpen(false);
    setUserToResetPassword(null);
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return new Intl.DateTimeFormat(language === 'ar' ? 'ar-SA' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold">{t.userManagement}</h2>
          <Skeleton className="h-10 w-32" />
        </div>
        
        <div className="border rounded-md p-3">
          <Skeleton className="h-[400px] w-full" />
        </div>
      </div>
    );
  }

  // Special case for main developer
  const isMainDeveloper = currentUser?.email?.toLowerCase() === 'abu.deyaa2019@gmail.com';

  // If we have the main developer but isAdmin is false, force it to true
  const effectiveIsAdmin = isMainDeveloper ? true : isAdmin;

  if (!effectiveIsAdmin && !currentUser) {
    return (
      <div className="p-6 text-center">
        <h3 className="text-lg font-semibold">
          {language === 'ar' ? 'غير مصرح بالوصول' : 'Access Denied'}
        </h3>
        <p className="mt-2">
          {language === 'ar' 
            ? 'ليس لديك صلاحيات كافية للوصول إلى إدارة المستخدمين' 
            : 'You do not have sufficient permissions to access user management.'}
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">{t.userManagement}</h2>
          
          <div className="flex space-x-2">
            {effectiveIsAdmin && (
              <>
                <Button
                  variant="outline"
                  onClick={handleRefreshUsers}
                  className="flex items-center gap-1"
                  disabled={isRefreshing}
                >
                  <RefreshCw size={16} className={isRefreshing ? "animate-spin" : ""} />
                  <span>{t.refresh}</span>
                </Button>
                
                <Dialog open={isAddUserOpen} onOpenChange={setIsAddUserOpen}>
                  <DialogTrigger asChild>
                    <Button className="bg-primary text-white px-4 py-2 rounded-md flex items-center gap-1">
                      <UserPlus size={16} />
                      <span>{t.addNewUser}</span>
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle>{t.addNewUser}</DialogTitle>
                      <DialogDescription>
                        {language === 'ar' 
                          ? 'أدخل بيانات المستخدم الجديد.' 
                          : 'Enter the details for the new user.'}
                      </DialogDescription>
                    </DialogHeader>
                    <UserForm 
                      onSubmit={handleAddUser}
                      onCancel={() => setIsAddUserOpen(false)}
                      language={language}
                      t={t}
                    />
                  </DialogContent>
                </Dialog>
              </>
            )}
          </div>
        </div>
        
        <div className="border rounded-md overflow-hidden">
          <Table>
            <TableHeader className="bg-gray-50">
              <TableRow>
                <TableHead className={`px-6 py-3 ${language === "ar" ? "text-right" : "text-left"}`}>
                  {t.name}
                </TableHead>
                <TableHead className={`px-6 py-3 ${language === "ar" ? "text-right" : "text-left"}`}>
                  {t.email}
                </TableHead>
                <TableHead className={`px-6 py-3 ${language === "ar" ? "text-right" : "text-left"}`}>
                  {t.role}
                </TableHead>
                <TableHead className={`px-6 py-3 ${language === "ar" ? "text-right" : "text-left"}`}>
                  {t.dateCreated}
                </TableHead>
                {effectiveIsAdmin && (
                  <TableHead className={`px-6 py-3 ${language === "ar" ? "text-right" : "text-left"}`}>
                    {t.actions}
                  </TableHead>
                )}
              </TableRow>
            </TableHeader>
            <TableBody>
              {effectiveIsAdmin ? (
                users.length > 0 ? (
                  users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="px-6 py-4 whitespace-nowrap">
                        <div className="font-medium text-gray-900">{user.display_name || '-'}</div>
                      </TableCell>
                      <TableCell className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500">{user.email}</div>
                        {user.email?.toLowerCase() === 'abu.deyaa2019@gmail.com' && (
                          <Badge className="mt-1" variant="outline">
                            {language === 'ar' ? 'المطور الرئيسي' : 'Main Developer'}
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="px-6 py-4 whitespace-nowrap">
                        <Badge className={
                          user.role === 'admin' 
                            ? 'bg-purple-100 text-purple-800 hover:bg-purple-200' 
                            : 'bg-green-100 text-green-800 hover:bg-green-200'
                        }>
                          {user.role === 'admin' ? t.admin : t.user}
                        </Badge>
                      </TableCell>
                      <TableCell className="px-6 py-4 whitespace-nowrap">
                        {formatDate(user.created_at)}
                      </TableCell>
                      <TableCell className="px-6 py-4 whitespace-nowrap text-sm">
                        <div className="flex space-x-2">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => {
                              setEditingUser(user);
                              setIsEditDialogOpen(true);
                            }}
                            className="flex items-center gap-1 text-primary hover:text-primary-dark"
                          >
                            <UserCog size={16} />
                            <span>{t.edit}</span>
                          </Button>
                          
                          <Button 
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setUserToResetPassword(user);
                              setIsResetPasswordDialogOpen(true);
                            }}
                            className="flex items-center gap-1 text-amber-600 hover:text-amber-800"
                          >
                            <Key size={16} />
                            <span>{t.resetPassword}</span>
                          </Button>
                          
                          {/* Don't allow deleting yourself or the main developer */}
                          {user.id !== currentUser?.id && user.email?.toLowerCase() !== 'abu.deyaa2019@gmail.com' && (
                            <Button 
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                setUserToDelete(user);
                                setIsDeleteDialogOpen(true);
                              }}
                              className="flex items-center gap-1 text-red-600 hover:text-red-900"
                            >
                              <Trash2 size={16} />
                              <span>{t.delete}</span>
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="px-6 py-4 text-center">
                      {language === 'ar' ? 'لا يوجد مستخدمين' : 'No users found'}
                    </TableCell>
                  </TableRow>
                )
              ) : (
                currentUser && (
                  <TableRow>
                    <TableCell className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-900">{currentUser.display_name || '-'}</div>
                    </TableCell>
                    <TableCell className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">{currentUser.email}</div>
                    </TableCell>
                    <TableCell className="px-6 py-4 whitespace-nowrap">
                      <Badge className={
                        currentUser.role === 'admin' 
                          ? 'bg-purple-100 text-purple-800 hover:bg-purple-200' 
                          : 'bg-green-100 text-green-800 hover:bg-green-200'
                      }>
                        {currentUser.role === 'admin' ? t.admin : t.user}
                      </Badge>
                    </TableCell>
                    <TableCell className="px-6 py-4 whitespace-nowrap">
                      {formatDate(currentUser.created_at)}
                    </TableCell>
                  </TableRow>
                )
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Edit User Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{t.editUser}</DialogTitle>
            <DialogDescription>
              {language === 'ar' 
                ? 'تعديل بيانات المستخدم' 
                : 'Edit user details'}
            </DialogDescription>
          </DialogHeader>
          {editingUser && (
            <UserForm 
              onSubmit={handleUpdateUser}
              onCancel={() => {
                setIsEditDialogOpen(false);
                setEditingUser(null);
              }}
              initialData={editingUser}
              language={language}
              t={t}
              isEditMode={true}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Delete User Confirmation */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t.confirmDelete}</AlertDialogTitle>
            <AlertDialogDescription>
              {language === 'ar'
                ? `هل أنت متأكد من رغبتك في حذف المستخدم "${userToDelete?.email}"؟ هذا الإجراء لا يمكن التراجع عنه.`
                : `Are you sure you want to delete the user "${userToDelete?.email}"? This action cannot be undone.`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t.cancel}</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm} className="bg-red-600 text-white hover:bg-red-700">
              {t.delete}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Reset Password Confirmation */}
      <AlertDialog open={isResetPasswordDialogOpen} onOpenChange={setIsResetPasswordDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t.resetPassword}</AlertDialogTitle>
            <AlertDialogDescription>
              {language === 'ar'
                ? `سيتم إرسال رابط إعادة تعيين كلمة المرور إلى "${userToResetPassword?.email}". هل تريد المتابعة؟`
                : `A password reset link will be sent to "${userToResetPassword?.email}". Do you want to continue?`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t.cancel}</AlertDialogCancel>
            <AlertDialogAction onClick={handleResetPasswordConfirm} className="bg-primary text-white hover:bg-primary-dark">
              {language === 'ar' ? 'إرسال رابط إعادة التعيين' : 'Send Reset Link'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default UserSettings;
