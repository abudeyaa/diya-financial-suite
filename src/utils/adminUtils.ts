
import { supabase } from '@/integrations/supabase/client';

export const isMainDeveloperEmail = (email: string | null): boolean => {
  if (!email) return false;
  const lowerEmail = email.toLowerCase();
  return lowerEmail === 'abu.deyaa2019@gmail.com';
};

export const checkIsAdmin = async (): Promise<boolean> => {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      return false;
    }

    if (isMainDeveloperEmail(session.user.email)) {
      console.log('Main developer detected in checkIsAdmin hook');
      return true;
    }

    // Using is_admin function
    const { data, error } = await supabase.rpc('is_admin');
    
    if (error) {
      console.error('Error checking admin status:', error);
      const { data: userData, error: userError } = await supabase
        .from('app_users')
        .select('role')
        .eq('id', session.user.id)
        .maybeSingle();
      
      if (userError) {
        console.error('Fallback error checking admin status:', userError);
        return false;
      }
      
      return userData?.role === 'admin';
    }
    
    return !!data;
  } catch (error: any) {
    console.error('Error in checkIsAdmin:', error);
    return false;
  }
};
