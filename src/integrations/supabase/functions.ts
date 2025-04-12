
import { supabase } from './client';

// Check if the current user has a specific permission
export const checkUserPermission = async (permissionName: string): Promise<boolean> => {
  try {
    const { data, error } = await supabase.rpc('user_has_permission', {
      p_user_id: (await supabase.auth.getUser()).data.user?.id,
      p_permission_name: permissionName
    });
    
    if (error) {
      console.error('Error checking permission:', error);
      return false;
    }
    
    return !!data;
  } catch (error) {
    console.error('Error in permission check:', error);
    return false;
  }
};

// Check if the current user is an admin
export const checkIsAdmin = async (): Promise<boolean> => {
  try {
    const { data, error } = await supabase.rpc('is_admin');
    
    if (error) {
      console.error('Error checking admin status:', error);
      return false;
    }
    
    return !!data;
  } catch (error) {
    console.error('Error in admin check:', error);
    return false;
  }
};
