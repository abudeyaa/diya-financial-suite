
import React from 'react';
import { cn } from '@/lib/utils';
import { Link, useLocation } from 'react-router-dom';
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
import ThemeToggle from './ThemeToggle';
import LanguageToggle from './LanguageToggle';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';

interface SidebarProps {
  className?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ className }) => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/auth');
  };
  
  return (
    <div className={cn("h-screen bg-sidebar fixed w-64 py-4 px-3 flex flex-col rtl", className)}>
      <div className="mb-6 px-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-white">نظام ضياء</h1>
        <div className="flex space-x-1 space-x-reverse">
          <ThemeToggle />
          <LanguageToggle />
        </div>
      </div>
      
      <nav className="flex-1">
        <ul className="space-y-2">
          <SidebarItem icon={<LayoutDashboard size={20} />} title="لوحة التحكم" to="/" active={location.pathname === "/"} />
          <SidebarItem icon={<ShoppingCart size={20} />} title="المبيعات" to="/sales" active={location.pathname.startsWith("/sales")} />
          <SidebarItem icon={<Store size={20} />} title="المشتريات" to="/purchases" active={location.pathname.startsWith("/purchases")} />
          <SidebarItem icon={<Package size={20} />} title="المخزون" to="/inventory" active={location.pathname.startsWith("/inventory")} />
          <SidebarItem icon={<Users size={20} />} title="العملاء والموردين" to="/contacts" active={location.pathname.startsWith("/contacts")} />
          <SidebarItem icon={<CreditCard size={20} />} title="الحسابات" to="/finance" active={location.pathname.startsWith("/finance")} />
          <SidebarItem icon={<TrendingUp size={20} />} title="الأصول والخصوم" to="/assets" active={location.pathname.startsWith("/assets")} />
          <SidebarItem icon={<BarChart4 size={20} />} title="التقارير" to="/reports" active={location.pathname.startsWith("/reports")} />
          <SidebarItem icon={<Settings size={20} />} title="الإعدادات" to="/settings" active={location.pathname.startsWith("/settings")} />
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
        <button 
          onClick={handleLogout}
          className="flex items-center px-4 py-2 text-sm mt-2 w-full text-white/70 hover:text-white"
        >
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
  to: string;
  active?: boolean;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon, title, to, active }) => {
  return (
    <li>
      <Link
        to={to}
        className={cn(
          "flex items-center p-3 text-sm rounded-lg",
          active 
            ? "bg-sidebar-accent text-white" 
            : "text-sidebar-foreground/70 hover:bg-sidebar-accent/30"
        )}
      >
        <span className="ml-3">{icon}</span>
        {title}
      </Link>
    </li>
  );
};

export default Sidebar;
