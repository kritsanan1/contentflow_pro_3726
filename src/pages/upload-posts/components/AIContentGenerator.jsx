import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const AIContentGenerator = ({ 
  isOpen, 
  onClose, 
  onContentGenerated,
  selectedPlatforms 
}) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [contentType, setContentType] = useState('promotional');
  const [tone, setTone] = useState('friendly');
  const [language, setLanguage] = useState('thai');
  const [generatedContent, setGeneratedContent] = useState('');

  const contentTypes = [
    { value: 'promotional', label: 'โปรโมชั่น/ขายสินค้า' },
    { value: 'educational', label: 'ให้ความรู้' },
    { value: 'entertaining', label: 'บันเทิง' },
    { value: 'inspirational', label: 'สร้างแรงบันดาลใจ' },
    { value: 'news', label: 'ข่าวสาร/อัปเดต' },
    { value: 'question', label: 'ถามความคิดเห็น' }
  ];

  const toneOptions = [
    { value: 'friendly', label: 'เป็นมิตร' },
    { value: 'professional', label: 'เป็นทางการ' },
    { value: 'casual', label: 'สบายๆ' },
    { value: 'excited', label: 'ตื่นเต้น' },
    { value: 'informative', label: 'ให้ข้อมูล' },
    { value: 'humorous', label: 'ตลก' }
  ];

  const languageOptions = [
    { value: 'thai', label: 'ภาษาไทย' },
    { value: 'english', label: 'English' },
    { value: 'mixed', label: 'ไทย-อังกฤษ (Mixed)' }
  ];

  const mockGeneratedContent = {
    promotional: {
      thai: `🎉 โปรโมชั่นพิเศษสำหรับลูกค้าที่รัก! 

ลดราคาสูงสุด 50% สำหรับสินค้าทุกชิ้น ตั้งแต่วันนี้ - 31 ธันวาคม 2567

✨ สิ่งที่คุณจะได้รับ:
• ส่วนลดพิเศษ
• ของแถมสุดคุ้ม
• บริการหลังการขายที่ดีที่สุด

#โปรโมชั่น #ลดราคา #ช้อปปิ้ง #ธุรกิจไทย`,
      english: `🎉 Special promotion for our valued customers!

Up to 50% off on all items from today until December 31, 2024

✨ What you'll get:
• Exclusive discounts
• Amazing freebies
• Best after-sales service

#Promotion #Sale #Shopping #ThailandBusiness`
    },
    educational: {
      thai: `💡 เคล็ดลับการทำธุรกิจออนไลน์ที่ประสบความสำเร็จ

5 สิ่งสำคัญที่ต้องรู้:
1. เข้าใจกลุ่มเป้าหมาย
2. สร้างเนื้อหาที่มีคุณค่า
3. ใช้ Social Media อย่างมีประสิทธิภาพ
4. วิเคราะห์ข้อมูลอย่างสม่ำเสมอ
5. ปรับปรุงและพัฒนาอย่างต่อเนื่อง

คุณใช้กลยุทธ์ไหนบ้าง? แชร์ประสบการณ์กันในคอมเมนต์! 👇

#ธุรกิจออนไลน์ #การตลาดดิจิทัล #เคล็ดลับธุรกิจ`
    }
  };

  const handleGenerate = async () => {
    if (!prompt?.trim()) return;

    setIsGenerating(true);
    
    // Simulate AI generation delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Get mock content based on selections
    const content = mockGeneratedContent?.[contentType]?.[language] || 
                   mockGeneratedContent?.promotional?.thai;
    
    // Add custom prompt context
    const customizedContent = `${content}\n\n💭 ${prompt}`;
    
    setGeneratedContent(customizedContent);
    setIsGenerating(false);
  };

  const handleUseContent = () => {
    onContentGenerated(generatedContent);
    onClose();
  };

  const handleRegenerateWithVariation = async () => {
    setIsGenerating(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Add variation to existing content
    const variations = [
      '\n\n🔥 จำกัดเวลา! อย่าพลาดโอกาสดีๆ นี้',
      '\n\n⭐ สนใจติดต่อเราได้เลย!',
      '\n\n📞 สอบถามรายละเอียดเพิ่มเติมได้ที่ DM'
    ];
    
    const randomVariation = variations?.[Math.floor(Math.random() * variations?.length)];
    setGeneratedContent(prev => prev + randomVariation);
    setIsGenerating(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-1300 flex items-center justify-center p-4">
      <div className="bg-card rounded-lg shadow-modal w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="Sparkles" size={20} className="text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">AI สร้างเนื้อหา</h2>
              <p className="text-sm text-muted-foreground">ใช้ AI ช่วยสร้างเนื้อหาที่น่าสนใจ</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        <div className="p-6 space-y-6">
          {/* Input Section */}
          <div className="space-y-4">
            <Input
              label="บอก AI ว่าคุณต้องการเนื้อหาแบบไหน"
              placeholder="เช่น: โปรโมทสินค้าใหม่ของร้าน, แชร์เคล็ดลับการใช้งาน, ถามความคิดเห็นลูกค้า..."
              value={prompt}
              onChange={(e) => setPrompt(e?.target?.value)}
              className="min-h-[80px]"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Select
                label="ประเภทเนื้อหา"
                options={contentTypes}
                value={contentType}
                onChange={setContentType}
              />
              
              <Select
                label="โทนการสื่อสาร"
                options={toneOptions}
                value={tone}
                onChange={setTone}
              />
              
              <Select
                label="ภาษา"
                options={languageOptions}
                value={language}
                onChange={setLanguage}
              />
            </div>

            <Button
              onClick={handleGenerate}
              loading={isGenerating}
              disabled={!prompt?.trim()}
              iconName="Sparkles"
              iconPosition="left"
              className="w-full"
            >
              {isGenerating ? 'กำลังสร้างเนื้อหา...' : 'สร้างเนื้อหา'}
            </Button>
          </div>

          {/* Generated Content */}
          {generatedContent && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-foreground">เนื้อหาที่สร้างขึ้น:</h3>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleRegenerateWithVariation}
                    loading={isGenerating}
                    iconName="RefreshCw"
                    iconPosition="left"
                  >
                    สร้างใหม่
                  </Button>
                </div>
              </div>

              <div className="p-4 bg-muted rounded-lg border">
                <pre className="whitespace-pre-wrap text-sm text-foreground font-sans">
                  {generatedContent}
                </pre>
              </div>

              {/* Character count for selected platforms */}
              {selectedPlatforms?.length > 0 && (
                <div className="space-y-2">
                  <p className="text-sm font-medium text-foreground">จำนวนตัวอักษรตามแพลตฟอร์ม:</p>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {selectedPlatforms?.map((platform) => {
                      const limits = {
                        facebook: 63206,
                        instagram: 2200,
                        twitter: 280,
                        linkedin: 3000,
                        tiktok: 2200
                      };
                      const limit = limits?.[platform?.id] || 2200;
                      const count = generatedContent?.length;
                      const isOverLimit = count > limit;
                      
                      return (
                        <div key={platform?.id} className="text-xs">
                          <span className="font-medium">{platform?.name}:</span>
                          <span className={`ml-1 ${isOverLimit ? 'text-error' : 'text-muted-foreground'}`}>
                            {count}/{limit}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="flex items-center space-x-3">
                <Button
                  onClick={handleUseContent}
                  iconName="Check"
                  iconPosition="left"
                >
                  ใช้เนื้อหานี้
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    navigator.clipboard?.writeText(generatedContent);
                  }}
                  iconName="Copy"
                  iconPosition="left"
                >
                  คัดลอก
                </Button>
              </div>
            </div>
          )}

          {/* Tips */}
          <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
            <div className="flex items-start space-x-2">
              <Icon name="Lightbulb" size={16} className="text-primary mt-0.5" />
              <div className="space-y-1">
                <p className="text-sm font-medium text-primary">เคล็ดลับการใช้ AI:</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• ระบุรายละเอียดให้ชัดเจนเพื่อผลลัพธ์ที่ดีกว่า</li>
                  <li>• ลองเปลี่ยนโทนการสื่อสารเพื่อหาสไตล์ที่เหมาะสม</li>
                  <li>• สามารถแก้ไขเนื้อหาที่สร้างขึ้นได้ตามต้องการ</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIContentGenerator;