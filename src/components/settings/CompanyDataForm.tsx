
import React from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

interface CompanyDataFormProps {
  companyData: {
    name: string;
    tax_id: string;
    address: string;
    phone: string;
    email: string;
    website: string;
    logo_url?: string;
  };
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  language: string;
  t: any;
}

const CompanyDataForm = ({ companyData, handleInputChange, language, t }: CompanyDataFormProps) => {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t.companyName}</label>
          <Input 
            type="text" 
            name="name"
            value={companyData.name}
            onChange={handleInputChange}
            placeholder={language === "ar" ? "أدخل اسم الشركة" : "Enter company name"} 
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t.taxId}</label>
          <Input 
            type="text" 
            name="tax_id"
            value={companyData.tax_id}
            onChange={handleInputChange}
            placeholder={language === "ar" ? "أدخل الرقم الضريبي" : "Enter tax ID"} 
          />
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{t.address}</label>
        <Textarea 
          name="address"
          value={companyData.address}
          onChange={handleInputChange}
          rows={3} 
          placeholder={language === "ar" ? "أدخل عنوان الشركة" : "Enter company address"}
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t.phone}</label>
          <Input 
            type="text" 
            name="phone"
            value={companyData.phone}
            onChange={handleInputChange}
            placeholder={language === "ar" ? "أدخل رقم الهاتف" : "Enter phone number"} 
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t.email}</label>
          <Input 
            type="email" 
            name="email"
            value={companyData.email}
            onChange={handleInputChange}
            placeholder={language === "ar" ? "أدخل البريد الإلكتروني" : "Enter email"} 
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t.website}</label>
          <Input 
            type="text" 
            name="website"
            value={companyData.website}
            onChange={handleInputChange}
            placeholder={language === "ar" ? "أدخل الموقع الإلكتروني" : "Enter website"} 
          />
        </div>
      </div>
    </>
  );
};

export default CompanyDataForm;
