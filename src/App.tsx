
import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Inventory from './pages/Inventory';
import Sales from './pages/Sales';
import SalesEdit from './pages/SalesEdit';
import Purchases from './pages/Purchases';
import Contacts from './pages/Contacts';
import Finance from './pages/Finance';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import Assets from './pages/Assets';
import RoleManagement from './pages/RoleManagement';
import CreateAdminUser from './pages/CreateAdminUser';
import NotFound from './pages/NotFound';
import Auth from './pages/Auth';
import { AuthProvider } from './contexts/AuthContext';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Base CSS Variables
import { Toaster } from './components/ui/toaster';

// Create a client for React Query
const queryClient = new QueryClient();

function App() {
  const [language, setLanguage] = useState<string>("ar");

  useEffect(() => {
    // Get initial language preference
    const savedLanguage = localStorage.getItem("language") || "ar";
    setLanguage(savedLanguage);
    document.documentElement.lang = savedLanguage;
    document.documentElement.dir = savedLanguage === "ar" ? "rtl" : "ltr";
    
    // Add appropriate class for RTL or LTR
    if (savedLanguage === "ar") {
      document.documentElement.classList.add("rtl");
      document.documentElement.classList.remove("ltr");
    } else {
      document.documentElement.classList.add("ltr");
      document.documentElement.classList.remove("rtl");
    }
    
    // Listen for changes in storage
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "language") {
        const newLanguage = e.newValue || "ar";
        setLanguage(newLanguage);
        document.documentElement.lang = newLanguage;
        document.documentElement.dir = newLanguage === "ar" ? "rtl" : "ltr";
        
        if (newLanguage === "ar") {
          document.documentElement.classList.add("rtl");
          document.documentElement.classList.remove("ltr");
        } else {
          document.documentElement.classList.add("ltr");
          document.documentElement.classList.remove("rtl");
        }
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <div className="app">
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <Router>
            <div className="flex h-full">
              <Sidebar />
              <main className="flex-1 overflow-auto">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/inventory" element={<Inventory />} />
                  <Route path="/sales" element={<Sales />} />
                  <Route path="/sales/:id" element={<SalesEdit />} />
                  <Route path="/purchases" element={<Purchases />} />
                  <Route path="/contacts" element={<Contacts />} />
                  <Route path="/finance" element={<Finance />} />
                  <Route path="/reports" element={<Reports />} />
                  <Route path="/settings" element={<Settings />} />
                  <Route path="/assets" element={<Assets />} />
                  <Route path="/roles" element={<RoleManagement />} />
                  <Route path="/create-admin" element={<CreateAdminUser />} />
                  <Route path="/auth" element={<Auth />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
            </div>
          </Router>
          <Toaster />
        </AuthProvider>
      </QueryClientProvider>
    </div>
  );
}

export default App;
