
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowRight, Plus, Trash2 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const SalesEdit = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<any[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [price, setPrice] = useState<number>(0);
  const [customerId, setCustomerId] = useState<string | null>(null);
  const [invoice, setInvoice] = useState<any>({
    invoice_number: '',
    total_amount: 0,
    paid_amount: 0,
    notes: '',
    status: 'pending'
  });

  // استخدام useQueryClient للتحديث بعد الحفظ
  const queryClient = useQueryClient();

  // Fetch invoice data
  const { data: invoiceData, isLoading: isLoadingInvoice } = useQuery({
    queryKey: ['sales', id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('sales')
        .select('*')
        .eq('id', id)
        .single();
      
      if (error) throw error;
      return data;
    },
    enabled: !!id,
  });

  // Fetch invoice items
  const { data: invoiceItems, isLoading: isLoadingItems, refetch: refetchItems } = useQuery({
    queryKey: ['sale_items', id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('sale_items')
        .select(`
          *,
          product:product_id (id, name, price)
        `)
        .eq('sale_id', id);
      
      if (error) throw error;
      return data;
    },
    enabled: !!id,
  });

  // Fetch products
  const { data: products, isLoading: isLoadingProducts } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('name');
      
      if (error) throw error;
      return data;
    },
  });

  // Fetch customers
  const { data: customers, isLoading: isLoadingCustomers } = useQuery({
    queryKey: ['customers'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('customers')
        .select('*')
        .order('name');
      
      if (error) throw error;
      return data;
    },
  });

  useEffect(() => {
    if (invoiceData) {
      setInvoice({
        invoice_number: invoiceData.invoice_number || '',
        total_amount: invoiceData.total_amount || 0,
        paid_amount: invoiceData.paid_amount || 0,
        notes: invoiceData.notes || '',
        status: invoiceData.status || 'pending'
      });
      setCustomerId(invoiceData.customer_id);
    }
  }, [invoiceData]);

  useEffect(() => {
    if (invoiceItems) {
      setItems(invoiceItems);
    }
  }, [invoiceItems]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInvoice({ ...invoice, [name]: value });
  };

  const handleProductChange = (value: string) => {
    setSelectedProduct(value);
    
    if (products) {
      const product = products.find(p => p.id === value);
      if (product) {
        setPrice(product.price);
      }
    }
  };

  // استخدام useMutation لإضافة عنصر
  const addItemMutation = useMutation({
    mutationFn: async () => {
      if (!selectedProduct || quantity <= 0) {
        throw new Error("يرجى اختيار منتج وتحديد كمية صحيحة");
      }

      const total = price * quantity;
      
      const { data, error } = await supabase
        .from('sale_items')
        .insert({
          sale_id: id,
          product_id: selectedProduct,
          quantity: quantity,
          price: price,
          total: total
        })
        .select();
      
      if (error) throw error;
      
      // تحديث إجمالي الفاتورة
      const newTotal = invoice.total_amount + total;
      const { error: updateError } = await supabase
        .from('sales')
        .update({ total_amount: newTotal })
        .eq('id', id);
      
      if (updateError) throw updateError;
      
      return { item: data[0], newTotal };
    },
    onSuccess: (data) => {
      // تحديث حالة الإستعلامات
      queryClient.invalidateQueries({ queryKey: ['sale_items', id] });
      queryClient.invalidateQueries({ queryKey: ['sales', id] });
      
      // تحديث الحالة المحلية
      setInvoice({ ...invoice, total_amount: data.newTotal });
      
      // إعادة تعيين النموذج
      setSelectedProduct(null);
      setQuantity(1);
      setPrice(0);
      
      toast({
        title: "تم بنجاح",
        description: "تمت إضافة المنتج إلى الفاتورة",
      });
    },
    onError: (error) => {
      console.error('Error adding item:', error);
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء إضافة المنتج",
        variant: "destructive"
      });
    }
  });

  // استخدام useMutation لحذف عنصر
  const removeItemMutation = useMutation({
    mutationFn: async ({ itemId, itemTotal }: { itemId: string, itemTotal: number }) => {
      const { error } = await supabase
        .from('sale_items')
        .delete()
        .eq('id', itemId);
      
      if (error) throw error;
      
      // تحديث إجمالي الفاتورة
      const newTotal = invoice.total_amount - itemTotal;
      const { error: updateError } = await supabase
        .from('sales')
        .update({ total_amount: newTotal })
        .eq('id', id);
      
      if (updateError) throw updateError;
      
      return { itemId, newTotal };
    },
    onSuccess: (data) => {
      // تحديث حالة الإستعلامات
      queryClient.invalidateQueries({ queryKey: ['sale_items', id] });
      queryClient.invalidateQueries({ queryKey: ['sales', id] });
      
      // تحديث الحالة المحلية
      setInvoice({ ...invoice, total_amount: data.newTotal });
      
      toast({
        title: "تم بنجاح",
        description: "تمت إزالة المنتج من الفاتورة",
      });
    },
    onError: (error) => {
      console.error('Error removing item:', error);
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء إزالة المنتج",
        variant: "destructive"
      });
    }
  });

  // استخدام useMutation لحفظ الفاتورة
  const saveInvoiceMutation = useMutation({
    mutationFn: async () => {
      const { error } = await supabase
        .from('sales')
        .update({
          invoice_number: invoice.invoice_number,
          customer_id: customerId,
          paid_amount: parseFloat(invoice.paid_amount),
          notes: invoice.notes,
          status: invoice.status
        })
        .eq('id', id);
      
      if (error) throw error;
      
      return { success: true };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sales'] });
      queryClient.invalidateQueries({ queryKey: ['sales', id] });
      
      toast({
        title: "تم بنجاح",
        description: "تم حفظ الفاتورة بنجاح",
      });
      
      setTimeout(() => {
        navigate('/sales');
      }, 1500);
    },
    onError: (error) => {
      console.error('Error saving invoice:', error);
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء حفظ الفاتورة",
        variant: "destructive"
      });
    }
  });

  const handleAddItem = () => {
    addItemMutation.mutate();
  };

  const handleRemoveItem = (itemId: string, itemTotal: number) => {
    removeItemMutation.mutate({ itemId, itemTotal });
  };

  const handleSaveInvoice = () => {
    saveInvoiceMutation.mutate();
  };

  if (isLoadingInvoice) {
    return (
      <div className="p-6 text-center">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
        <p>جاري تحميل بيانات الفاتورة...</p>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto rtl">
      <div className="flex items-center mb-6">
        <Button 
          variant="ghost" 
          className="ml-2" 
          onClick={() => navigate('/sales')}
        >
          <ArrowRight className="ml-1" size={18} />
          <span>الرجوع</span>
        </Button>
        <h1 className="text-2xl font-bold">
          تعديل الفاتورة {invoice.invoice_number}
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow p-4 dark:bg-gray-800">
          <h2 className="text-lg font-medium mb-4">معلومات الفاتورة</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">رقم الفاتورة</label>
              <Input
                name="invoice_number"
                value={invoice.invoice_number}
                onChange={handleInputChange}
                placeholder="رقم الفاتورة"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">العميل</label>
              <Select value={customerId || ''} onValueChange={setCustomerId}>
                <SelectTrigger>
                  <SelectValue placeholder="اختر العميل" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cash">عميل نقدي</SelectItem>
                  {customers?.map((customer) => (
                    <SelectItem key={customer.id} value={customer.id}>
                      {customer.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">الحالة</label>
              <Select 
                value={invoice.status} 
                onValueChange={(value) => setInvoice({ ...invoice, status: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="اختر الحالة" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">معلقة</SelectItem>
                  <SelectItem value="completed">مكتملة</SelectItem>
                  <SelectItem value="cancelled">ملغية</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">المبلغ المدفوع</label>
              <Input
                name="paid_amount"
                type="number"
                value={invoice.paid_amount}
                onChange={handleInputChange}
                placeholder="المبلغ المدفوع"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">ملاحظات</label>
              <Input
                name="notes"
                value={invoice.notes}
                onChange={handleInputChange}
                placeholder="ملاحظات"
              />
            </div>
          </div>
        </div>
        
        <div className="md:col-span-2 bg-white rounded-lg shadow p-4 dark:bg-gray-800">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-medium">العناصر</h2>
            <div className="flex items-end space-x-2 space-x-reverse">
              <div>
                <label className="block text-sm font-medium mb-1">السعر</label>
                <Input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(parseFloat(e.target.value))}
                  placeholder="السعر"
                  className="w-24"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">الكمية</label>
                <Input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                  placeholder="الكمية"
                  className="w-24"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">المنتج</label>
                <Select value={selectedProduct || ''} onValueChange={handleProductChange}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="اختر منتج" />
                  </SelectTrigger>
                  <SelectContent>
                    {products?.map((product) => (
                      <SelectItem key={product.id} value={product.id}>
                        {product.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleAddItem} disabled={addItemMutation.isPending || !selectedProduct}>
                {addItemMutation.isPending ? (
                  <span>جاري الإضافة...</span>
                ) : (
                  <>
                    <Plus size={16} className="ml-1" />
                    إضافة
                  </>
                )}
              </Button>
            </div>
          </div>
          
          {isLoadingItems ? (
            <div className="text-center py-4">
              <div className="animate-spin h-6 w-6 border-4 border-primary border-t-transparent rounded-full mx-auto mb-2"></div>
              <p className="text-sm">جاري تحميل العناصر...</p>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-8 border rounded-lg">
              <p className="text-gray-500 mb-2 dark:text-gray-400">لا توجد عناصر في الفاتورة</p>
              <p className="text-sm text-gray-400 dark:text-gray-500">قم بإضافة منتجات باستخدام النموذج أعلاه</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-right">المنتج</TableHead>
                    <TableHead className="text-right">الكمية</TableHead>
                    <TableHead className="text-right">السعر</TableHead>
                    <TableHead className="text-right">الإجمالي</TableHead>
                    <TableHead className="text-right"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {items.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">
                        {item.product?.name || 'منتج محذوف'}
                      </TableCell>
                      <TableCell>{item.quantity}</TableCell>
                      <TableCell>{item.price} ريال</TableCell>
                      <TableCell>{item.total} ريال</TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleRemoveItem(item.id, item.total)}
                          className="text-red-500 hover:text-red-700 hover:bg-red-100"
                          disabled={removeItemMutation.isPending}
                        >
                          <Trash2 size={16} />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
          
          <div className="mt-6 border-t pt-4">
            <div className="flex justify-between mb-2">
              <span className="font-medium">الإجمالي:</span>
              <span className="font-bold">{invoice.total_amount} ريال</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="font-medium">المدفوع:</span>
              <span>{invoice.paid_amount} ريال</span>
            </div>
            <div className="flex justify-between font-medium">
              <span>المتبقي:</span>
              <span className={invoice.total_amount - invoice.paid_amount > 0 ? 'text-red-600' : 'text-green-600'}>
                {(invoice.total_amount - invoice.paid_amount).toFixed(2)} ريال
              </span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex justify-end mt-6">
        <Button
          variant="outline"
          className="ml-2"
          onClick={() => navigate('/sales')}
        >
          إلغاء
        </Button>
        <Button
          onClick={handleSaveInvoice}
          disabled={saveInvoiceMutation.isPending}
        >
          {saveInvoiceMutation.isPending ? (
            <>
              <span className="animate-spin mr-1">⏳</span>
              جاري الحفظ...
            </>
          ) : (
            'حفظ الفاتورة'
          )}
        </Button>
      </div>
    </div>
  );
};

export default SalesEdit;
