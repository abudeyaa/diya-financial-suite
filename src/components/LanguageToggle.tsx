
import { Globe } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

const LanguageToggle = () => {
  const [language, setLanguage] = useState("ar");

  useEffect(() => {
    // تحقق من القيمة المخزنة في localStorage
    const savedLanguage = localStorage.getItem("language") || "ar";
    setLanguage(savedLanguage);
    document.documentElement.dir = savedLanguage === "ar" ? "rtl" : "ltr";
  }, []);

  const toggleLanguage = () => {
    const newLanguage = language === "ar" ? "en" : "ar";
    setLanguage(newLanguage);
    localStorage.setItem("language", newLanguage);
    document.documentElement.dir = newLanguage === "ar" ? "rtl" : "ltr";
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleLanguage}
      className="text-sidebar-foreground/70 hover:text-white"
      title={language === "ar" ? "English" : "العربية"}
    >
      <Globe size={18} />
    </Button>
  );
};

export default LanguageToggle;
