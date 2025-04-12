
import { useState } from 'react';
import { Permission } from '@/types/roleManagement';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { isMainDeveloperEmail, checkIsAdmin } from '@/utils/adminUtils';

export const usePermissions = () => {
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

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

  return {
    permissions,
    isLoading,
    fetchPermissions
  };
};
