
import React, { useEffect, useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Settings as SettingsIcon } from 'lucide-react';

const Settings = () => {
  const [language, setLanguage] = useState("ar");

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") || "ar";
    setLanguage(savedLanguage);
  }, []);
  
  const translations = {
    ar: {
      settings: "الإعدادات",
      general: "عام",
      company: "بيانات الشركة",
      users: "المستخدمين",
      backup: "النسخ الاحتياطي",
      generalSettings: "الإعدادات العامة",
      currency: "عملة النظام",
      languageLabel: "اللغة",
      dateFormat: "تنسيق التاريخ",
      fiscalYearStart: "بداية السنة المالية",
      enableNotifications: "تفعيل الإشعارات",
      saveSettings: "حفظ الإعدادات",
      companyData: "بيانات الشركة",
      companyName: "اسم الشركة",
      taxId: "الرقم الضريبي",
      address: "العنوان",
      phone: "رقم الهاتف",
      email: "البريد الإلكتروني",
      website: "الموقع الإلكتروني",
      companyLogo: "شعار الشركة",
      chooseFile: "اختيار ملف",
      saveData: "حفظ البيانات",
      userManagement: "إدارة المستخدمين",
      addNewUser: "إضافة مستخدم جديد",
      name: "الاسم",
      role: "الصلاحية",
      status: "الحالة",
      actions: "الإجراءات",
      active: "نشط",
      edit: "تعديل",
      delete: "حذف",
      backupRestore: "النسخ الاحتياطي واستعادة البيانات",
      createBackup: "نسخ احتياطي للبيانات",
      backupDescription: "قم بإنشاء نسخة احتياطية من بيانات النظام لاستخدامها في حالة فقدان البيانات. النسخة الاحتياطية تشمل جميع بيانات النظام.",
      createBackupButton: "إنشاء نسخة احتياطية",
      restoreData: "استعادة البيانات",
      restoreDescription: "استعادة البيانات من نسخة احتياطية سابقة. يرجى ملاحظة أن هذا سيؤدي إلى استبدال جميع البيانات الحالية.",
      restoreDataButton: "استعادة البيانات",
      autoBackup: "النسخ الاحتياطي التلقائي",
      enableDailyBackup: "تمكين النسخ الاحتياطي التلقائي للبيانات بشكل يومي",
      enable: "تفعيل",
      backupLog: "سجل النسخ الاحتياطي",
      fileName: "اسم الملف",
      creationDate: "تاريخ الإنشاء",
      size: "الحجم",
      download: "تنزيل"
    },
    en: {
      settings: "Settings",
      general: "General",
      company: "Company",
      users: "Users",
      backup: "Backup",
      generalSettings: "General Settings",
      currency: "System Currency",
      languageLabel: "Language",
      dateFormat: "Date Format",
      fiscalYearStart: "Fiscal Year Start",
      enableNotifications: "Enable Notifications",
      saveSettings: "Save Settings",
      companyData: "Company Data",
      companyName: "Company Name",
      taxId: "Tax ID",
      address: "Address",
      phone: "Phone Number",
      email: "Email",
      website: "Website",
      companyLogo: "Company Logo",
      chooseFile: "Choose File",
      saveData: "Save Data",
      userManagement: "User Management",
      addNewUser: "Add New User",
      name: "Name",
      role: "Role",
      status: "Status",
      actions: "Actions",
      active: "Active",
      edit: "Edit",
      delete: "Delete",
      backupRestore: "Backup and Restore",
      createBackup: "Backup Data",
      backupDescription: "Create a backup of your system data to use in case of data loss. The backup includes all system data.",
      createBackupButton: "Create Backup",
      restoreData: "Restore Data",
      restoreDescription: "Restore data from a previous backup. Please note that this will replace all current data.",
      restoreDataButton: "Restore Data",
      autoBackup: "Automatic Backup",
      enableDailyBackup: "Enable automatic daily data backup",
      enable: "Enable",
      backupLog: "Backup History",
      fileName: "File Name",
      creationDate: "Creation Date",
      size: "Size",
      download: "Download"
    }
  };

  const t = translations[language as keyof typeof translations];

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
                      setLanguage(e.target.value);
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
          </TabsContent>
          
          <TabsContent value="company">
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
          </TabsContent>
          
          <TabsContent value="users">
            <h2 className="text-lg font-semibold mb-4">{t.userManagement}</h2>
            
            <div className="space-y-6">
              <div className="flex justify-end mb-4">
                <button className="bg-primary text-white px-4 py-2 rounded-md">
                  {t.addNewUser}
                </button>
              </div>
              
              <div className="border rounded-md overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className={`px-6 py-3 ${language === "ar" ? "text-right" : "text-left"} text-xs font-medium text-gray-500 uppercase tracking-wider`}>
                        {t.name}
                      </th>
                      <th scope="col" className={`px-6 py-3 ${language === "ar" ? "text-right" : "text-left"} text-xs font-medium text-gray-500 uppercase tracking-wider`}>
                        {t.email}
                      </th>
                      <th scope="col" className={`px-6 py-3 ${language === "ar" ? "text-right" : "text-left"} text-xs font-medium text-gray-500 uppercase tracking-wider`}>
                        {t.role}
                      </th>
                      <th scope="col" className={`px-6 py-3 ${language === "ar" ? "text-right" : "text-left"} text-xs font-medium text-gray-500 uppercase tracking-wider`}>
                        {t.status}
                      </th>
                      <th scope="col" className={`px-6 py-3 ${language === "ar" ? "text-right" : "text-left"} text-xs font-medium text-gray-500 uppercase tracking-wider`}>
                        {t.actions}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-medium text-gray-900">{language === "ar" ? "أحمد محمد" : "Ahmed Mohammed"}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500">ahmed@example.com</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{language === "ar" ? "مدير" : "Manager"}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                          {t.active}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <button className={`text-primary hover:text-primary-dark ${language === "ar" ? "ml-2" : "mr-2"}`}>{t.edit}</button>
                        <button className="text-red-600 hover:text-red-900">{t.delete}</button>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-medium text-gray-900">{language === "ar" ? "سارة خالد" : "Sara Khalid"}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500">sara@example.com</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{language === "ar" ? "محاسب" : "Accountant"}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                          {t.active}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <button className={`text-primary hover:text-primary-dark ${language === "ar" ? "ml-2" : "mr-2"}`}>{t.edit}</button>
                        <button className="text-red-600 hover:text-red-900">{t.delete}</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="backup">
            <h2 className="text-lg font-semibold mb-4">{t.backupRestore}</h2>
            
            <div className="space-y-6">
              <div className="bg-gray-50 border rounded-md p-4">
                <h3 className="font-medium text-gray-900 mb-2">{t.createBackup}</h3>
                <p className="text-sm text-gray-500 mb-4">
                  {t.backupDescription}
                </p>
                <button className="bg-primary text-white px-4 py-2 rounded-md">
                  {t.createBackupButton}
                </button>
              </div>
              
              <div className="bg-gray-50 border rounded-md p-4">
                <h3 className="font-medium text-gray-900 mb-2">{t.restoreData}</h3>
                <p className="text-sm text-gray-500 mb-4">
                  {t.restoreDescription}
                </p>
                <div className={`flex items-center ${language === "ar" ? "space-x-4 space-x-reverse" : "space-x-4"}`}>
                  <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md">
                    {t.chooseFile}
                  </button>
                  <button className="bg-yellow-600 text-white px-4 py-2 rounded-md" disabled>
                    {t.restoreDataButton}
                  </button>
                </div>
              </div>
              
              <div className="bg-gray-50 border rounded-md p-4">
                <h3 className="font-medium text-gray-900 mb-2">{t.autoBackup}</h3>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">
                    {t.enableDailyBackup}
                  </p>
                  <label className="flex items-center">
                    <input type="checkbox" className="h-4 w-4 text-primary border-gray-300 rounded mr-2" />
                    <span className="text-sm">{t.enable}</span>
                  </label>
                </div>
              </div>
              
              <div className="border rounded-md overflow-hidden">
                <h3 className="font-medium text-gray-900 p-4 bg-gray-50 border-b">{t.backupLog}</h3>
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className={`px-6 py-3 ${language === "ar" ? "text-right" : "text-left"} text-xs font-medium text-gray-500 uppercase tracking-wider`}>
                        {t.fileName}
                      </th>
                      <th scope="col" className={`px-6 py-3 ${language === "ar" ? "text-right" : "text-left"} text-xs font-medium text-gray-500 uppercase tracking-wider`}>
                        {t.creationDate}
                      </th>
                      <th scope="col" className={`px-6 py-3 ${language === "ar" ? "text-right" : "text-left"} text-xs font-medium text-gray-500 uppercase tracking-wider`}>
                        {t.size}
                      </th>
                      <th scope="col" className={`px-6 py-3 ${language === "ar" ? "text-right" : "text-left"} text-xs font-medium text-gray-500 uppercase tracking-wider`}>
                        {t.actions}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">backup_2023_04_15.zip</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500">{language === "ar" ? "15 أبريل 2023" : "April 15, 2023"}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500">4.2 MB</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <button className={`text-primary hover:text-primary-dark ${language === "ar" ? "ml-2" : "mr-2"}`}>{t.download}</button>
                        <button className="text-red-600 hover:text-red-900">{t.delete}</button>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">backup_2023_04_08.zip</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500">{language === "ar" ? "8 أبريل 2023" : "April 8, 2023"}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500">4.1 MB</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <button className={`text-primary hover:text-primary-dark ${language === "ar" ? "ml-2" : "mr-2"}`}>{t.download}</button>
                        <button className="text-red-600 hover:text-red-900">{t.delete}</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
};

export default Settings;
