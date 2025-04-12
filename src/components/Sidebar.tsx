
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
  TrendingUp,
  Menu,
  X
} from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import LanguageToggle from './LanguageToggle';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from './ui/button';

interface SidebarProps {
  className?: string;
  open?: boolean;
  onToggle?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ className, open = true, onToggle }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [language, setLanguage] = useState("ar");
  const { user } = useAuth();
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") || "ar";
    setLanguage(savedLanguage);
    
    // Detect mobile screens
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    
    // Listen for language changes in localStorage
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "language") {
        setLanguage(e.newValue || "ar");
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  
  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/auth');
  };
  
  const menuItems = {
    ar: {
      dashboard: "لوحة التحكم",
      sales: "المبيعات",
      purchases: "المشتريات",
      inventory: "المخزون",
      contacts: "العملاء والموردين",
      finance: "الحسابات",
      assets: "الأصول والخصوم",
      reports: "التقارير",
      settings: "الإعدادات",
      logout: "تسجيل الخروج",
      currentUser: "المستخدم الحالي",
      adminRole: "مدير النظام"
    },
    en: {
      dashboard: "Dashboard",
      sales: "Sales",
      purchases: "Purchases",
      inventory: "Inventory",
      contacts: "Contacts",
      finance: "Finance",
      assets: "Assets",
      reports: "Reports",
      settings: "Settings",
      logout: "Logout",
      currentUser: "Current User",
      adminRole: "Admin"
    }
  };
  
  // If no user is logged in, don't render the sidebar
  if (!user) return null;
  
  const texts = language === "ar" ? menuItems.ar : menuItems.en;
  const isRTL = language === "ar";
  
  // Mobile sidebar (overlay style when open)
  if (isMobile) {
    return (
      <>
        {/* Mobile toggle button */}
        <button 
          onClick={onToggle}
          className="fixed top-4 z-50 bg-sidebar-accent rounded-full p-2 text-white shadow-lg"
          style={{ 
            [isRTL ? 'right' : 'left']: open ? '270px' : '20px',
            transition: 'all 0.3s ease-in-out'
          }}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
        
        {/* Overlay when sidebar is open */}
        {open && (
          <div 
            className="fixed inset-0 bg-black/50 z-30"
            onClick={onToggle}
          />
        )}
        
        {/* Mobile sidebar */}
        <div className={cn(
          "fixed top-0 bottom-0 w-64 bg-sidebar py-4 px-3 flex flex-col z-40 transition-transform duration-300 ease-in-out shadow-xl",
          isRTL 
            ? (open ? "right-0" : "-right-64") 
            : (open ? "left-0" : "-left-64")
        )}>
          {/* Sidebar content - same as desktop */}
          <div className="mb-6 px-4 flex items-center justify-between">
            <h1 className="text-xl font-bold text-white">
              {isRTL ? "نظام ضياء" : "Dhiya System"}
            </h1>
            <div className={`flex ${isRTL ? "space-x-1 space-x-reverse" : "space-x-1"}`}>
              <ThemeToggle />
              <LanguageToggle />
            </div>
          </div>
          
          <nav className="flex-1 overflow-y-auto">
            <ul className="space-y-2">
              <SidebarItem icon={<LayoutDashboard size={20} />} title={texts.dashboard} to="/" active={location.pathname === "/"} />
              <SidebarItem icon={<ShoppingCart size={20} />} title={texts.sales} to="/sales" active={location.pathname.startsWith("/sales")} />
              <SidebarItem icon={<Store size={20} />} title={texts.purchases} to="/purchases" active={location.pathname.startsWith("/purchases")} />
              <SidebarItem icon={<Package size={20} />} title={texts.inventory} to="/inventory" active={location.pathname.startsWith("/inventory")} />
              <SidebarItem icon={<Users size={20} />} title={texts.contacts} to="/contacts" active={location.pathname.startsWith("/contacts")} />
              <SidebarItem icon={<CreditCard size={20} />} title={texts.finance} to="/finance" active={location.pathname.startsWith("/finance")} />
              <SidebarItem icon={<TrendingUp size={20} />} title={texts.assets} to="/assets" active={location.pathname.startsWith("/assets")} />
              <SidebarItem icon={<BarChart4 size={20} />} title={texts.reports} to="/reports" active={location.pathname.startsWith("/reports")} />
              <SidebarItem icon={<Settings size={20} />} title={texts.settings} to="/settings" active={location.pathname.startsWith("/settings")} />
            </ul>
          </nav>
          
          <div className="pt-4 mt-auto border-t border-sidebar-border">
            <div className="px-4 py-2">
              <div className={`flex items-center ${isRTL ? "space-x-3 space-x-reverse" : "space-x-3"}`}>
                <div className="h-8 w-8 rounded-full bg-sidebar-accent flex items-center justify-center">
                  <span className="text-white font-bold">{isRTL ? "ض" : "D"}</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{texts.currentUser}</p>
                  <p className="text-xs text-white/70">{texts.adminRole}</p>
                </div>
              </div>
            </div>
            <button 
              onClick={handleLogout}
              className={`flex items-center px-4 py-2 text-sm mt-2 w-full text-white/70 hover:text-white ${isRTL ? "" : ""}`}
            >
              <LogOut size={18} className={isRTL ? "ml-2" : "mr-2"} />
              {texts.logout}
            </button>
          </div>
        </div>
      </>
    );
  }
  
  // Desktop sidebar
  return (
    <div className={cn(
      "h-screen bg-sidebar py-4 px-3 flex flex-col z-10 transition-all duration-300 ease-in-out", 
      isRTL ? "rtl" : "ltr", 
      open ? "w-64" : "w-0 overflow-hidden",
      className
    )}>
      <div className="mb-6 px-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-white">
          {isRTL ? "نظام ضياء" : "Dhiya System"}
        </h1>
        <div className={`flex ${isRTL ? "space-x-1 space-x-reverse" : "space-x-1"}`}>
          <ThemeToggle />
          <LanguageToggle />
          <Button 
            variant="ghost" 
            size="icon"
            className="h-8 w-8 text-white"
            onClick={onToggle}
          >
            <Menu size={16} />
          </Button>
        </div>
      </div>
      
      <nav className="flex-1 overflow-y-auto">
        <ul className="space-y-2">
          <SidebarItem icon={<LayoutDashboard size={20} />} title={texts.dashboard} to="/" active={location.pathname === "/"} />
          <SidebarItem icon={<ShoppingCart size={20} />} title={texts.sales} to="/sales" active={location.pathname.startsWith("/sales")} />
          <SidebarItem icon={<Store size={20} />} title={texts.purchases} to="/purchases" active={location.pathname.startsWith("/purchases")} />
          <SidebarItem icon={<Package size={20} />} title={texts.inventory} to="/inventory" active={location.pathname.startsWith("/inventory")} />
          <SidebarItem icon={<Users size={20} />} title={texts.contacts} to="/contacts" active={location.pathname.startsWith("/contacts")} />
          <SidebarItem icon={<CreditCard size={20} />} title={texts.finance} to="/finance" active={location.pathname.startsWith("/finance")} />
          <SidebarItem icon={<TrendingUp size={20} />} title={texts.assets} to="/assets" active={location.pathname.startsWith("/assets")} />
          <SidebarItem icon={<BarChart4 size={20} />} title={texts.reports} to="/reports" active={location.pathname.startsWith("/reports")} />
          <SidebarItem icon={<Settings size={20} />} title={texts.settings} to="/settings" active={location.pathname.startsWith("/settings")} />
        </ul>
      </nav>
      
      <div className="pt-4 mt-auto border-t border-sidebar-border">
        <div className="px-4 py-2">
          <div className={`flex items-center ${isRTL ? "space-x-3 space-x-reverse" : "space-x-3"}`}>
            <div className="h-8 w-8 rounded-full bg-sidebar-accent flex items-center justify-center">
              <span className="text-white font-bold">{isRTL ? "ض" : "D"}</span>
            </div>
            <div>
              <p className="text-sm font-medium text-white">{texts.currentUser}</p>
              <p className="text-xs text-white/70">{texts.adminRole}</p>
            </div>
          </div>
        </div>
        <button 
          onClick={handleLogout}
          className={`flex items-center px-4 py-2 text-sm mt-2 w-full text-white/70 hover:text-white ${isRTL ? "" : ""}`}
        >
          <LogOut size={18} className={isRTL ? "ml-2" : "mr-2"} />
          {texts.logout}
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
  const [language, setLanguage] = useState("ar");
  
  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") || "ar";
    setLanguage(savedLanguage);
    
    // Listen for language changes
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "language") {
        setLanguage(e.newValue || "ar");
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);
  
  const isRTL = language === "ar";
  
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
        <span className={isRTL ? "ml-3" : "mr-3"}>{icon}</span>
        {title}
      </Link>
    </li>
  );
};

export default Sidebar;
