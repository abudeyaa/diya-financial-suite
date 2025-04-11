
import React, { useState } from 'react';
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
    createUser,
    updateUser,
    deleteUser
  } = useUserManagement();

  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<AppUser | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<AppUser | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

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

  const formatDate = (dateString: string | null) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return new Intl.DateTimeFormat(language === 'ar' ? 'ar-SA' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(date);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-48">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (!isAdmin && !currentUser) {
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
      <h2 className="text-lg font-semibold mb-4">{t.userManagement}</h2>
      
      <div className="space-y-6">
        {isAdmin && (
          <div className="flex justify-end mb-4">
            <Dialog open={isAddUserOpen} onOpenChange={setIsAddUserOpen}>
              <DialogTrigger asChild>
                <Button className="bg-primary text-white px-4 py-2 rounded-md">
                  {t.addNewUser}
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
          </div>
        )}
        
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
                {isAdmin && (
                  <TableHead className={`px-6 py-3 ${language === "ar" ? "text-right" : "text-left"}`}>
                    {t.actions}
                  </TableHead>
                )}
              </TableRow>
            </TableHeader>
            <TableBody>
              {isAdmin ? (
                users.length > 0 ? (
                  users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="px-6 py-4 whitespace-nowrap">
                        <div className="font-medium text-gray-900">{user.display_name || '-'}</div>
                      </TableCell>
                      <TableCell className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500">{user.email}</div>
                      </TableCell>
                      <TableCell className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          user.role === 'admin' 
                            ? 'bg-purple-100 text-purple-800' 
                            : 'bg-green-100 text-green-800'
                        }`}>
                          {user.role === 'admin' ? t.admin : t.user}
                        </span>
                      </TableCell>
                      <TableCell className="px-6 py-4 whitespace-nowrap">
                        {formatDate(user.created_at)}
                      </TableCell>
                      <TableCell className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <Button 
                          variant="ghost" 
                          onClick={() => {
                            setEditingUser(user);
                            setIsEditDialogOpen(true);
                          }}
                          className={`text-primary hover:text-primary-dark ${language === "ar" ? "ml-2" : "mr-2"}`}
                        >
                          {t.edit}
                        </Button>
                        {/* Don't allow deleting yourself */}
                        {user.id !== currentUser?.id && (
                          <Button 
                            variant="ghost"
                            onClick={() => {
                              setUserToDelete(user);
                              setIsDeleteDialogOpen(true);
                            }}
                            className="text-red-600 hover:text-red-900"
                          >
                            {t.delete}
                          </Button>
                        )}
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
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        currentUser.role === 'admin' 
                          ? 'bg-purple-100 text-purple-800' 
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {currentUser.role === 'admin' ? t.admin : t.user}
                      </span>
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
    </>
  );
};

export default UserSettings;
