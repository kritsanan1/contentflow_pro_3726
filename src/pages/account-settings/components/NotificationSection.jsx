import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';

const NotificationSection = ({ language = 'th' }) => {
  const [notifications, setNotifications] = useState({
    email: {
      postScheduled: true,
      postPublished: true,
      newComments: true,
      newMessages: true,
      weeklyReport: true,
      billingUpdates: true,
      securityAlerts: true,
      teamActivity: false
    },
    push: {
      postScheduled: false,
      postPublished: true,
      newComments: true,
      newMessages: true,
      weeklyReport: false,
      billingUpdates: true,
      securityAlerts: true,
      teamActivity: false
    },
    sms: {
      securityAlerts: true,
      billingUpdates: false,
      criticalIssues: true
    }
  });

  const handleNotificationChange = (category, type, value) => {
    setNotifications(prev => ({
      ...prev,
      [category]: {
        ...prev?.[category],
        [type]: value
      }
    }));
  };

  const handleSave = () => {
    console.log('Saving notification preferences:', notifications);
  };

  const text = {
    th: {
      title: "การแจ้งเตือน",
      emailNotifications: "การแจ้งเตือนทางอีเมล",
      pushNotifications: "การแจ้งเตือนแบบ Push",
      smsNotifications: "การแจ้งเตือนทาง SMS",
      postScheduled: "เมื่อโพสต์ถูกกำหนดเวลา",
      postPublished: "เมื่อโพสต์ถูกเผยแพร่",
      newComments: "ความคิดเห็นใหม่",
      newMessages: "ข้อความใหม่",
      weeklyReport: "รายงานประจำสัปดาห์",
      billingUpdates: "อัปเดตการเรียกเก็บเงิน",
      securityAlerts: "การแจ้งเตือนความปลอดภัย",
      teamActivity: "กิจกรรมของทีม",
      criticalIssues: "ปัญหาที่สำคัญ",
      save: "บันทึกการตั้งค่า",
      emailDesc: "รับการแจ้งเตือนผ่านอีเมลของคุณ",
      pushDesc: "รับการแจ้งเตือนแบบ Push บนอุปกรณ์ของคุณ",
      smsDesc: "รับการแจ้งเตือนทาง SMS สำหรับเหตุการณ์สำคัญ",
      postScheduledDesc: "แจ้งเตือนเมื่อโพสต์ถูกกำหนดเวลาสำเร็จ",
      postPublishedDesc: "แจ้งเตือนเมื่อโพสต์ถูกเผยแพร่แล้ว",
      newCommentsDesc: "แจ้งเตือนเมื่อมีความคิดเห็นใหม่ในโพสต์ของคุณ",
      newMessagesDesc: "แจ้งเตือนเมื่อมีข้อความใหม่",
      weeklyReportDesc: "รับรายงานสรุปประจำสัปดาห์",
      billingUpdatesDesc: "แจ้งเตือนเกี่ยวกับการเรียกเก็บเงินและการชำระเงิน",
      securityAlertsDesc: "แจ้งเตือนเกี่ยวกับความปลอดภัยของบัญชี",
      teamActivityDesc: "แจ้งเตือนเกี่ยวกับกิจกรรมของสมาชิกในทีม",
      criticalIssuesDesc: "แจ้งเตือนปัญหาที่ต้องการความสนใจเร่งด่วน"
    },
    en: {
      title: "Notifications",
      emailNotifications: "Email Notifications",
      pushNotifications: "Push Notifications",
      smsNotifications: "SMS Notifications",
      postScheduled: "Post Scheduled",
      postPublished: "Post Published",
      newComments: "New Comments",
      newMessages: "New Messages",
      weeklyReport: "Weekly Report",
      billingUpdates: "Billing Updates",
      securityAlerts: "Security Alerts",
      teamActivity: "Team Activity",
      criticalIssues: "Critical Issues",
      save: "Save Preferences",
      emailDesc: "Receive notifications via your email address",
      pushDesc: "Receive push notifications on your devices",
      smsDesc: "Receive SMS notifications for critical events",
      postScheduledDesc: "Notify when posts are successfully scheduled",
      postPublishedDesc: "Notify when posts are published",
      newCommentsDesc: "Notify when there are new comments on your posts",
      newMessagesDesc: "Notify when you receive new messages",
      weeklyReportDesc: "Receive weekly summary reports",
      billingUpdatesDesc: "Notify about billing and payment updates",
      securityAlertsDesc: "Notify about account security events",
      teamActivityDesc: "Notify about team member activities",
      criticalIssuesDesc: "Notify about issues requiring urgent attention"
    }
  };

  const t = text?.[language] || text?.en;

  const notificationCategories = [
    {
      key: 'email',
      title: t?.emailNotifications,
      description: t?.emailDesc,
      icon: 'Mail',
      items: [
        { key: 'postScheduled', label: t?.postScheduled, description: t?.postScheduledDesc },
        { key: 'postPublished', label: t?.postPublished, description: t?.postPublishedDesc },
        { key: 'newComments', label: t?.newComments, description: t?.newCommentsDesc },
        { key: 'newMessages', label: t?.newMessages, description: t?.newMessagesDesc },
        { key: 'weeklyReport', label: t?.weeklyReport, description: t?.weeklyReportDesc },
        { key: 'billingUpdates', label: t?.billingUpdates, description: t?.billingUpdatesDesc },
        { key: 'securityAlerts', label: t?.securityAlerts, description: t?.securityAlertsDesc },
        { key: 'teamActivity', label: t?.teamActivity, description: t?.teamActivityDesc }
      ]
    },
    {
      key: 'push',
      title: t?.pushNotifications,
      description: t?.pushDesc,
      icon: 'Smartphone',
      items: [
        { key: 'postScheduled', label: t?.postScheduled, description: t?.postScheduledDesc },
        { key: 'postPublished', label: t?.postPublished, description: t?.postPublishedDesc },
        { key: 'newComments', label: t?.newComments, description: t?.newCommentsDesc },
        { key: 'newMessages', label: t?.newMessages, description: t?.newMessagesDesc },
        { key: 'weeklyReport', label: t?.weeklyReport, description: t?.weeklyReportDesc },
        { key: 'billingUpdates', label: t?.billingUpdates, description: t?.billingUpdatesDesc },
        { key: 'securityAlerts', label: t?.securityAlerts, description: t?.securityAlertsDesc },
        { key: 'teamActivity', label: t?.teamActivity, description: t?.teamActivityDesc }
      ]
    },
    {
      key: 'sms',
      title: t?.smsNotifications,
      description: t?.smsDesc,
      icon: 'MessageSquare',
      items: [
        { key: 'securityAlerts', label: t?.securityAlerts, description: t?.securityAlertsDesc },
        { key: 'billingUpdates', label: t?.billingUpdates, description: t?.billingUpdatesDesc },
        { key: 'criticalIssues', label: t?.criticalIssues, description: t?.criticalIssuesDesc }
      ]
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <Icon name="Bell" size={24} className="text-primary" />
        <h2 className="text-xl font-semibold text-foreground">{t?.title}</h2>
      </div>
      {notificationCategories?.map((category) => (
        <div key={category?.key} className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Icon name={category?.icon} size={20} className="text-primary" />
            <div>
              <h3 className="text-lg font-semibold text-foreground">{category?.title}</h3>
              <p className="text-sm text-muted-foreground">{category?.description}</p>
            </div>
          </div>

          <div className="space-y-4">
            {category?.items?.map((item) => (
              <div key={item?.key} className="flex items-start space-x-3 p-4 rounded-lg hover:bg-muted transition-colors duration-150">
                <Checkbox
                  checked={notifications?.[category?.key]?.[item?.key]}
                  onChange={(e) => handleNotificationChange(category?.key, item?.key, e?.target?.checked)}
                  className="mt-1"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-foreground">{item?.label}</h4>
                    {notifications?.[category?.key]?.[item?.key] && (
                      <Icon name="Check" size={16} className="text-success" />
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{item?.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      {/* Save Button */}
      <div className="flex justify-end pt-4">
        <Button onClick={handleSave} iconName="Save" iconPosition="left">
          {t?.save}
        </Button>
      </div>
    </div>
  );
};

export default NotificationSection;