
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

interface CompanyData {
  id?: string;
  name: string;
  tax_id: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  logo_url?: string;
}

export const useCompanyData = () => {
  const queryClient = useQueryClient();
  const [companyData, setCompanyData] = useState<CompanyData>({
    name: '',
    tax_id: '',
    address: '',
    phone: '',
    email: '',
    website: '',
  });

  // استعلام لجلب بيانات الشركة
  const { data: fetchedCompanyData, isLoading } = useQuery({
    queryKey: ['company-settings'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('company_settings')
        .select('*')
        .limit(1)
        .maybeSingle();
      
      if (error) {
        throw error;
      }
      
      return data as CompanyData | null;
    },
  });

  // تحديث البيانات المحلية عند استلام البيانات من قاعدة البيانات
  useEffect(() => {
    if (fetchedCompanyData) {
      setCompanyData(fetchedCompanyData as CompanyData);
    }
  }, [fetchedCompanyData]);

  // mutation لحفظ التغييرات
  const saveMutation = useMutation({
    mutationFn: async (data: CompanyData) => {
      if (fetchedCompanyData?.id) {
        // تحديث البيانات الموجودة
        const { error } = await supabase
          .from('company_settings')
          .update(data)
          .eq('id', fetchedCompanyData.id);
        
        if (error) throw error;
        return { ...data, id: fetchedCompanyData.id };
      } else {
        // إنشاء بيانات جديدة
        const { data: newData, error } = await supabase
          .from('company_settings')
          .insert(data)
          .select()
          .single();
        
        if (error) throw error;
        return newData;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['company-settings'] });
    },
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCompanyData((prev) => ({ ...prev, [name]: value }));
  };

  const updateLogoUrl = (url: string) => {
    setCompanyData((prev) => ({ ...prev, logo_url: url }));
  };

  return {
    companyData,
    isLoading,
    handleInputChange,
    updateLogoUrl,
    saveCompanyData: () => saveMutation.mutate(companyData),
    isSaving: saveMutation.isPending
  };
};
