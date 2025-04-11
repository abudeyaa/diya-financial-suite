
import React from 'react';

interface TranslationProps {
  language: string;
  t: any;
}

const BackupSettings = ({ language, t }: TranslationProps) => {
  return (
    <>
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
    </>
  );
};

export default BackupSettings;
