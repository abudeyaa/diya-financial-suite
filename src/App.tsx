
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
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Base CSS Variables
import { Toaster } from './components/ui/toaster';

// Create a client for React Query
const queryClient = new QueryClient();

// Protected route component
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, isLoading } = useAuth();
  
  if (isLoading) {
    return <div className="flex items-center justify-center h-screen">جاري التحميل...</div>;
  }
  
  if (!user) {
    return <Navigate to="/auth" replace />;
  }
  
  return <>{children}</>;
};

function App() {
  const [language, setLanguage] = useState<string>("ar");
  const [sidebarOpen, setSidebarOpen] = useState(true);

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
    
    // Check for smaller screens to auto-collapse sidebar
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };
    
    // Initialize based on current screen size
    handleResize();
    
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="app">
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <Router>
            <div className="flex h-screen overflow-hidden">
              <Sidebar open={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
              <main className={`flex-1 overflow-auto transition-all duration-300 ease-in-out ${sidebarOpen ? 'md:mr-64 rtl:md:mr-64 ltr:md:ml-64' : 'mr-0 ml-0'}`}>
                <Routes>
                  <Route path="/auth" element={<Auth />} />
                  
                  <Route path="/" element={
                    <ProtectedRoute>
                      <Dashboard />
                    </ProtectedRoute>
                  } />
                  <Route path="/inventory" element={
                    <ProtectedRoute>
                      <Inventory />
                    </ProtectedRoute>
                  } />
                  <Route path="/sales" element={
                    <ProtectedRoute>
                      <Sales />
                    </ProtectedRoute>
                  } />
                  <Route path="/sales/:id" element={
                    <ProtectedRoute>
                      <SalesEdit />
                    </ProtectedRoute>
                  } />
                  <Route path="/purchases" element={
                    <ProtectedRoute>
                      <Purchases />
                    </ProtectedRoute>
                  } />
                  <Route path="/contacts" element={
                    <ProtectedRoute>
                      <Contacts />
                    </ProtectedRoute>
                  } />
                  <Route path="/finance" element={
                    <ProtectedRoute>
                      <Finance />
                    </ProtectedRoute>
                  } />
                  <Route path="/reports" element={
                    <ProtectedRoute>
                      <Reports />
                    </ProtectedRoute>
                  } />
                  <Route path="/settings" element={
                    <ProtectedRoute>
                      <Settings />
                    </ProtectedRoute>
                  } />
                  <Route path="/assets" element={
                    <ProtectedRoute>
                      <Assets />
                    </ProtectedRoute>
                  } />
                  <Route path="/roles" element={
                    <ProtectedRoute>
                      <RoleManagement />
                    </ProtectedRoute>
                  } />
                  <Route path="/create-admin" element={
                    <ProtectedRoute>
                      <CreateAdminUser />
                    </ProtectedRoute>
                  } />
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
