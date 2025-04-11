
import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Settings as SettingsIcon } from 'lucide-react';

const Settings = () => {
  return (
    <div className="p-6 max-w-7xl mx-auto rtl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">الإعدادات</h1>
      </div>

      <Tabs defaultValue="general">
        <TabsList className="mb-6">
          <TabsTrigger value="general">عام</TabsTrigger>
          <TabsTrigger value="company">بيانات الشركة</TabsTrigger>
          <TabsTrigger value="users">المستخدمين</TabsTrigger>
          <TabsTrigger value="backup">النسخ الاحتياطي</TabsTrigger>
        </TabsList>

        <div className="bg-white rounded-lg shadow p-6">
          <TabsContent value="general">
            <h2 className="text-lg font-semibold mb-4">الإعدادات العامة</h2>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">عملة النظام</label>
                  <select className="border border-gray-300 rounded-md w-full p-2">
                    <option>ريال سعودي (﷼)</option>
                    <option>دولار أمريكي ($)</option>
                    <option>يورو (€)</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">اللغة</label>
                  <select className="border border-gray-300 rounded-md w-full p-2">
                    <option>العربية</option>
                    <option>English</option>
                  </select>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">تنسيق التاريخ</label>
                  <select className="border border-gray-300 rounded-md w-full p-2">
                    <option>DD/MM/YYYY</option>
                    <option>MM/DD/YYYY</option>
                    <option>YYYY-MM-DD</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">بداية السنة المالية</label>
                  <select className="border border-gray-300 rounded-md w-full p-2">
                    <option>1 يناير</option>
                    <option>1 يوليو</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="flex items-center">
                  <input type="checkbox" className="h-4 w-4 text-primary border-gray-300 rounded mr-2" />
                  <span className="text-sm">تفعيل الإشعارات</span>
                </label>
              </div>
              
              <div className="flex justify-end">
                <button className="bg-primary text-white px-4 py-2 rounded-md">
                  حفظ الإعدادات
                </button>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="company">
            <h2 className="text-lg font-semibold mb-4">بيانات الشركة</h2>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">اسم الشركة</label>
                  <input type="text" className="border border-gray-300 rounded-md w-full p-2" placeholder="أدخل اسم الشركة" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">الرقم الضريبي</label>
                  <input type="text" className="border border-gray-300 rounded-md w-full p-2" placeholder="أدخل الرقم الضريبي" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">العنوان</label>
                <textarea className="border border-gray-300 rounded-md w-full p-2" rows={3} placeholder="أدخل عنوان الشركة"></textarea>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">رقم الهاتف</label>
                  <input type="text" className="border border-gray-300 rounded-md w-full p-2" placeholder="أدخل رقم الهاتف" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">البريد الإلكتروني</label>
                  <input type="email" className="border border-gray-300 rounded-md w-full p-2" placeholder="أدخل البريد الإلكتروني" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">الموقع الإلكتروني</label>
                  <input type="text" className="border border-gray-300 rounded-md w-full p-2" placeholder="أدخل الموقع الإلكتروني" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">شعار الشركة</label>
                <div className="flex items-center space-x-4 space-x-reverse">
                  <div className="h-20 w-20 border-2 border-dashed border-gray-300 rounded-md flex items-center justify-center">
                    <SettingsIcon className="h-8 w-8 text-gray-400" />
                  </div>
                  <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md">
                    اختيار ملف
                  </button>
                </div>
              </div>
              
              <div className="flex justify-end">
                <button className="bg-primary text-white px-4 py-2 rounded-md">
                  حفظ البيانات
                </button>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="users">
            <h2 className="text-lg font-semibold mb-4">إدارة المستخدمين</h2>
            
            <div className="space-y-6">
              <div className="flex justify-end mb-4">
                <button className="bg-primary text-white px-4 py-2 rounded-md">
                  إضافة مستخدم جديد
                </button>
              </div>
              
              <div className="border rounded-md overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        الاسم
                      </th>
                      <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        البريد الإلكتروني
                      </th>
                      <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        الصلاحية
                      </th>
                      <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        الحالة
                      </th>
                      <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        الإجراءات
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-medium text-gray-900">أحمد محمد</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500">ahmed@example.com</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">مدير</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                          نشط
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <button className="text-primary hover:text-primary-dark ml-2">تعديل</button>
                        <button className="text-red-600 hover:text-red-900">حذف</button>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-medium text-gray-900">سارة خالد</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500">sara@example.com</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">محاسب</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                          نشط
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <button className="text-primary hover:text-primary-dark ml-2">تعديل</button>
                        <button className="text-red-600 hover:text-red-900">حذف</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="backup">
            <h2 className="text-lg font-semibold mb-4">النسخ الاحتياطي واستعادة البيانات</h2>
            
            <div className="space-y-6">
              <div className="bg-gray-50 border rounded-md p-4">
                <h3 className="font-medium text-gray-900 mb-2">نسخ احتياطي للبيانات</h3>
                <p className="text-sm text-gray-500 mb-4">
                  قم بإنشاء نسخة احتياطية من بيانات النظام لاستخدامها في حالة فقدان البيانات. النسخة الاحتياطية تشمل جميع بيانات النظام.
                </p>
                <button className="bg-primary text-white px-4 py-2 rounded-md">
                  إنشاء نسخة احتياطية
                </button>
              </div>
              
              <div className="bg-gray-50 border rounded-md p-4">
                <h3 className="font-medium text-gray-900 mb-2">استعادة البيانات</h3>
                <p className="text-sm text-gray-500 mb-4">
                  استعادة البيانات من نسخة احتياطية سابقة. يرجى ملاحظة أن هذا سيؤدي إلى استبدال جميع البيانات الحالية.
                </p>
                <div className="flex items-center space-x-4 space-x-reverse">
                  <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md">
                    اختيار ملف
                  </button>
                  <button className="bg-yellow-600 text-white px-4 py-2 rounded-md" disabled>
                    استعادة البيانات
                  </button>
                </div>
              </div>
              
              <div className="bg-gray-50 border rounded-md p-4">
                <h3 className="font-medium text-gray-900 mb-2">النسخ الاحتياطي التلقائي</h3>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">
                    تمكين النسخ الاحتياطي التلقائي للبيانات بشكل يومي
                  </p>
                  <label className="flex items-center">
                    <input type="checkbox" className="h-4 w-4 text-primary border-gray-300 rounded mr-2" />
                    <span className="text-sm">تفعيل</span>
                  </label>
                </div>
              </div>
              
              <div className="border rounded-md overflow-hidden">
                <h3 className="font-medium text-gray-900 p-4 bg-gray-50 border-b">سجل النسخ الاحتياطي</h3>
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        اسم الملف
                      </th>
                      <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        تاريخ الإنشاء
                      </th>
                      <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        الحجم
                      </th>
                      <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        الإجراءات
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">backup_2023_04_15.zip</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500">15 أبريل 2023</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500">4.2 MB</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <button className="text-primary hover:text-primary-dark ml-2">تنزيل</button>
                        <button className="text-red-600 hover:text-red-900">حذف</button>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">backup_2023_04_08.zip</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500">8 أبريل 2023</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500">4.1 MB</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <button className="text-primary hover:text-primary-dark ml-2">تنزيل</button>
                        <button className="text-red-600 hover:text-red-900">حذف</button>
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
