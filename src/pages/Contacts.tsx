
import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Users, AlertCircle } from 'lucide-react';

const Contacts = () => {
  const [activeTab, setActiveTab] = useState('customers');

  const { data: customers, isLoading: customersLoading, error: customersError } = useQuery({
    queryKey: ['customers'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('customers')
        .select('*')
        .order('name');
      
      if (error) throw error;
      return data;
    }
  });

  const { data: suppliers, isLoading: suppliersLoading, error: suppliersError } = useQuery({
    queryKey: ['suppliers'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('suppliers')
        .select('*')
        .order('name');
      
      if (error) throw error;
      return data;
    }
  });

  return (
    <div className="p-6 max-w-7xl mx-auto rtl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">العملاء والموردين</h1>
      </div>

      <Tabs defaultValue="customers" onValueChange={setActiveTab} value={activeTab}>
        <div className="flex justify-between items-center mb-4">
          <TabsList>
            <TabsTrigger value="customers">العملاء</TabsTrigger>
            <TabsTrigger value="suppliers">الموردين</TabsTrigger>
          </TabsList>
          <button className="bg-primary text-white px-4 py-2 rounded-md">
            {activeTab === 'customers' ? 'إضافة عميل جديد' : 'إضافة مورد جديد'}
          </button>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <TabsContent value="customers">
            {customersLoading ? (
              <div className="p-8 text-center">
                <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                <p>جاري تحميل بيانات العملاء...</p>
              </div>
            ) : customersError ? (
              <div className="p-8 text-center">
                <AlertCircle className="h-10 w-10 text-red-500 mx-auto mb-4" />
                <p className="text-red-500">حدث خطأ أثناء تحميل البيانات</p>
              </div>
            ) : customers?.length === 0 ? (
              <div className="p-12 text-center">
                <Users className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">لا يوجد عملاء</h3>
                <p className="text-gray-500 mb-6">لم يتم إضافة أي عملاء بعد</p>
                <button className="bg-primary text-white px-4 py-2 rounded-md">
                  إضافة أول عميل
                </button>
              </div>
            ) : (
              <Table>
                <TableCaption>قائمة العملاء</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-right">الاسم</TableHead>
                    <TableHead className="text-right">رقم الهاتف</TableHead>
                    <TableHead className="text-right">البريد الإلكتروني</TableHead>
                    <TableHead className="text-right">العنوان</TableHead>
                    <TableHead className="text-right">الرصيد</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {customers?.map((customer) => (
                    <TableRow key={customer.id}>
                      <TableCell className="font-medium">{customer.name}</TableCell>
                      <TableCell>{customer.phone || '-'}</TableCell>
                      <TableCell>{customer.email || '-'}</TableCell>
                      <TableCell>{customer.address || '-'}</TableCell>
                      <TableCell>{customer.balance} ريال</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </TabsContent>

          <TabsContent value="suppliers">
            {suppliersLoading ? (
              <div className="p-8 text-center">
                <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                <p>جاري تحميل بيانات الموردين...</p>
              </div>
            ) : suppliersError ? (
              <div className="p-8 text-center">
                <AlertCircle className="h-10 w-10 text-red-500 mx-auto mb-4" />
                <p className="text-red-500">حدث خطأ أثناء تحميل البيانات</p>
              </div>
            ) : suppliers?.length === 0 ? (
              <div className="p-12 text-center">
                <Users className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">لا يوجد موردين</h3>
                <p className="text-gray-500 mb-6">لم يتم إضافة أي موردين بعد</p>
                <button className="bg-primary text-white px-4 py-2 rounded-md">
                  إضافة أول مورد
                </button>
              </div>
            ) : (
              <Table>
                <TableCaption>قائمة الموردين</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-right">الاسم</TableHead>
                    <TableHead className="text-right">رقم الهاتف</TableHead>
                    <TableHead className="text-right">البريد الإلكتروني</TableHead>
                    <TableHead className="text-right">العنوان</TableHead>
                    <TableHead className="text-right">الرصيد</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {suppliers?.map((supplier) => (
                    <TableRow key={supplier.id}>
                      <TableCell className="font-medium">{supplier.name}</TableCell>
                      <TableCell>{supplier.phone || '-'}</TableCell>
                      <TableCell>{supplier.email || '-'}</TableCell>
                      <TableCell>{supplier.address || '-'}</TableCell>
                      <TableCell>{supplier.balance} ريال</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
};

export default Contacts;
