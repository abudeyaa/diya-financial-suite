
import React from 'react';
import { Settings as SettingsIcon } from 'lucide-react';

interface TranslationProps {
  language: string;
  t: any;
}

const CompanySettings = ({ language, t }: TranslationProps) => {
  return (
    <>
      <h2 className="text-lg font-semibold mb-4">{t.companyData}</h2>
      
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t.companyName}</label>
            <input type="text" className="border border-gray-300 rounded-md w-full p-2" placeholder={language === "ar" ? "أدخل اسم الشركة" : "Enter company name"} />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t.taxId}</label>
            <input type="text" className="border border-gray-300 rounded-md w-full p-2" placeholder={language === "ar" ? "أدخل الرقم الضريبي" : "Enter tax ID"} />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t.address}</label>
          <textarea className="border border-gray-300 rounded-md w-full p-2" rows={3} placeholder={language === "ar" ? "أدخل عنوان الشركة" : "Enter company address"}></textarea>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t.phone}</label>
            <input type="text" className="border border-gray-300 rounded-md w-full p-2" placeholder={language === "ar" ? "أدخل رقم الهاتف" : "Enter phone number"} />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t.email}</label>
            <input type="email" className="border border-gray-300 rounded-md w-full p-2" placeholder={language === "ar" ? "أدخل البريد الإلكتروني" : "Enter email"} />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t.website}</label>
            <input type="text" className="border border-gray-300 rounded-md w-full p-2" placeholder={language === "ar" ? "أدخل الموقع الإلكتروني" : "Enter website"} />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t.companyLogo}</label>
          <div className={`flex items-center ${language === "ar" ? "space-x-4 space-x-reverse" : "space-x-4"}`}>
            <div className="h-20 w-20 border-2 border-dashed border-gray-300 rounded-md flex items-center justify-center">
              <SettingsIcon className="h-8 w-8 text-gray-400" />
            </div>
            <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md">
              {t.chooseFile}
            </button>
          </div>
        </div>
        
        <div className="flex justify-end">
          <button className="bg-primary text-white px-4 py-2 rounded-md">
            {t.saveData}
          </button>
        </div>
      </div>
    </>
  );
};

export default CompanySettings;
