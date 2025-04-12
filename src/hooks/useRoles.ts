
import { useState } from 'react';
import { Role } from '@/types/roleManagement';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { isMainDeveloperEmail, checkIsAdmin } from '@/utils/adminUtils';

export const useRoles = () => {
  const [roles, setRoles] = useState<Role[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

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

  return {
    roles,
    isLoading,
    fetchRoles,
    createRole,
    updateRole,
    deleteRole
  };
};
