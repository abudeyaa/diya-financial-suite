
import { useToast } from "@/hooks/use-toast"
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "@/components/ui/toast"
import { useEffect, useState } from "react"

export function Toaster() {
  const { toasts } = useToast()
  const [language, setLanguage] = useState<string>("ar")

  // Listen for language changes
  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") || "ar"
    setLanguage(savedLanguage)
    
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "language") {
        setLanguage(e.newValue || "ar")
      }
    }
    
    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  return (
    <ToastProvider>
      {toasts.map(function ({ id, title, description, action, ...props }) {
        // Add RTL class based on current language
        const isRtl = language === "ar";
        const rtlClass = isRtl ? "rtl text-right" : "";
        
        return (
          <Toast key={id} {...props} className={`${rtlClass} ${props.className || ""}`}>
            <div className="grid gap-1">
              {title && <ToastTitle>{title}</ToastTitle>}
              {description && (
                <ToastDescription>{description}</ToastDescription>
              )}
            </div>
            {action}
            <ToastClose />
          </Toast>
        )
      })}
      <ToastViewport />
    </ToastProvider>
  )
}
