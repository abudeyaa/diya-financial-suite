
import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Dashboard from '../components/Dashboard';

const Index = () => {
  const [language, setLanguage] = useState("ar");
  
  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") || "ar";
    setLanguage(savedLanguage);
  }, []);
  
  return (
    <div className={`flex h-screen bg-gray-50 ${language === 'ar' ? 'flex-row' : 'flex-row-reverse'}`}>
      <Sidebar />
      <main className={`flex-1 overflow-y-auto pb-10 ${language === 'ar' ? 'mr-64' : 'ml-64'}`}>
        <Dashboard />
      </main>
    </div>
  );
};

export default Index;
