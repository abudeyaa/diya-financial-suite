
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const Reports = () => {
  // بيانات تجريبية للتقارير - في التطبيق الفعلي ستأتي من قاعدة البيانات
  const monthlySales = [
    { name: 'يناير', amount: 12000 },
    { name: 'فبراير', amount: 15000 },
    { name: 'مارس', amount: 18000 },
    { name: 'أبريل', amount: 20000 },
    { name: 'مايو', amount: 22000 },
    { name: 'يونيو', amount: 25000 },
  ];

  const productCategories = [
    { name: 'إلكترونيات', value: 35 },
    { name: 'ملابس', value: 25 },
    { name: 'أحذية', value: 15 },
    { name: 'أثاث', value: 10 },
    { name: 'أخرى', value: 15 },
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

  return (
    <div className="p-6 max-w-7xl mx-auto rtl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">التقارير</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-bold mb-4">المبيعات الشهرية</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={monthlySales}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value) => `${value} ريال`} />
                <Bar dataKey="amount" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-bold mb-4">فئات المنتجات</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={productCategories}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {productCategories.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}%`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-bold mb-4">إحصائيات سريعة</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="border rounded-lg p-4 text-center">
              <p className="text-sm text-gray-500 mb-1">إجمالي المبيعات</p>
              <p className="text-xl font-bold">112,000 ريال</p>
            </div>
            <div className="border rounded-lg p-4 text-center">
              <p className="text-sm text-gray-500 mb-1">عدد الفواتير</p>
              <p className="text-xl font-bold">87</p>
            </div>
            <div className="border rounded-lg p-4 text-center">
              <p className="text-sm text-gray-500 mb-1">متوسط قيمة الفاتورة</p>
              <p className="text-xl font-bold">1,287 ريال</p>
            </div>
            <div className="border rounded-lg p-4 text-center">
              <p className="text-sm text-gray-500 mb-1">عدد العملاء</p>
              <p className="text-xl font-bold">42</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-bold mb-4">أعلى 5 منتجات مبيعاً</h2>
          <div className="space-y-4">
            {[
              { name: 'هاتف ذكي', count: 32, percentage: 85 },
              { name: 'تلفزيون', count: 28, percentage: 75 },
              { name: 'لابتوب', count: 24, percentage: 65 },
              { name: 'طابعة', count: 18, percentage: 48 },
              { name: 'سماعات لاسلكية', count: 15, percentage: 40 }
            ].map((product, index) => (
              <div key={index} className="border-b pb-3 last:border-0">
                <div className="flex justify-between mb-1">
                  <span>{product.name}</span>
                  <span className="text-gray-500">{product.count} وحدة</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div className="bg-primary h-2.5 rounded-full" style={{ width: `${product.percentage}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
