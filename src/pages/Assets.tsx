
import React from 'react';
import { PieChart, Pie, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const Assets = () => {
  // بيانات تجريبية - في التطبيق الفعلي ستأتي من قاعدة البيانات
  const assets = [
    { name: 'النقد', value: 50000 },
    { name: 'المخزون', value: 120000 },
    { name: 'الأصول الثابتة', value: 200000 },
    { name: 'المدينون', value: 35000 },
  ];

  const liabilities = [
    { name: 'قروض', value: 80000 },
    { name: 'ذمم دائنة', value: 45000 },
    { name: 'مصاريف مستحقة', value: 25000 },
  ];

  const totalAssets = assets.reduce((sum, item) => sum + item.value, 0);
  const totalLiabilities = liabilities.reduce((sum, item) => sum + item.value, 0);
  const netWorth = totalAssets - totalLiabilities;

  const ASSET_COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];
  const LIABILITY_COLORS = ['#FF8042', '#E91E63', '#9C27B0'];

  return (
    <div className="p-6 max-w-7xl mx-auto rtl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">الأصول والخصوم</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-500 mb-2">إجمالي الأصول</h3>
          <div className="text-2xl font-bold text-blue-600">{totalAssets.toLocaleString()} ريال</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-500 mb-2">إجمالي الخصوم</h3>
          <div className="text-2xl font-bold text-red-600">{totalLiabilities.toLocaleString()} ريال</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-sm text-gray-500 mb-2">صافي القيمة</h3>
          <div className="text-2xl font-bold text-green-600">{netWorth.toLocaleString()} ريال</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-bold mb-4">الأصول</h2>
          <div className="h-96 flex flex-col md:flex-row items-center justify-center">
            <div className="w-full h-64 md:h-full md:w-1/2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={assets}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {assets.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={ASSET_COLORS[index % ASSET_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value.toLocaleString()} ريال`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-full md:w-1/2 mt-4 md:mt-0">
              <h3 className="text-lg font-semibold mb-2">تفاصيل الأصول</h3>
              <ul className="space-y-2">
                {assets.map((item, index) => (
                  <li key={index} className="flex justify-between items-center border-b pb-2">
                    <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: ASSET_COLORS[index % ASSET_COLORS.length] }}></div>
                      <span>{item.name}</span>
                    </div>
                    <span className="font-semibold">{item.value.toLocaleString()} ريال</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-bold mb-4">الخصوم</h2>
          <div className="h-96 flex flex-col md:flex-row items-center justify-center">
            <div className="w-full h-64 md:h-full md:w-1/2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={liabilities}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {liabilities.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={LIABILITY_COLORS[index % LIABILITY_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value.toLocaleString()} ريال`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-full md:w-1/2 mt-4 md:mt-0">
              <h3 className="text-lg font-semibold mb-2">تفاصيل الخصوم</h3>
              <ul className="space-y-2">
                {liabilities.map((item, index) => (
                  <li key={index} className="flex justify-between items-center border-b pb-2">
                    <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: LIABILITY_COLORS[index % LIABILITY_COLORS.length] }}></div>
                      <span>{item.name}</span>
                    </div>
                    <span className="font-semibold">{item.value.toLocaleString()} ريال</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Assets;
