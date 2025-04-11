
import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Dashboard from '../components/Dashboard';

const Index = () => {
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
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <main className={`flex-1 overflow-y-auto pb-10 ${isRTL ? "mr-64" : "ml-64"}`}>
        <Dashboard />
      </main>
    </div>
  );
};

export default Index;
