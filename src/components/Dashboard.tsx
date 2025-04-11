
import React from 'react';
import StatsCard from './StatsCard';
import InventoryTable from './InventoryTable';
import SalesChart from './SalesChart';
import { 
  CreditCard, 
  ShoppingCart, 
  Users, 
  Package, 
  ArrowUpRight, 
  ArrowDownRight
} from 'lucide-react';

const Dashboard: React.FC = () => {
  return (
    <div className="p-6 rtl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">مرحباً بك في نظام ضياء</h1>
        <p className="text-muted-foreground">نظرة عامة على النشاط المالي والمخزون</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatsCard 
          title="إجمالي المبيعات" 
          value="152,000 ر.س" 
          icon={<CreditCard size={24} />} 
          change={12}
        />
        <StatsCard 
          title="المشتريات" 
          value="86,400 ر.س" 
          icon={<ShoppingCart size={24} />} 
          change={-5}
        />
        <StatsCard 
          title="العملاء النشطين" 
          value="1,240" 
          icon={<Users size={24} />} 
          change={8}
        />
        <StatsCard 
          title="المنتجات" 
          value="450" 
          icon={<Package size={24} />} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <SalesChart />
        </div>
        <div className="lg:col-span-1">
          <div className="grid grid-cols-1 gap-6">
            <RecentTransactions />
            <LowStockAlert />
          </div>
        </div>
      </div>

      <div className="mb-6">
        <InventoryTable />
      </div>
    </div>
  );
};

const RecentTransactions: React.FC = () => {
  const transactions = [
    { id: 1, type: 'دفع', customer: 'أحمد محمد', amount: 1200, date: '15 أبريل 2025', increase: true },
    { id: 2, type: 'فاتورة', customer: 'شركة السلام', amount: 3450, date: '14 أبريل 2025', increase: true },
    { id: 3, type: 'شراء', supplier: 'مؤسسة النور', amount: 4800, date: '12 أبريل 2025', increase: false },
    { id: 4, type: 'دفع', customer: 'سارة علي', amount: 950, date: '10 أبريل 2025', increase: true },
  ];

  return (
    <div className="bg-white rounded-lg shadow p-4 border">
      <h3 className="text-lg font-semibold mb-4">أحدث المعاملات</h3>
      <div className="space-y-4">
        {transactions.map((transaction) => (
          <div key={transaction.id} className="flex justify-between items-center border-b pb-3 last:border-0 last:pb-0">
            <div className="flex items-center">
              <div className={`p-2 rounded-full ${transaction.increase ? 'bg-green-100' : 'bg-red-100'} mr-3`}>
                {transaction.increase ? (
                  <ArrowUpRight size={16} className="text-green-600" />
                ) : (
                  <ArrowDownRight size={16} className="text-red-600" />
                )}
              </div>
              <div>
                <p className="font-medium">{transaction.type}</p>
                <p className="text-xs text-muted-foreground">
                  {transaction.customer || transaction.supplier}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className={`font-medium ${transaction.increase ? 'text-green-600' : 'text-red-600'}`}>
                {transaction.increase ? '+' : '-'}{transaction.amount} ر.س
              </p>
              <p className="text-xs text-muted-foreground">{transaction.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const LowStockAlert: React.FC = () => {
  const lowStockItems = [
    { id: 1, name: 'منتج B', quantity: 5, threshold: 15 },
    { id: 2, name: 'منتج E', quantity: 3, threshold: 10 },
    { id: 3, name: 'منتج H', quantity: 2, threshold: 10 },
  ];

  return (
    <div className="bg-white rounded-lg shadow p-4 border">
      <h3 className="text-lg font-semibold mb-4">تنبيهات المخزون</h3>
      <div className="space-y-4">
        {lowStockItems.map((item) => (
          <div key={item.id} className="flex justify-between items-center border-b pb-3 last:border-0 last:pb-0">
            <div className="flex items-center">
              <div className="p-2 rounded-full bg-amber-100 mr-3">
                <AlertCircleIcon size={16} className="text-amber-600" />
              </div>
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-xs text-muted-foreground">
                  الكمية: {item.quantity} / الحد الأدنى: {item.threshold}
                </p>
              </div>
            </div>
            <button className="text-xs text-primary font-medium hover:underline">
              طلب المزيد
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const AlertCircleIcon: React.FC<{ size: number; className?: string }> = ({ size, className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="8" x2="12" y2="12"></line>
    <line x1="12" y1="16" x2="12.01" y2="16"></line>
  </svg>
);

export default Dashboard;
