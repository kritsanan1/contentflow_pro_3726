import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TroubleshootingGuide = () => {
  const [expandedSection, setExpandedSection] = useState(null);

  const troubleshootingSteps = [
    {
      id: 'connection-failed',
      title: 'การเชื่อมต่อล้มเหลว',
      icon: 'AlertCircle',
      severity: 'error',
      steps: [
        'ตรวจสอบการเชื่อมต่ออินเทอร์เน็ต',
        'ล้างแคชและคุกกี้ของเบราว์เซอร์',
        'ปิดการใช้งาน Ad Blocker ชั่วคราว',
        'ลองใช้เบราว์เซอร์อื่น',
        'ตรวจสอบว่าบัญชีโซเชียลมีเดียไม่ถูกระงับ'
      ]
    },
    {
      id: 'permission-denied',
      title: 'ไม่ได้รับอนุญาตในการเข้าถึง',
      icon: 'Lock',
      severity: 'warning',
      steps: [
        'ตรวจสอบสิทธิ์การเข้าถึงในแพลตฟอร์ม',
        'อนุญาตสิทธิ์ "เขียน" และ "อ่าน" ให้กับแอป',
        'ตรวจสอบว่าบัญชีเป็น Business Account',
        'รีเฟรชโทเค็นการเข้าถึง',
        'ติดต่อผู้ดูแลระบบหากยังมีปัญหา'
      ]
    },
    {
      id: 'sync-issues',
      title: 'ปัญหาการซิงค์ข้อมูล',
      icon: 'RefreshCw',
      severity: 'warning',
      steps: [
        'คลิกปุ่ม "รีเฟรช" ในการ์ดแพลตฟอร์ม',
        'ตรวจสอบ Rate Limit ของ API',
        'รอสักครู่แล้วลองใหม่',
        'ยกเลิกการเชื่อมต่อแล้วเชื่อมต่อใหม่',
        'ตรวจสอบสถานะเซิร์ฟเวอร์ของแพลตฟอร์ม'
      ]
    },
    {
      id: 'posting-failed',
      title: 'การโพสต์ล้มเหลว',
      icon: 'AlertTriangle',
      severity: 'error',
      steps: [
        'ตรวจสอบขนาดและรูปแบบของไฟล์สื่อ',
        'ตรวจสอบความยาวของข้อความ',
        'ตรวจสอบว่าเนื้อหาไม่ผิดกฎของแพลตฟอร์ม',
        'ตรวจสอบสิทธิ์การโพสต์',
        'ลองโพสต์ด้วยตนเองในแพลตฟอร์ม'
      ]
    },
    {
      id: 'rate-limit',
      title: 'เกิน Rate Limit',
      icon: 'Clock',
      severity: 'info',
      steps: [
        'รอให้ Rate Limit รีเซ็ต',
        'ลดความถี่ในการโพสต์',
        'กระจายการโพสต์ในช่วงเวลาต่างๆ',
        'ตรวจสอบแผนการใช้งาน API',
        'พิจารณาอัปเกรดแผนการใช้งาน'
      ]
    }
  ];

  const commonIssues = [
    {
      question: 'ทำไมการเชื่อมต่อถึงหลุดบ่อยๆ?',
      answer: 'โทเค็นการเข้าถึงอาจหมดอายุ ระบบจะต่ออายุโดยอัตโนมัติ แต่หากยังมีปัญหาให้ลองเชื่อมต่อใหม่'
    },
    {
      question: 'สามารถเชื่อมต่อหลายบัญชีในแพลตฟอร์มเดียวกันได้หรือไม่?',
      answer: 'ได้ คุณสามารถเชื่อมต่อหลายบัญชีในแพลตฟอร์มเดียวกันได้ แต่ละบัญชีจะแสดงเป็นการ์ดแยกกัน'
    },
    {
      question: 'ข้อมูลส่วนตัวปลอดภัยหรือไม่?',
      answer: 'เราใช้การเข้ารหัส SSL และเก็บเฉพาะโทเค็นที่จำเป็น ไม่เก็บรหัสผ่านของคุณ'
    },
    {
      question: 'จะยกเลิกการเชื่อมต่อได้อย่างไร?',
      answer: 'คลิกปุ่ม "ยกเลิกการเชื่อมต่อ" ในการ์ดแพลตฟอร์ม และยกเลิกสิทธิ์ในแพลตฟอร์มนั้นๆ ด้วย'
    }
  ];

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'error': return 'text-error';
      case 'warning': return 'text-warning';
      case 'info': return 'text-primary';
      default: return 'text-muted-foreground';
    }
  };

  const getSeverityBg = (severity) => {
    switch (severity) {
      case 'error': return 'bg-error/10';
      case 'warning': return 'bg-warning/10';
      case 'info': return 'bg-primary/10';
      default: return 'bg-muted';
    }
  };

  const toggleSection = (sectionId) => {
    setExpandedSection(expandedSection === sectionId ? null : sectionId);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="HelpCircle" size={20} className="text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">คู่มือแก้ไขปัญหา</h3>
          <p className="text-sm text-muted-foreground">วิธีแก้ไขปัญหาที่พบบ่อยในการเชื่อมต่อ</p>
        </div>
      </div>
      {/* Troubleshooting Steps */}
      <div className="space-y-4 mb-8">
        <h4 className="font-medium text-foreground">ปัญหาที่พบบ่อย</h4>
        
        {troubleshootingSteps?.map((issue) => (
          <div key={issue?.id} className="border border-border rounded-lg overflow-hidden">
            <button
              onClick={() => toggleSection(issue?.id)}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-muted transition-colors duration-150"
            >
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${getSeverityBg(issue?.severity)}`}>
                  <Icon name={issue?.icon} size={16} className={getSeverityColor(issue?.severity)} />
                </div>
                <span className="font-medium text-foreground">{issue?.title}</span>
              </div>
              <Icon 
                name={expandedSection === issue?.id ? "ChevronUp" : "ChevronDown"} 
                size={16} 
                className="text-muted-foreground"
              />
            </button>
            
            {expandedSection === issue?.id && (
              <div className="px-4 pb-4">
                <div className="bg-background rounded-lg p-4">
                  <p className="text-sm text-muted-foreground mb-3">ขั้นตอนการแก้ไข:</p>
                  <ol className="space-y-2">
                    {issue?.steps?.map((step, index) => (
                      <li key={index} className="flex items-start space-x-3 text-sm">
                        <span className="flex-shrink-0 w-5 h-5 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-medium">
                          {index + 1}
                        </span>
                        <span className="text-foreground">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {/* FAQ Section */}
      <div className="space-y-4">
        <h4 className="font-medium text-foreground">คำถามที่พบบ่อย</h4>
        
        {commonIssues?.map((faq, index) => (
          <div key={index} className="border border-border rounded-lg overflow-hidden">
            <button
              onClick={() => toggleSection(`faq-${index}`)}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-muted transition-colors duration-150"
            >
              <span className="font-medium text-foreground pr-4">{faq?.question}</span>
              <Icon 
                name={expandedSection === `faq-${index}` ? "ChevronUp" : "ChevronDown"} 
                size={16} 
                className="text-muted-foreground flex-shrink-0"
              />
            </button>
            
            {expandedSection === `faq-${index}` && (
              <div className="px-4 pb-4">
                <div className="bg-background rounded-lg p-4">
                  <p className="text-sm text-foreground">{faq?.answer}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Contact Support */}
      <div className="mt-8 pt-6 border-t border-border">
        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-center space-x-3 mb-3">
            <Icon name="MessageCircle" size={20} className="text-primary" />
            <h5 className="font-medium text-foreground">ยังมีปัญหาอยู่?</h5>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            หากยังไม่สามารถแก้ไขปัญหาได้ กรุณาติดต่อทีมสนับสนุนของเรา
          </p>
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm" iconName="Mail" iconPosition="left">
              ส่งอีเมล
            </Button>
            <Button variant="outline" size="sm" iconName="MessageSquare" iconPosition="left">
              แชทสด
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TroubleshootingGuide;