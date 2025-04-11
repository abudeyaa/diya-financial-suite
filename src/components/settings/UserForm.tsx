
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { UserRole } from '@/hooks/useUserManagement';

interface UserFormProps {
  onSubmit: (data: UserFormData) => void;
  onCancel: () => void;
  initialData?: {
    id?: string;
    email?: string;
    display_name?: string;
    role?: UserRole;
  };
  language: string;
  t: any;
  isEditMode?: boolean;
}

export interface UserFormData {
  email: string;
  password: string;
  display_name: string;
  role: UserRole;
}

const UserForm: React.FC<UserFormProps> = ({
  onSubmit,
  onCancel,
  initialData = {},
  language,
  t,
  isEditMode = false
}) => {
  const [formData, setFormData] = useState<UserFormData>({
    email: initialData.email || '',
    password: '',
    display_name: initialData.display_name || '',
    role: initialData.role || 'user'
  });

  const [errors, setErrors] = useState<Partial<UserFormData>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    
    // Clear error when user types
    if (errors[e.target.name as keyof UserFormData]) {
      setErrors({
        ...errors,
        [e.target.name]: undefined
      });
    }
  };

  const handleRoleChange = (value: string) => {
    setFormData({
      ...formData,
      role: value as UserRole
    });
  };

  const validateForm = () => {
    const newErrors: Partial<UserFormData> = {};
    
    if (!formData.email) {
      newErrors.email = language === 'ar' ? 'البريد الإلكتروني مطلوب' : 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = language === 'ar' ? 'البريد الإلكتروني غير صالح' : 'Email is invalid';
    }
    
    if (!isEditMode && !formData.password) {
      newErrors.password = language === 'ar' ? 'كلمة المرور مطلوبة' : 'Password is required';
    } else if (!isEditMode && formData.password.length < 6) {
      newErrors.password = language === 'ar' 
        ? 'كلمة المرور يجب أن تكون 6 أحرف على الأقل' 
        : 'Password must be at least 6 characters';
    }
    
    if (!formData.display_name) {
      newErrors.display_name = language === 'ar' ? 'الاسم مطلوب' : 'Name is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email">
          {t.email}
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          disabled={isEditMode}
          className={errors.email ? 'border-red-500' : ''}
        />
        {errors.email && (
          <p className="text-sm text-red-500">{errors.email}</p>
        )}
      </div>
      
      {!isEditMode && (
        <div className="space-y-2">
          <Label htmlFor="password">
            {t.password}
          </Label>
          <Input
            id="password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            className={errors.password ? 'border-red-500' : ''}
          />
          {errors.password && (
            <p className="text-sm text-red-500">{errors.password}</p>
          )}
        </div>
      )}
      
      <div className="space-y-2">
        <Label htmlFor="display_name">
          {t.displayName}
        </Label>
        <Input
          id="display_name"
          name="display_name"
          type="text"
          value={formData.display_name}
          onChange={handleChange}
          className={errors.display_name ? 'border-red-500' : ''}
        />
        {errors.display_name && (
          <p className="text-sm text-red-500">{errors.display_name}</p>
        )}
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="role">
          {t.role}
        </Label>
        <Select 
          value={formData.role} 
          onValueChange={handleRoleChange}
        >
          <SelectTrigger id="role">
            <SelectValue placeholder={t.selectRole} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="admin">{t.admin}</SelectItem>
            <SelectItem value="user">{t.user}</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div className="flex justify-end space-x-2">
        <Button 
          type="button" 
          variant="outline" 
          onClick={onCancel}
          className={language === 'ar' ? 'ml-2' : 'mr-2'}
        >
          {t.cancel}
        </Button>
        <Button type="submit">
          {isEditMode ? t.updateUser : t.addUser}
        </Button>
      </div>
    </form>
  );
};

export default UserForm;
