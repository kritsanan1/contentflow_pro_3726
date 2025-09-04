import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SubscriptionSection = ({ language = 'th' }) => {
  const [currentPlan] = useState({
    name: language === 'th' ? 'แผน Pro' : 'Pro Plan',
    price: 1299,
    currency: '฿',
    billingCycle: 'monthly',
    nextBilling: '2025-10-04',
    status: 'active'
  });

  const [usage] = useState({
    postsScheduled: 847,
    postsLimit: 1000,
    accountsConnected: 5,
    accountsLimit: 10,
    teamMembers: 3,
    teamLimit: 5
  });

  const [billingHistory] = useState([
    {
      id: 1,
      date: '2025-09-04',
      amount: 1299,
      status: 'paid',
      invoice: 'INV-2025-001'
    },
    {
      id: 2,
      date: '2025-08-04',
      amount: 1299,
      status: 'paid',
      invoice: 'INV-2025-002'
    },
    {
      id: 3,
      date: '2025-07-04',
      amount: 1299,
      status: 'paid',
      invoice: 'INV-2025-003'
    }
  ]);

  const plans = [
    {
      id: 'starter',
      name: language === 'th' ? 'แผน Starter' : 'Starter Plan',
      price: 499,
      features: [
        language === 'th' ? 'โพสต์ได้ 300 โพสต์/เดือน' : '300 posts per month',
        language === 'th' ? 'เชื่อมต่อได้ 3 บัญชี' : '3 connected accounts',
        language === 'th' ? 'ทีมงาน 1 คน' : '1 team member'
      ]
    },
    {
      id: 'pro',
      name: language === 'th' ? 'แผน Pro' : 'Pro Plan',
      price: 1299,
      features: [
        language === 'th' ? 'โพสต์ได้ 1,000 โพสต์/เดือน' : '1,000 posts per month',
        language === 'th' ? 'เชื่อมต่อได้ 10 บัญชี' : '10 connected accounts',
        language === 'th' ? 'ทีมงาน 5 คน' : '5 team members',
        language === 'th' ? 'AI Content Generation' : 'AI Content Generation'
      ],
      popular: true
    },
    {
      id: 'enterprise',
      name: language === 'th' ? 'แผน Enterprise' : 'Enterprise Plan',
      price: 2999,
      features: [
        language === 'th' ? 'โพสต์ไม่จำกัด' : 'Unlimited posts',
        language === 'th' ? 'เชื่อมต่อไม่จำกัด' : 'Unlimited accounts',
        language === 'th' ? 'ทีมงานไม่จำกัด' : 'Unlimited team members',
        language === 'th' ? 'การสนับสนุนแบบ Priority' : 'Priority support'
      ]
    }
  ];

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return language === 'th' ? date?.toLocaleDateString('th-TH')
      : date?.toLocaleDateString('en-GB');
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat(language === 'th' ? 'th-TH' : 'en-US', {
      style: 'currency',
      currency: 'THB',
      currencyDisplay: 'symbol'
    })?.format(amount);
  };

  const text = {
    th: {
      title: "การสมัครสมาชิก",
      currentPlan: "แผนปัจจุบัน",
      nextBilling: "วันที่เรียกเก็บเงินครั้งถัดไป",
      usage: "การใช้งาน",
      postsScheduled: "โพสต์ที่กำหนดเวลา",
      accountsConnected: "บัญชีที่เชื่อมต่อ",
      teamMembers: "สมาชิกในทีม",
      billingHistory: "ประวัติการเรียกเก็บเงิน",
      date: "วันที่",
      amount: "จำนวนเงิน",
      status: "สถานะ",
      invoice: "ใบแจ้งหนี้",
      paid: "ชำระแล้ว",
      pending: "รอดำเนินการ",
      failed: "ล้มเหลว",
      availablePlans: "แผนที่มีให้เลือก",
      popular: "ยอดนิยม",
      currentPlanBadge: "แผนปัจจุบัน",
      upgrade: "อัปเกรด",
      downgrade: "ดาวน์เกรด",
      manageBilling: "จัดการการเรียกเก็บเงิน",
      cancelSubscription: "ยกเลิกการสมัครสมาชิก",
      monthly: "รายเดือน",
      yearly: "รายปี"
    },
    en: {
      title: "Subscription",
      currentPlan: "Current Plan",
      nextBilling: "Next Billing Date",
      usage: "Usage",
      postsScheduled: "Posts Scheduled",
      accountsConnected: "Accounts Connected",
      teamMembers: "Team Members",
      billingHistory: "Billing History",
      date: "Date",
      amount: "Amount",
      status: "Status",
      invoice: "Invoice",
      paid: "Paid",
      pending: "Pending",
      failed: "Failed",
      availablePlans: "Available Plans",
      popular: "Popular",
      currentPlanBadge: "Current Plan",
      upgrade: "Upgrade",
      downgrade: "Downgrade",
      manageBilling: "Manage Billing",
      cancelSubscription: "Cancel Subscription",
      monthly: "Monthly",
      yearly: "Yearly"
    }
  };

  const t = text?.[language] || text?.en;

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <Icon name="CreditCard" size={24} className="text-primary" />
        <h2 className="text-xl font-semibold text-foreground">{t?.title}</h2>
      </div>
      {/* Current Plan */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">{t?.currentPlan}</h3>
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-primary">{formatCurrency(currentPlan?.price)}</span>
              <span className="text-muted-foreground">/{t?.monthly}</span>
              <span className="bg-success text-success-foreground px-2 py-1 rounded-full text-xs font-medium">
                {currentPlan?.status === 'active' ? (language === 'th' ? 'ใช้งานอยู่' : 'Active') : ''}
              </span>
            </div>
          </div>
          <div className="mt-4 sm:mt-0">
            <p className="text-sm text-muted-foreground">{t?.nextBilling}</p>
            <p className="font-medium text-foreground">{formatDate(currentPlan?.nextBilling)}</p>
          </div>
        </div>

        {/* Usage Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">{t?.postsScheduled}</span>
              <Icon name="Calendar" size={16} className="text-muted-foreground" />
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-lg font-semibold text-foreground">{usage?.postsScheduled}</span>
              <span className="text-sm text-muted-foreground">/ {usage?.postsLimit}</span>
            </div>
            <div className="w-full bg-background rounded-full h-2 mt-2">
              <div 
                className="bg-primary h-2 rounded-full" 
                style={{ width: `${(usage?.postsScheduled / usage?.postsLimit) * 100}%` }}
              />
            </div>
          </div>

          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">{t?.accountsConnected}</span>
              <Icon name="Link" size={16} className="text-muted-foreground" />
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-lg font-semibold text-foreground">{usage?.accountsConnected}</span>
              <span className="text-sm text-muted-foreground">/ {usage?.accountsLimit}</span>
            </div>
            <div className="w-full bg-background rounded-full h-2 mt-2">
              <div 
                className="bg-primary h-2 rounded-full" 
                style={{ width: `${(usage?.accountsConnected / usage?.accountsLimit) * 100}%` }}
              />
            </div>
          </div>

          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">{t?.teamMembers}</span>
              <Icon name="Users" size={16} className="text-muted-foreground" />
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-lg font-semibold text-foreground">{usage?.teamMembers}</span>
              <span className="text-sm text-muted-foreground">/ {usage?.teamLimit}</span>
            </div>
            <div className="w-full bg-background rounded-full h-2 mt-2">
              <div 
                className="bg-primary h-2 rounded-full" 
                style={{ width: `${(usage?.teamMembers / usage?.teamLimit) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
          <Button variant="outline" iconName="Settings">
            {t?.manageBilling}
          </Button>
          <Button variant="destructive" iconName="X">
            {t?.cancelSubscription}
          </Button>
        </div>
      </div>
      {/* Available Plans */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-6">{t?.availablePlans}</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans?.map((plan) => (
            <div 
              key={plan?.id}
              className={`relative border rounded-lg p-6 ${
                plan?.id === 'pro' ?'border-primary bg-primary/5' :'border-border bg-background'
              }`}
            >
              {plan?.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
                    {t?.popular}
                  </span>
                </div>
              )}
              
              {currentPlan?.name === plan?.name && (
                <div className="absolute -top-3 right-4">
                  <span className="bg-success text-success-foreground px-3 py-1 rounded-full text-xs font-medium">
                    {t?.currentPlanBadge}
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h4 className="text-lg font-semibold text-foreground mb-2">{plan?.name}</h4>
                <div className="flex items-center justify-center space-x-1">
                  <span className="text-3xl font-bold text-foreground">{formatCurrency(plan?.price)}</span>
                  <span className="text-muted-foreground">/{t?.monthly}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-6">
                {plan?.features?.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <Icon name="Check" size={16} className="text-success" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                variant={currentPlan?.name === plan?.name ? "outline" : "default"}
                fullWidth
                disabled={currentPlan?.name === plan?.name}
              >
                {currentPlan?.name === plan?.name 
                  ? t?.currentPlanBadge
                  : plan?.price > currentPlan?.price 
                    ? t?.upgrade 
                    : t?.downgrade
                }
              </Button>
            </div>
          ))}
        </div>
      </div>
      {/* Billing History */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-6">{t?.billingHistory}</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 text-sm font-medium text-muted-foreground">{t?.date}</th>
                <th className="text-left py-3 text-sm font-medium text-muted-foreground">{t?.amount}</th>
                <th className="text-left py-3 text-sm font-medium text-muted-foreground">{t?.status}</th>
                <th className="text-left py-3 text-sm font-medium text-muted-foreground">{t?.invoice}</th>
                <th className="text-right py-3 text-sm font-medium text-muted-foreground"></th>
              </tr>
            </thead>
            <tbody>
              {billingHistory?.map((record) => (
                <tr key={record?.id} className="border-b border-border">
                  <td className="py-4 text-sm text-foreground">{formatDate(record?.date)}</td>
                  <td className="py-4 text-sm font-medium text-foreground">{formatCurrency(record?.amount)}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      record?.status === 'paid' ?'bg-success text-success-foreground'
                        : record?.status === 'pending' ?'bg-warning text-warning-foreground' :'bg-error text-error-foreground'
                    }`}>
                      {t?.[record?.status]}
                    </span>
                  </td>
                  <td className="py-4 text-sm text-muted-foreground">{record?.invoice}</td>
                  <td className="py-4 text-right">
                    <Button variant="ghost" size="sm" iconName="Download">
                      {language === 'th' ? 'ดาวน์โหลด' : 'Download'}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionSection;