
import React, { useState, useEffect } from 'react';
import { Settings as SettingsIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

interface TranslationProps {
  language: string;
  t: any;
}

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

const CompanySettings = ({ language, t }: TranslationProps) => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isUploading, setIsUploading] = useState(false);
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
      setCompanyData(fetchedCompanyData);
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
      toast({
        title: language === 'ar' ? 'تم الحفظ بنجاح' : 'Saved successfully',
        description: language === 'ar' ? 'تم حفظ بيانات الشركة بنجاح' : 'Company data has been saved successfully',
        duration: 3000,
      });
    },
    onError: (error) => {
      console.error('Error saving company data:', error);
      toast({
        title: language === 'ar' ? 'خطأ في الحفظ' : 'Error saving',
        description: language === 'ar' ? 'حدث خطأ أثناء حفظ البيانات' : 'An error occurred while saving data',
        variant: 'destructive',
        duration: 3000,
      });
    },
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCompanyData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveData = () => {
    saveMutation.mutate(companyData);
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) {
      return;
    }
    
    const file = e.target.files[0];
    const fileExt = file.name.split('.').pop();
    const fileName = `company-logo-${Date.now()}.${fileExt}`;
    
    setIsUploading(true);
    
    try {
      // تأكد من وجود حاوية التخزين
      const { data: bucketExists } = await supabase.storage.getBucket('company_assets');
      
      if (!bucketExists) {
        await supabase.storage.createBucket('company_assets', {
          public: true,
        });
      }
      
      // رفع الملف
      const { data, error } = await supabase.storage
        .from('company_assets')
        .upload(fileName, file, {
          upsert: true,
        });
      
      if (error) throw error;
      
      // الحصول على رابط الملف العام
      const { data: publicUrl } = supabase.storage
        .from('company_assets')
        .getPublicUrl(fileName);
      
      // تحديث رابط الشعار في البيانات
      setCompanyData((prev) => ({ ...prev, logo_url: publicUrl.publicUrl }));
      
      toast({
        title: language === 'ar' ? 'تم الرفع بنجاح' : 'Upload successful',
        description: language === 'ar' ? 'تم رفع شعار الشركة بنجاح' : 'Company logo uploaded successfully',
      });
    } catch (error) {
      console.error('Error uploading logo:', error);
      toast({
        title: language === 'ar' ? 'خطأ في الرفع' : 'Upload error',
        description: language === 'ar' ? 'حدث خطأ أثناء رفع الشعار' : 'An error occurred while uploading the logo',
        variant: 'destructive',
      });
    } finally {
      setIsUploading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-48">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <>
      <h2 className="text-lg font-semibold mb-4">{t.companyData}</h2>
      
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t.companyName}</label>
            <Input 
              type="text" 
              name="name"
              value={companyData.name}
              onChange={handleInputChange}
              placeholder={language === "ar" ? "أدخل اسم الشركة" : "Enter company name"} 
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t.taxId}</label>
            <Input 
              type="text" 
              name="tax_id"
              value={companyData.tax_id}
              onChange={handleInputChange}
              placeholder={language === "ar" ? "أدخل الرقم الضريبي" : "Enter tax ID"} 
            />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t.address}</label>
          <Textarea 
            name="address"
            value={companyData.address}
            onChange={handleInputChange}
            rows={3} 
            placeholder={language === "ar" ? "أدخل عنوان الشركة" : "Enter company address"}
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t.phone}</label>
            <Input 
              type="text" 
              name="phone"
              value={companyData.phone}
              onChange={handleInputChange}
              placeholder={language === "ar" ? "أدخل رقم الهاتف" : "Enter phone number"} 
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t.email}</label>
            <Input 
              type="email" 
              name="email"
              value={companyData.email}
              onChange={handleInputChange}
              placeholder={language === "ar" ? "أدخل البريد الإلكتروني" : "Enter email"} 
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t.website}</label>
            <Input 
              type="text" 
              name="website"
              value={companyData.website}
              onChange={handleInputChange}
              placeholder={language === "ar" ? "أدخل الموقع الإلكتروني" : "Enter website"} 
            />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t.companyLogo}</label>
          <div className={`flex items-center ${language === "ar" ? "space-x-4 space-x-reverse" : "space-x-4"}`}>
            <div className="h-20 w-20 border-2 border-dashed border-gray-300 rounded-md flex items-center justify-center overflow-hidden">
              {companyData.logo_url ? (
                <img 
                  src={companyData.logo_url} 
                  alt="Company Logo" 
                  className="h-full w-full object-contain"
                />
              ) : (
                <SettingsIcon className="h-8 w-8 text-gray-400" />
              )}
            </div>
            <label className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md cursor-pointer hover:bg-gray-300 transition-colors">
              {isUploading ? (
                <span>{language === "ar" ? "جاري الرفع..." : "Uploading..."}</span>
              ) : (
                <span>{t.chooseFile}</span>
              )}
              <input 
                type="file" 
                className="hidden" 
                accept="image/*" 
                onChange={handleLogoUpload}
                disabled={isUploading}
              />
            </label>
          </div>
        </div>
        
        <div className="flex justify-end">
          <Button 
            onClick={handleSaveData}
            disabled={saveMutation.isPending || isUploading}
            className="bg-primary text-white"
          >
            {saveMutation.isPending ? (
              <span>{language === "ar" ? "جاري الحفظ..." : "Saving..."}</span>
            ) : (
              t.saveData
            )}
          </Button>
        </div>
      </div>
    </>
  );
};

export default CompanySettings;
