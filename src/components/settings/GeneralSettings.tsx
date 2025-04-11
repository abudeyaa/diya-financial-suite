
import React from 'react';

interface TranslationProps {
  language: string;
  t: any;
}

const GeneralSettings = ({ language, t }: TranslationProps) => {
  return (
    <>
      <h2 className="text-lg font-semibold mb-4">{t.generalSettings}</h2>
      
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t.currency}</label>
            <select className="border border-gray-300 rounded-md w-full p-2">
              <option>{language === "ar" ? "ريال سعودي (﷼)" : "Saudi Riyal (﷼)"}</option>
              <option>{language === "ar" ? "دولار أمريكي ($)" : "US Dollar ($)"}</option>
              <option>{language === "ar" ? "يورو (€)" : "Euro (€)"}</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t.languageLabel}</label>
            <select 
              className="border border-gray-300 rounded-md w-full p-2"
              value={language}
              onChange={(e) => {
                localStorage.setItem("language", e.target.value);
                window.location.reload();
              }}
            >
              <option value="ar">العربية</option>
              <option value="en">English</option>
            </select>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t.dateFormat}</label>
            <select className="border border-gray-300 rounded-md w-full p-2">
              <option>DD/MM/YYYY</option>
              <option>MM/DD/YYYY</option>
              <option>YYYY-MM-DD</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t.fiscalYearStart}</label>
            <select className="border border-gray-300 rounded-md w-full p-2">
              <option>{language === "ar" ? "1 يناير" : "January 1"}</option>
              <option>{language === "ar" ? "1 يوليو" : "July 1"}</option>
            </select>
          </div>
        </div>
        
        <div>
          <label className="flex items-center">
            <input type="checkbox" className="h-4 w-4 text-primary border-gray-300 rounded mr-2" />
            <span className="text-sm">{t.enableNotifications}</span>
          </label>
        </div>
        
        <div className="flex justify-end">
          <button className="bg-primary text-white px-4 py-2 rounded-md">
            {t.saveSettings}
          </button>
        </div>
      </div>
    </>
  );
};

export default GeneralSettings;
