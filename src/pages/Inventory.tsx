
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Package, AlertCircle } from 'lucide-react';

const Inventory = () => {
  const { data: products, isLoading, error } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('name');
      
      if (error) throw error;
      return data;
    }
  });

  return (
    <div className="p-6 max-w-7xl mx-auto rtl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">المخزون</h1>
        <button className="bg-primary text-white px-4 py-2 rounded-md">
          إضافة منتج جديد
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center">
            <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
            <p>جاري تحميل بيانات المخزون...</p>
          </div>
        ) : error ? (
          <div className="p-8 text-center">
            <AlertCircle className="h-10 w-10 text-red-500 mx-auto mb-4" />
            <p className="text-red-500">حدث خطأ أثناء تحميل البيانات</p>
          </div>
        ) : products?.length === 0 ? (
          <div className="p-12 text-center">
            <Package className="h-16 w-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">لا توجد منتجات</h3>
            <p className="text-gray-500 mb-6">لم يتم إضافة أي منتجات بعد للمخزون</p>
            <button className="bg-primary text-white px-4 py-2 rounded-md">
              إضافة أول منتج
            </button>
          </div>
        ) : (
          <Table>
            <TableCaption>قائمة المنتجات في المخزون</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead className="text-right">اسم المنتج</TableHead>
                <TableHead className="text-right">الكمية</TableHead>
                <TableHead className="text-right">سعر البيع</TableHead>
                <TableHead className="text-right">سعر التكلفة</TableHead>
                <TableHead className="text-right">الحد الأدنى</TableHead>
                <TableHead className="text-right">الحالة</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products?.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>{product.quantity}</TableCell>
                  <TableCell>{product.price} ريال</TableCell>
                  <TableCell>{product.cost} ريال</TableCell>
                  <TableCell>{product.min_quantity}</TableCell>
                  <TableCell>
                    {product.quantity <= product.min_quantity ? (
                      <span className="px-2 py-1 rounded-full text-xs bg-red-100 text-red-800">منخفض</span>
                    ) : (
                      <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">متوفر</span>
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

export default Inventory;
