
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
    
    // تعيين الاتجاه وسمة اللغة في المستند
    document.documentElement.dir = savedLanguage === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = savedLanguage;
    
    // تطبيق فئة RTL للعربية
    if (savedLanguage === "ar") {
      document.documentElement.classList.add("rtl");
      document.documentElement.classList.remove("ltr");
    } else {
      document.documentElement.classList.add("ltr");
      document.documentElement.classList.remove("rtl");
    }
  }, []);

  const toggleLanguage = () => {
    const newLanguage = language === "ar" ? "en" : "ar";
    setLanguage(newLanguage);
    localStorage.setItem("language", newLanguage);
    
    // تعيين الاتجاه وسمة اللغة في المستند
    document.documentElement.dir = newLanguage === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = newLanguage;
    
    // تطبيق فئة RTL للعربية
    if (newLanguage === "ar") {
      document.documentElement.classList.add("rtl");
      document.documentElement.classList.remove("ltr");
    } else {
      document.documentElement.classList.add("ltr");
      document.documentElement.classList.remove("rtl");
    }
    
    // إرسال حدث لإعلام المكونات الأخرى بتغيير اللغة
    window.dispatchEvent(new StorageEvent('storage', {
      key: 'language',
      newValue: newLanguage
    }));
    
    // عرض رسالة إشعار
    toast.success(newLanguage === "ar" ? "تم تغيير اللغة إلى العربية" : "Language changed to English", {
      position: newLanguage === "ar" ? "top-left" : "top-right",
      duration: 2000
    });
    
    // إعادة تحميل الصفحة لتطبيق جميع تغييرات اللغة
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
