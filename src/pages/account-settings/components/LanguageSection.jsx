import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const LanguageSection = ({ language = 'th', onLanguageChange }) => {
  const [selectedLanguage, setSelectedLanguage] = useState(language);
  const [selectedCurrency, setSelectedCurrency] = useState('THB');
  const [selectedDateFormat, setSelectedDateFormat] = useState('DD/MM/YYYY');
  const [selectedTimeZone, setSelectedTimeZone] = useState('Asia/Bangkok');

  useEffect(() => {
    // Load saved language preference from localStorage
    const savedLanguage = localStorage.getItem('contentflow_language') || 'th';
    setSelectedLanguage(savedLanguage);
  }, []);

  const languageOptions = [
    { value: 'th', label: 'ไทย (Thai)' },
    { value: 'en', label: 'English' }
  ];

  const currencyOptions = [
    { value: 'THB', label: 'บาทไทย (฿)' },
    { value: 'USD', label: 'US Dollar ($)' },
    { value: 'EUR', label: 'Euro (€)' },
    { value: 'SGD', label: 'Singapore Dollar (S$)' }
  ];

  const dateFormatOptions = [
    { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY (31/12/2025)' },
    { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY (12/31/2025)' },
    { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD (2025-12-31)' }
  ];

  const timeZoneOptions = [
    { value: 'Asia/Bangkok', label: selectedLanguage === 'th' ? 'เวลาไทย (ICT)' : 'Thailand Time (ICT)' },
    { value: 'Asia/Singapore', label: selectedLanguage === 'th' ? 'เวลาสิงคโปร์' : 'Singapore Time' },
    { value: 'Asia/Tokyo', label: selectedLanguage === 'th' ? 'เวลาญี่ปุ่น' : 'Japan Time' },
    { value: 'UTC', label: 'UTC' },
    { value: 'America/New_York', label: selectedLanguage === 'th' ? 'เวลานิวยอร์ก' : 'New York Time' }
  ];

  const handleLanguageChange = (newLanguage) => {
    setSelectedLanguage(newLanguage);
    localStorage.setItem('contentflow_language', newLanguage);
    if (onLanguageChange) {
      onLanguageChange(newLanguage);
    }
  };

  const handleSave = () => {
    const preferences = {
      language: selectedLanguage,
      currency: selectedCurrency,
      dateFormat: selectedDateFormat,
      timeZone: selectedTimeZone
    };
    
    // Save to localStorage
    localStorage.setItem('contentflow_preferences', JSON.stringify(preferences));
    console.log('Saving language preferences:', preferences);
  };

  const text = {
    th: {
      title: "ภาษาและการแสดงผล",
      language: "ภาษา",
      currency: "สกุลเงิน",
      dateFormat: "รูปแบบวันที่",
      timeZone: "เขตเวลา",
      save: "บันทึกการตั้งค่า",
      languageDesc: "เลือกภาษาที่ใช้แสดงผลในแอปพลิเคชัน",
      currencyDesc: "เลือกสกุลเงินที่ใช้แสดงราคาและค่าใช้จ่าย",
      dateFormatDesc: "เลือกรูปแบบการแสดงวันที่",
      timeZoneDesc: "เลือกเขตเวลาสำหรับการกำหนดเวลาโพสต์",
      preview: "ตัวอย่าง",
      currentSettings: "การตั้งค่าปัจจุบัน",
      sampleDate: "วันที่ตัวอย่าง",
      samplePrice: "ราคาตัวอย่าง",
      sampleTime: "เวลาตัวอย่าง"
    },
    en: {
      title: "Language & Display",
      language: "Language",
      currency: "Currency",
      dateFormat: "Date Format",
      timeZone: "Time Zone",
      save: "Save Preferences",
      languageDesc: "Choose the language for the application interface",
      currencyDesc: "Select currency for pricing and billing display",
      dateFormatDesc: "Choose how dates are displayed",
      timeZoneDesc: "Select timezone for post scheduling",
      preview: "Preview",
      currentSettings: "Current Settings",
      sampleDate: "Sample Date",
      samplePrice: "Sample Price",
      sampleTime: "Sample Time"
    }
  };

  const t = text?.[selectedLanguage] || text?.en;

  const formatSampleDate = () => {
    const date = new Date('2025-12-31T15:30:00');
    switch (selectedDateFormat) {
      case 'DD/MM/YYYY':
        return '31/12/2025';
      case 'MM/DD/YYYY':
        return '12/31/2025';
      case 'YYYY-MM-DD':
        return '2025-12-31';
      default:
        return '31/12/2025';
    }
  };

  const formatSamplePrice = () => {
    const amount = 1299;
    switch (selectedCurrency) {
      case 'THB':
        return '฿1,299.00';
      case 'USD':
        return '$39.99';
      case 'EUR':
        return '€35.99';
      case 'SGD':
        return 'S$54.99';
      default:
        return '฿1,299.00';
    }
  };

  const formatSampleTime = () => {
    const time = new Date('2025-12-31T15:30:00');
    return time?.toLocaleTimeString(selectedLanguage === 'th' ? 'th-TH' : 'en-US', {
      timeZone: selectedTimeZone,
      hour: '2-digit',
      minute: '2-digit',
      timeZoneName: 'short'
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <Icon name="Globe" size={24} className="text-primary" />
        <h2 className="text-xl font-semibold text-foreground">{t?.title}</h2>
      </div>
      {/* Language Settings */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Select
              label={t?.language}
              description={t?.languageDesc}
              options={languageOptions}
              value={selectedLanguage}
              onChange={handleLanguageChange}
            />
          </div>

          <div>
            <Select
              label={t?.currency}
              description={t?.currencyDesc}
              options={currencyOptions}
              value={selectedCurrency}
              onChange={setSelectedCurrency}
            />
          </div>

          <div>
            <Select
              label={t?.dateFormat}
              description={t?.dateFormatDesc}
              options={dateFormatOptions}
              value={selectedDateFormat}
              onChange={setSelectedDateFormat}
            />
          </div>

          <div>
            <Select
              label={t?.timeZone}
              description={t?.timeZoneDesc}
              options={timeZoneOptions}
              value={selectedTimeZone}
              onChange={setSelectedTimeZone}
            />
          </div>
        </div>
      </div>
      {/* Preview Section */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">{t?.preview}</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Calendar" size={16} className="text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">{t?.sampleDate}</span>
            </div>
            <p className="text-lg font-semibold text-foreground">{formatSampleDate()}</p>
          </div>

          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="DollarSign" size={16} className="text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">{t?.samplePrice}</span>
            </div>
            <p className="text-lg font-semibold text-foreground">{formatSamplePrice()}</p>
          </div>

          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Clock" size={16} className="text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">{t?.sampleTime}</span>
            </div>
            <p className="text-lg font-semibold text-foreground">{formatSampleTime()}</p>
          </div>
        </div>
      </div>
      {/* Current Settings Summary */}
      <div className="bg-primary/5 border border-primary/20 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">{t?.currentSettings}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">{t?.language}:</span>
            <span className="font-medium text-foreground">
              {languageOptions?.find(opt => opt?.value === selectedLanguage)?.label}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">{t?.currency}:</span>
            <span className="font-medium text-foreground">
              {currencyOptions?.find(opt => opt?.value === selectedCurrency)?.label}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">{t?.dateFormat}:</span>
            <span className="font-medium text-foreground">{selectedDateFormat}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">{t?.timeZone}:</span>
            <span className="font-medium text-foreground">
              {timeZoneOptions?.find(opt => opt?.value === selectedTimeZone)?.label}
            </span>
          </div>
        </div>
      </div>
      {/* Save Button */}
      <div className="flex justify-end pt-4">
        <Button onClick={handleSave} iconName="Save" iconPosition="left">
          {t?.save}
        </Button>
      </div>
    </div>
  );
};

export default LanguageSection;