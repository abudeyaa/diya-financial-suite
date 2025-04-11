
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Store, AlertCircle } from 'lucide-react';

const Purchases = () => {
  const { data: purchases, isLoading, error } = useQuery({
    queryKey: ['purchases'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('purchases')
        .select(`
          *,
          supplier:supplier_id (name)
        `)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data;
    }
  });

  return (
    <div className="p-6 max-w-7xl mx-auto rtl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">المشتريات</h1>
        <button className="bg-primary text-white px-4 py-2 rounded-md">
          إضافة فاتورة جديدة
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center">
            <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
            <p>جاري تحميل بيانات المشتريات...</p>
          </div>
        ) : error ? (
          <div className="p-8 text-center">
            <AlertCircle className="h-10 w-10 text-red-500 mx-auto mb-4" />
            <p className="text-red-500">حدث خطأ أثناء تحميل البيانات</p>
          </div>
        ) : purchases?.length === 0 ? (
          <div className="p-12 text-center">
            <Store className="h-16 w-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">لا توجد مشتريات</h3>
            <p className="text-gray-500 mb-6">لم يتم تسجيل أي عمليات شراء بعد</p>
            <button className="bg-primary text-white px-4 py-2 rounded-md">
              إضافة أول فاتورة
            </button>
          </div>
        ) : (
          <Table>
            <TableCaption>قائمة فواتير المشتريات</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead className="text-right">رقم الفاتورة</TableHead>
                <TableHead className="text-right">المورد</TableHead>
                <TableHead className="text-right">التاريخ</TableHead>
                <TableHead className="text-right">المبلغ الإجمالي</TableHead>
                <TableHead className="text-right">المدفوع</TableHead>
                <TableHead className="text-right">المتبقي</TableHead>
                <TableHead className="text-right">الحالة</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {purchases?.map((purchase) => (
                <TableRow key={purchase.id}>
                  <TableCell className="font-medium">{purchase.invoice_number || 'بدون رقم'}</TableCell>
                  <TableCell>{purchase.supplier?.name || 'مورد غير محدد'}</TableCell>
                  <TableCell>{new Date(purchase.created_at).toLocaleDateString('ar-SA')}</TableCell>
                  <TableCell>{purchase.total_amount} ريال</TableCell>
                  <TableCell>{purchase.paid_amount} ريال</TableCell>
                  <TableCell>{(purchase.total_amount - purchase.paid_amount).toFixed(2)} ريال</TableCell>
                  <TableCell>
                    {purchase.status === 'completed' ? (
                      <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">مكتملة</span>
                    ) : purchase.status === 'pending' ? (
                      <span className="px-2 py-1 rounded-full text-xs bg-yellow-100 text-yellow-800">معلقة</span>
                    ) : (
                      <span className="px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-800">
                        {purchase.status}
                      </span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
};

export default Purchases;
