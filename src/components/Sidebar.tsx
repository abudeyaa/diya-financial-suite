
import React from 'react';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  Users, 
  CreditCard, 
  BarChart4, 
  Settings, 
  LogOut,
  Store,
  TrendingUp
} from 'lucide-react';

interface SidebarProps {
  className?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ className }) => {
  return (
    <div className={cn("h-screen bg-sidebar fixed w-64 py-4 px-3 flex flex-col rtl", className)}>
      <div className="mb-8 px-4">
        <h1 className="text-xl font-bold text-white">نظام ضياء</h1>
        <p className="text-xs text-white/70">لإدارة المالية والمخزون</p>
      </div>
      
      <nav className="flex-1">
        <ul className="space-y-2">
          <SidebarItem icon={<LayoutDashboard size={20} />} title="لوحة التحكم" active />
          <SidebarItem icon={<ShoppingCart size={20} />} title="المبيعات" />
          <SidebarItem icon={<Store size={20} />} title="المشتريات" />
          <SidebarItem icon={<Package size={20} />} title="المخزون" />
          <SidebarItem icon={<Users size={20} />} title="العملاء والموردين" />
          <SidebarItem icon={<CreditCard size={20} />} title="الحسابات" />
          <SidebarItem icon={<TrendingUp size={20} />} title="الأصول والخصوم" />
          <SidebarItem icon={<BarChart4 size={20} />} title="التقارير" />
          <SidebarItem icon={<Settings size={20} />} title="الإعدادات" />
        </ul>
      </nav>
      
      <div className="pt-4 mt-auto border-t border-sidebar-border">
        <div className="px-4 py-2">
          <div className="flex items-center space-x-3 space-x-reverse">
            <div className="h-8 w-8 rounded-full bg-sidebar-accent flex items-center justify-center">
              <span className="text-white font-bold">ض</span>
            </div>
            <div>
              <p className="text-sm font-medium text-white">المستخدم الحالي</p>
              <p className="text-xs text-white/70">مدير النظام</p>
            </div>
          </div>
        </div>
        <button className="flex items-center px-4 py-2 text-sm mt-2 w-full text-white/70 hover:text-white">
          <LogOut size={18} className="ml-2" />
          تسجيل الخروج
        </button>
      </div>
    </div>
  );
};

interface SidebarItemProps {
  icon: React.ReactNode;
  title: string;
  active?: boolean;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon, title, active }) => {
  return (
    <li>
      <a
        href="#"
        className={cn(
          "flex items-center p-3 text-sm rounded-lg",
          active 
            ? "bg-sidebar-accent text-white" 
            : "text-sidebar-foreground/70 hover:bg-sidebar-accent/30"
        )}
      >
        <span className="ml-3">{icon}</span>
        {title}
      </a>
    </li>
  );
};

export default Sidebar;
