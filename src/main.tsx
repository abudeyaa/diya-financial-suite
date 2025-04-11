
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// اضف منطق تهيئة اللغة
const initializeLanguage = () => {
  const savedLanguage = localStorage.getItem("language") || "ar";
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
};

// تنفيذ تهيئة اللغة قبل تقديم التطبيق
initializeLanguage();

createRoot(document.getElementById("root")!).render(<App />);
