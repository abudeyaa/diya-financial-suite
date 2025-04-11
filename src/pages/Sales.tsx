
import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ShoppingCart, AlertCircle, ArrowRight, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const Sales = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isCreatingInvoice, setIsCreatingInvoice] = useState(false);

  const { data: sales, isLoading, error } = useQuery({
    queryKey: ['sales'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('sales')
        .select(`
          *,
          customer:customer_id (name)
        `)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data;
    }
  });

  const handleCreateInvoice = async () => {
    setIsCreatingInvoice(true);
    try {
      const { data, error } = await supabase
        .from('sales')
        .insert({
          total_amount: 0,
          paid_amount: 0,
          status: 'pending',
          invoice_number: `INV-${Date.now().toString().slice(-6)}`
        })
        .select();
      
      if (error) throw error;
      
      if (data && data.length > 0) {
        toast({
          title: "تم بنجاح",
          description: "تم إنشاء فاتورة جديدة",
        });
        navigate(`/sales/edit/${data[0].id}`);
      }
    } catch (error) {
      console.error('Error creating invoice:', error);
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء إنشاء الفاتورة",
        variant: "destructive"
      });
    } finally {
      setIsCreatingInvoice(false);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto rtl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <Button 
            variant="ghost" 
            className="ml-2" 
            onClick={() => navigate('/')}
          >
            <ArrowRight className="ml-1" size={18} />
            <span>الرجوع</span>
          </Button>
          <h1 className="text-2xl font-bold">المبيعات</h1>
        </div>
        <Button 
          onClick={handleCreateInvoice}
          disabled={isCreatingInvoice}
        >
          {isCreatingInvoice ? (
            <>
              <span className="animate-spin mr-1">⏳</span>
              جاري الإنشاء...
            </>
          ) : (
            <>
              <Plus className="ml-1" size={18} />
              إضافة فاتورة جديدة
            </>
          )}
        </Button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden dark:bg-gray-800">
        {isLoading ? (
          <div className="p-8 text-center">
            <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
            <p>جاري تحميل بيانات المبيعات...</p>
          </div>
        ) : error ? (
          <div className="p-8 text-center">
            <AlertCircle className="h-10 w-10 text-red-500 mx-auto mb-4" />
            <p className="text-red-500">حدث خطأ أثناء تحميل البيانات</p>
          </div>
        ) : sales?.length === 0 ? (
          <div className="p-12 text-center">
            <ShoppingCart className="h-16 w-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-medium text-gray-900 mb-2 dark:text-gray-100">لا توجد مبيعات</h3>
            <p className="text-gray-500 mb-6 dark:text-gray-400">لم يتم تسجيل أي عمليات بيع بعد</p>
            <Button onClick={handleCreateInvoice} disabled={isCreatingInvoice}>
              {isCreatingInvoice ? "جاري الإنشاء..." : "إضافة أول فاتورة"}
            </Button>
          </div>
        ) : (
          <Table>
            <TableCaption>قائمة فواتير المبيعات</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead className="text-right">رقم الفاتورة</TableHead>
                <TableHead className="text-right">العميل</TableHead>
                <TableHead className="text-right">التاريخ</TableHead>
                <TableHead className="text-right">المبلغ الإجمالي</TableHead>
                <TableHead className="text-right">المدفوع</TableHead>
                <TableHead className="text-right">المتبقي</TableHead>
                <TableHead className="text-right">الحالة</TableHead>
                <TableHead className="text-right">الإجراءات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sales?.map((sale) => (
                <TableRow key={sale.id}>
                  <TableCell className="font-medium">{sale.invoice_number || 'بدون رقم'}</TableCell>
                  <TableCell>{sale.customer?.name || 'عميل نقدي'}</TableCell>
                  <TableCell>{new Date(sale.created_at).toLocaleDateString('ar-SA')}</TableCell>
                  <TableCell>{sale.total_amount} ريال</TableCell>
                  <TableCell>{sale.paid_amount} ريال</TableCell>
                  <TableCell>{(sale.total_amount - sale.paid_amount).toFixed(2)} ريال</TableCell>
                  <TableCell>
                    {sale.status === 'completed' ? (
                      <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">مكتملة</span>
                    ) : sale.status === 'pending' ? (
                      <span className="px-2 py-1 rounded-full text-xs bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100">معلقة</span>
                    ) : (
                      <span className="px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
                        {sale.status}
                      </span>
                    )}
                  </TableCell>
                  <TableCell>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => navigate(`/sales/edit/${sale.id}`)}
                    >
                      تعديل
                    </Button>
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

export default Sales;
