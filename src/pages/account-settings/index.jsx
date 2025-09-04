import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import QuickActionButton from '../../components/ui/QuickActionButton';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

// Import all section components
import ProfileSection from './components/ProfileSection';
import SubscriptionSection from './components/SubscriptionSection';
import PaymentSection from './components/PaymentSection';
import NotificationSection from './components/NotificationSection';
import LanguageSection from './components/LanguageSection';
import SecuritySection from './components/SecuritySection';
import TeamSection from './components/TeamSection';

const AccountSettings = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [language, setLanguage] = useState('th');

  useEffect(() => {
    // Load saved language preference from localStorage
    const savedLanguage = localStorage.getItem('contentflow_language') || 'th';
    setLanguage(savedLanguage);
  }, []);

  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);
    localStorage.setItem('contentflow_language', newLanguage);
  };

  const tabs = [
    {
      id: 'profile',
      label: language === 'th' ? 'ข้อมูลส่วนตัว' : 'Profile',
      icon: 'User',
      component: ProfileSection
    },
    {
      id: 'subscription',
      label: language === 'th' ? 'การสมัครสมาชิก' : 'Subscription',
      icon: 'CreditCard',
      component: SubscriptionSection
    },
    {
      id: 'payment',
      label: language === 'th' ? 'การชำระเงิน' : 'Payment',
      icon: 'Wallet',
      component: PaymentSection
    },
    {
      id: 'notifications',
      label: language === 'th' ? 'การแจ้งเตือน' : 'Notifications',
      icon: 'Bell',
      component: NotificationSection
    },
    {
      id: 'language',
      label: language === 'th' ? 'ภาษาและการแสดงผล' : 'Language & Display',
      icon: 'Globe',
      component: LanguageSection
    },
    {
      id: 'security',
      label: language === 'th' ? 'ความปลอดภัย' : 'Security',
      icon: 'Shield',
      component: SecuritySection
    },
    {
      id: 'team',
      label: language === 'th' ? 'การจัดการทีม' : 'Team Management',
      icon: 'Users',
      component: TeamSection
    }
  ];

  const ActiveComponent = tabs?.find(tab => tab?.id === activeTab)?.component;

  const text = {
    th: {
      title: "การตั้งค่าบัญชี",
      subtitle: "จัดการข้อมูลส่วนตัว การสมัครสมาชิก และการตั้งค่าต่างๆ ของคุณ",
      backToDashboard: "กลับไปที่แดชบอร์ด"
    },
    en: {
      title: "Account Settings",
      subtitle: "Manage your personal information, subscription, and preferences",
      backToDashboard: "Back to Dashboard"
    }
  };

  const t = text?.[language] || text?.en;

  return (
    <div className="min-h-screen bg-background">
      <Header 
        onSidebarToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        isSidebarCollapsed={isSidebarCollapsed}
      />
      <Sidebar 
        isCollapsed={isSidebarCollapsed}
        onToggle={setIsSidebarCollapsed}
      />
      <main className={`transition-all duration-200 ${
        isSidebarCollapsed ? 'lg:ml-16' : 'lg:ml-80'
      } pt-16`}>
        <div className="p-6">
          {/* Header Section */}
          <div className="mb-8">
            <div className="flex items-center space-x-4 mb-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => window.location.href = '/'}
                iconName="ArrowLeft"
              >
                {t?.backToDashboard}
              </Button>
            </div>
            
            <div className="flex items-center space-x-4 mb-2">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="Settings" size={24} className="text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">{t?.title}</h1>
                <p className="text-muted-foreground">{t?.subtitle}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-6">
            {/* Sidebar Navigation */}
            <div className="lg:w-80 shrink-0">
              <div className="bg-card border border-border rounded-lg p-2 sticky top-24">
                <nav className="space-y-1">
                  {tabs?.map((tab) => (
                    <button
                      key={tab?.id}
                      onClick={() => setActiveTab(tab?.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-150 hover:bg-muted ${
                        activeTab === tab?.id
                          ? 'bg-primary text-primary-foreground shadow-sm'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <Icon name={tab?.icon} size={20} />
                      <span className="font-medium">{tab?.label}</span>
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 min-w-0">
              <div className="bg-card border border-border rounded-lg p-6">
                {ActiveComponent && (
                  <ActiveComponent 
                    language={language} 
                    onLanguageChange={handleLanguageChange}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <QuickActionButton />
    </div>
  );
};

export default AccountSettings;