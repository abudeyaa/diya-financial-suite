
import React from 'react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { 
  AlertCircle, 
  CheckCircle2, 
  Plus, 
  Edit, 
  Trash2 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// Sample inventory data
const inventoryItems = [
  { id: 1, name: 'منتج A', category: 'إلكترونيات', quantity: 145, status: 'متوفر', price: 1200 },
  { id: 2, name: 'منتج B', category: 'أجهزة', quantity: 32, status: 'منخفض', price: 850 },
  { id: 3, name: 'منتج C', category: 'أثاث', quantity: 0, status: 'غير متوفر', price: 3500 },
  { id: 4, name: 'منتج D', category: 'إلكترونيات', quantity: 78, status: 'متوفر', price: 650 },
  { id: 5, name: 'منتج E', category: 'أجهزة', quantity: 12, status: 'منخفض', price: 1450 },
];

const InventoryTable: React.FC = () => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>المخزون</CardTitle>
        <Button size="sm">
          <Plus size={16} className="ml-2" />
          إضافة منتج
        </Button>
      </CardHeader>
      <CardContent>
        <Table className="rtl">
          <TableHeader>
            <TableRow>
              <TableHead>المنتج</TableHead>
              <TableHead>الفئة</TableHead>
              <TableHead>الكمية</TableHead>
              <TableHead>الحالة</TableHead>
              <TableHead>السعر</TableHead>
              <TableHead>الإجراءات</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inventoryItems.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.name}</TableCell>
                <TableCell>{item.category}</TableCell>
                <TableCell>{item.quantity}</TableCell>
                <TableCell>
                  <div className="flex items-center">
                    {item.status === 'متوفر' && (
                      <span className="flex items-center text-green-600">
                        <CheckCircle2 size={14} className="ml-1" />
                        {item.status}
                      </span>
                    )}
                    {item.status === 'منخفض' && (
                      <span className="flex items-center text-amber-500">
                        <AlertCircle size={14} className="ml-1" />
                        {item.status}
                      </span>
                    )}
                    {item.status === 'غير متوفر' && (
                      <span className="flex items-center text-red-500">
                        <AlertCircle size={14} className="ml-1" />
                        {item.status}
                      </span>
                    )}
                  </div>
                </TableCell>
                <TableCell>{item.price} ر.س</TableCell>
                <TableCell>
                  <div className="flex space-x-2 space-x-reverse">
                    <Button variant="outline" size="sm">
                      <Edit size={14} />
                    </Button>
                    <Button variant="outline" size="sm" className="text-red-500 hover:text-red-600">
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default InventoryTable;
