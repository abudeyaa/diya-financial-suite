
import React from 'react';

interface TranslationProps {
  language: string;
  t: any;
}

const UserSettings = ({ language, t }: TranslationProps) => {
  return (
    <>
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
    </>
  );
};

export default UserSettings;
