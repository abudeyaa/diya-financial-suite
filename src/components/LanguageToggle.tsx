
import { Languages } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const LanguageToggle = () => {
  const [language, setLanguage] = useState("ar");

  useEffect(() => {
    // Check the stored language in localStorage
    const savedLanguage = localStorage.getItem("language") || "ar";
    setLanguage(savedLanguage);
    document.documentElement.dir = savedLanguage === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = savedLanguage;
    
    // Apply RTL class for Arabic
    if (savedLanguage === "ar") {
      document.documentElement.classList.add("rtl");
    } else {
      document.documentElement.classList.remove("rtl");
    }
  }, []);

  const toggleLanguage = () => {
    const newLanguage = language === "ar" ? "en" : "ar";
    setLanguage(newLanguage);
    localStorage.setItem("language", newLanguage);
    document.documentElement.dir = newLanguage === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = newLanguage;
    
    // Apply RTL class for Arabic
    if (newLanguage === "ar") {
      document.documentElement.classList.add("rtl");
    } else {
      document.documentElement.classList.remove("rtl");
    }
    
    // Dispatch an event to notify other components about the language change
    window.dispatchEvent(new StorageEvent('storage', {
      key: 'language',
      newValue: newLanguage
    }));
    
    // Show toast notification
    toast.success(newLanguage === "ar" ? "تم تغيير اللغة إلى العربية" : "Language changed to English", {
      position: newLanguage === "ar" ? "top-left" : "top-right",
      duration: 2000
    });
    
    // Reload the page to apply all language changes
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleLanguage}
      className="text-sidebar-foreground/70 hover:text-white"
      title={language === "ar" ? "English" : "العربية"}
    >
      <Languages size={18} />
    </Button>
  );
};

export default LanguageToggle;
