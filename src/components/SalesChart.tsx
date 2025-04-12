
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';

// Sample data for sales chart
const salesData = [
  { month: 'يناير', sales: 4000, purchases: 2400 },
  { month: 'فبراير', sales: 3000, purchases: 1398 },
  { month: 'مارس', sales: 2000, purchases: 9800 },
  { month: 'أبريل', sales: 2780, purchases: 3908 },
  { month: 'مايو', sales: 1890, purchases: 4800 },
  { month: 'يونيو', sales: 2390, purchases: 3800 },
  { month: 'يوليو', sales: 3490, purchases: 4300 },
];

// Sample data for top selling products
const topProducts = [
  { name: 'منتج A', value: 12500 },
  { name: 'منتج B', value: 9800 },
  { name: 'منتج C', value: 7600 },
  { name: 'منتج D', value: 5400 },
  { name: 'منتج E', value: 4200 },
];

interface SalesChartProps {
  className?: string;
}

const SalesChart: React.FC<SalesChartProps> = ({ className }) => {
  return (
    <div className={`${className} relative z-0`}>
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>المبيعات والمشتريات</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart
              data={salesData}
              margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="sales" 
                name="المبيعات"
                stroke="#3B82F6" 
                activeDot={{ r: 8 }} 
              />
              <Line 
                type="monotone" 
                dataKey="purchases" 
                name="المشتريات"
                stroke="#10B981" 
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>المنتجات الأكثر مبيعاً</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              layout="vertical"
              data={topProducts}
              margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" name="المبيعات" fill="#3B82F6" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
};

export default SalesChart;
