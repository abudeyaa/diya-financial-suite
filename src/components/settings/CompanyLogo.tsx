
import React, { useState } from 'react';
import { Settings as SettingsIcon } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/components/ui/use-toast';

interface CompanyLogoProps {
  logoUrl: string | undefined;
  onLogoUploaded: (url: string) => void;
  language: string;
  t: any;
}

const CompanyLogo = ({ logoUrl, onLogoUploaded, language, t }: CompanyLogoProps) => {
  const { toast } = useToast();
  const [isUploading, setIsUploading] = useState(false);

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) {
      return;
    }
    
    const file = e.target.files[0];
    const fileExt = file.name.split('.').pop();
    const fileName = `company-logo-${Date.now()}.${fileExt}`;
    
    setIsUploading(true);
    
    try {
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
      
      // إرسال رابط الشعار للمكون الأب
      onLogoUploaded(publicUrl.publicUrl);
      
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

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{t.companyLogo}</label>
      <div className={`flex items-center ${language === "ar" ? "space-x-4 space-x-reverse" : "space-x-4"}`}>
        <div className="h-20 w-20 border-2 border-dashed border-gray-300 rounded-md flex items-center justify-center overflow-hidden">
          {logoUrl ? (
            <img 
              src={logoUrl} 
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
  );
};

export default CompanyLogo;
