
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { CreditCard, AlertCircle } from 'lucide-react';

const Finance = () => {
  const { data: transactions, isLoading, error } = useQuery({
    queryKey: ['transactions'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data;
    }
  });

  return (
    <div className="p-6 max-w-7xl mx-auto rtl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">الحسابات المالية</h1>
        <div className="space-x-2 space-x-reverse rtl">
          <button className="bg-green-600 text-white px-4 py-2 rounded-md">
            إضافة إيراد
          </button>
          <button className="bg-red-600 text-white px-4 py-2 rounded-md">
            إضافة مصروف
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-500 mb-2">الإيرادات</h3>
          <div className="text-2xl font-bold text-green-600">
            {transactions 
              ? transactions
                  .filter(t => t.type === 'income')
                  .reduce((sum, t) => sum + Number(t.amount), 0)
                  .toFixed(2) + ' ريال'
              : '0.00 ريال'
            }
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-500 mb-2">المصروفات</h3>
          <div className="text-2xl font-bold text-red-600">
            {transactions 
              ? transactions
                  .filter(t => t.type === 'expense')
                  .reduce((sum, t) => sum + Number(t.amount), 0)
                  .toFixed(2) + ' ريال'
              : '0.00 ريال'
            }
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-500 mb-2">الرصيد الحالي</h3>
          <div className="text-2xl font-bold">
            {transactions 
              ? (transactions
                  .filter(t => t.type === 'income')
                  .reduce((sum, t) => sum + Number(t.amount), 0) -
                 transactions
                  .filter(t => t.type === 'expense')
                  .reduce((sum, t) => sum + Number(t.amount), 0)
                ).toFixed(2) + ' ريال'
              : '0.00 ريال'
            }
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center">
            <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
            <p>جاري تحميل البيانات المالية...</p>
          </div>
        ) : error ? (
          <div className="p-8 text-center">
            <AlertCircle className="h-10 w-10 text-red-500 mx-auto mb-4" />
            <p className="text-red-500">حدث خطأ أثناء تحميل البيانات</p>
          </div>
        ) : transactions?.length === 0 ? (
          <div className="p-12 text-center">
            <CreditCard className="h-16 w-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">لا توجد حركات مالية</h3>
            <p className="text-gray-500 mb-6">لم يتم تسجيل أي حركات مالية بعد</p>
          </div>
        ) : (
          <Table>
            <TableCaption>سجل الحركات المالية</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead className="text-right">التاريخ</TableHead>
                <TableHead className="text-right">النوع</TableHead>
                <TableHead className="text-right">المبلغ</TableHead>
                <TableHead className="text-right">التفاصيل</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions?.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell>{new Date(transaction.created_at).toLocaleDateString('ar-SA')}</TableCell>
                  <TableCell>
                    {transaction.type === 'income' ? (
                      <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">إيراد</span>
                    ) : (
                      <span className="px-2 py-1 rounded-full text-xs bg-red-100 text-red-800">مصروف</span>
                    )}
                  </TableCell>
                  <TableCell className={transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}>
                    {transaction.amount} ريال
                  </TableCell>
                  <TableCell>{transaction.notes || '-'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
};

export default Finance;
