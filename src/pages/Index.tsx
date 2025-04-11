
import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Dashboard from '../components/Dashboard';

const Index = () => {
  const [language, setLanguage] = useState("ar");
  
  useEffect(() => {
    // Get initial language and set it
    const savedLanguage = localStorage.getItem("language") || "ar";
    setLanguage(savedLanguage);
    
    // Set direction and language attribute on document
    document.documentElement.dir = savedLanguage === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = savedLanguage;
    
    // Apply RTL class for Arabic
    if (savedLanguage === "ar") {
      document.documentElement.classList.add("rtl");
      document.documentElement.classList.remove("ltr");
    } else {
      document.documentElement.classList.add("ltr");
      document.documentElement.classList.remove("rtl");
    }
    
    // Listen for language changes
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "language") {
        const newLanguage = e.newValue || "ar";
        setLanguage(newLanguage);
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);
  
  const isRTL = language === "ar";
  
  return (
    <div className={`flex h-screen bg-gray-50 ${isRTL ? "rtl" : "ltr"}`}>
      <Sidebar />
      <main className={`flex-1 overflow-y-auto pb-10 ${isRTL ? "mr-64" : "ml-64"}`}>
        <Dashboard />
      </main>
    </div>
  );
};

export default Index;
