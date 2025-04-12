
import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { UserCog, Trash2, Key } from 'lucide-react';
import { UserData } from '@/hooks/useUsersManagement';
import { useAuth } from '@/contexts/AuthContext';

interface UserListProps {
  users: UserData[];
  language: string;
  t: any;
  onEdit: (user: UserData) => void;
  onDelete: (user: UserData) => void;
  onResetPassword: (user: UserData) => void;
}

const UserList: React.FC<UserListProps> = ({ 
  users, 
  language, 
  t, 
  onEdit, 
  onDelete, 
  onResetPassword 
}) => {
  const { user: currentUser } = useAuth();
  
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

  return (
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
          <TableHead className={`px-6 py-3 ${language === "ar" ? "text-right" : "text-left"}`}>
            {t.actions}
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.length === 0 ? (
          <TableRow>
            <TableCell colSpan={5} className="px-6 py-4 text-center">
              {language === 'ar' ? 'لا يوجد مستخدمين' : 'No users found'}
            </TableCell>
          </TableRow>
        ) : (
          users.map((user) => {
            const isMainDeveloper = user.email?.toLowerCase() === 'abu.deyaa2019@gmail.com';
            
            return (
              <TableRow key={user.id}>
                <TableCell className="px-6 py-4 whitespace-nowrap">
                  <div className="font-medium text-gray-900">{user.display_name || '-'}</div>
                </TableCell>
                <TableCell className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">{user.email}</div>
                  {isMainDeveloper && (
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
                      onClick={() => onEdit(user)}
                      className="flex items-center gap-1 text-primary hover:text-primary-dark"
                    >
                      <UserCog size={16} />
                      <span>{t.edit}</span>
                    </Button>
                    
                    <Button 
                      variant="ghost"
                      size="sm"
                      onClick={() => onResetPassword(user)}
                      className="flex items-center gap-1 text-amber-600 hover:text-amber-800"
                    >
                      <Key size={16} />
                      <span>{t.resetPassword}</span>
                    </Button>
                    
                    {/* Don't allow deleting yourself or the main developer */}
                    {user.id !== currentUser?.id && !isMainDeveloper && (
                      <Button 
                        variant="ghost"
                        size="sm"
                        onClick={() => onDelete(user)}
                        className="flex items-center gap-1 text-red-600 hover:text-red-900"
                      >
                        <Trash2 size={16} />
                        <span>{t.delete}</span>
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            );
          })
        )}
      </TableBody>
    </Table>
  );
};

export default UserList;
