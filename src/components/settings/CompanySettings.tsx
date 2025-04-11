
import React from 'react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import CompanyDataForm from './CompanyDataForm';
import CompanyLogo from './CompanyLogo';
import { useCompanyData } from '@/hooks/useCompanyData';

interface TranslationProps {
  language: string;
  t: any;
}

const CompanySettings = ({ language, t }: TranslationProps) => {
  const { toast } = useToast();
  const { 
    companyData, 
    isLoading, 
    handleInputChange, 
    updateLogoUrl,
    saveCompanyData,
    isSaving
  } = useCompanyData();

  const handleSaveData = () => {
    saveCompanyData();
    toast({
      title: language === 'ar' ? 'تم الحفظ بنجاح' : 'Saved successfully',
      description: language === 'ar' ? 'تم حفظ بيانات الشركة بنجاح' : 'Company data has been saved successfully',
      duration: 3000,
    });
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
        <CompanyDataForm 
          companyData={companyData}
          handleInputChange={handleInputChange}
          language={language}
          t={t}
        />
        
        <CompanyLogo 
          logoUrl={companyData.logo_url}
          onLogoUploaded={updateLogoUrl}
          language={language}
          t={t}
        />
        
        <div className="flex justify-end">
          <Button 
            onClick={handleSaveData}
            disabled={isSaving}
            className="bg-primary text-white"
          >
            {isSaving ? (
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
