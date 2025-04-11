
import React from 'react';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  change?: number;
  className?: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ 
  title, 
  value, 
  icon, 
  change, 
  className 
}) => {
  const isPositive = change && change > 0;
  const isNegative = change && change < 0;

  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardContent className="p-6">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <h3 className="text-2xl font-bold mt-2">{value}</h3>
            
            {change !== undefined && (
              <div className="flex items-center mt-2">
                <span className={cn(
                  "text-xs font-medium mr-1",
                  isPositive ? "text-green-500" : null,
                  isNegative ? "text-red-500" : null
                )}>
                  {isPositive && <TrendingUp className="inline mr-1" size={14} />}
                  {isNegative && <TrendingDown className="inline mr-1" size={14} />}
                  {change > 0 ? "+" : ""}{change}%
                </span>
                <span className="text-xs text-muted-foreground">منذ الشهر الماضي</span>
              </div>
            )}
          </div>
          
          <div className="p-3 rounded-full bg-primary/10 text-primary">
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default StatsCard;
