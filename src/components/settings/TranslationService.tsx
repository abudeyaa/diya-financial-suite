
import React from 'react';

interface Translations {
  ar: {
    [key: string]: string;
  };
  en: {
    [key: string]: string;
  };
}

export const useTranslations = (language: string) => {
  const translations: Translations = {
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

  return translations[language as keyof typeof translations] || translations.ar;
};
