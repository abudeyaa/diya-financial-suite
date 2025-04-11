
import React, { useEffect, useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useTranslations } from '../components/settings/TranslationService';
import GeneralSettings from '../components/settings/GeneralSettings';
import CompanySettings from '../components/settings/CompanySettings';
import UserSettings from '../components/settings/UserSettings';
import BackupSettings from '../components/settings/BackupSettings';

const Settings = () => {
  const [language, setLanguage] = useState("ar");

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") || "ar";
    setLanguage(savedLanguage);
    
    // ضمان تحديث الاتجاه عند تغيير الصفحة
    document.documentElement.dir = savedLanguage === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = savedLanguage;
    
    // تطبيق فئة RTL للعربية
    if (savedLanguage === "ar") {
      document.documentElement.classList.add("rtl");
      document.documentElement.classList.remove("ltr");
    } else {
      document.documentElement.classList.add("ltr");
      document.documentElement.classList.remove("rtl");
    }
    
    // الاستماع لتغييرات اللغة
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "language") {
        const newLanguage = e.newValue || "ar";
        setLanguage(newLanguage);
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);
  
  const t = useTranslations(language);

  return (
    <div className={`p-6 max-w-7xl mx-auto ${language === "ar" ? "rtl" : "ltr"}`}>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">{t.settings}</h1>
      </div>

      <Tabs defaultValue="general">
        <TabsList className="mb-6">
          <TabsTrigger value="general">{t.general}</TabsTrigger>
          <TabsTrigger value="company">{t.company}</TabsTrigger>
          <TabsTrigger value="users">{t.users}</TabsTrigger>
          <TabsTrigger value="backup">{t.backup}</TabsTrigger>
        </TabsList>

        <div className="bg-white rounded-lg shadow p-6">
          <TabsContent value="general">
            <GeneralSettings language={language} t={t} />
          </TabsContent>
          
          <TabsContent value="company">
            <CompanySettings language={language} t={t} />
          </TabsContent>
          
          <TabsContent value="users">
            <UserSettings language={language} t={t} />
          </TabsContent>
          
          <TabsContent value="backup">
            <BackupSettings language={language} t={t} />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
};

export default Settings;
