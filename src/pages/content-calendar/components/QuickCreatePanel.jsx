import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const QuickCreatePanel = ({ 
  isOpen, 
  onClose, 
  onCreatePost, 
  selectedDate,
  className = ''
}) => {
  const [formData, setFormData] = useState({
    content: '',
    platforms: [],
    postType: 'text',
    scheduledTime: '',
    media: []
  });

  const [isGeneratingAI, setIsGeneratingAI] = useState(false);

  const platformOptions = [
    { id: 'facebook', label: 'Facebook', color: 'bg-blue-500' },
    { id: 'instagram', label: 'Instagram', color: 'bg-pink-500' },
    { id: 'twitter', label: 'Twitter', color: 'bg-sky-500' },
    { id: 'linkedin', label: 'LinkedIn', color: 'bg-blue-700' },
    { id: 'tiktok', label: 'TikTok', color: 'bg-black' }
  ];

  const postTypeOptions = [
    { value: 'text', label: 'ข้อความ' },
    { value: 'image', label: 'รูปภาพ' },
    { value: 'video', label: 'วิดีโอ' },
    { value: 'carousel', label: 'แกลเลอรี่' }
  ];

  const aiPrompts = [
    "สร้างโพสต์เกี่ยวกับการตลาดดิจิทัล",
    "เขียนเนื้อหาเกี่ยวกับผลิตภัณฑ์ใหม่",
    "สร้างโพสต์สำหรับวันหยุด",
    "เขียนเนื้อหาสำหรับการโปรโมชั่น",
    "สร้างโพสต์แนะนำทีม"
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handlePlatformToggle = (platformId) => {
    setFormData(prev => ({
      ...prev,
      platforms: prev?.platforms?.includes(platformId)
        ? prev?.platforms?.filter(p => p !== platformId)
        : [...prev?.platforms, platformId]
    }));
  };

  const handleAIGenerate = async (prompt) => {
    setIsGeneratingAI(true);
    
    // Simulate AI content generation
    setTimeout(() => {
      const aiContent = `🚀 ${prompt}\n\nนี่คือเนื้อหาที่สร้างโดย AI สำหรับโพสต์ของคุณ ซึ่งได้รับการปรับแต่งให้เหมาะสมกับแพลตฟอร์มโซเชียลมีเดียและกลุ่มเป้าหมายของคุณ\n\n#DigitalMarketing #Thailand #SocialMedia #ContentCreation`;
      
      handleInputChange('content', aiContent);
      setIsGeneratingAI(false);
    }, 2000);
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    
    if (!formData?.content?.trim() || formData?.platforms?.length === 0) {
      return;
    }

    const newPost = {
      id: Date.now()?.toString(),
      content: formData?.content,
      platforms: formData?.platforms,
      postType: formData?.postType,
      scheduledTime: formData?.scheduledTime || new Date(selectedDate)?.toISOString(),
      status: 'scheduled',
      media: formData?.media,
      engagementPrediction: Math.floor(Math.random() * 30) + 70,
      createdAt: new Date()?.toISOString()
    };

    onCreatePost(newPost);
    
    // Reset form
    setFormData({
      content: '',
      platforms: [],
      postType: 'text',
      scheduledTime: '',
      media: []
    });
    
    onClose();
  };

  const formatDateForInput = (date) => {
    if (!date) return '';
    const d = new Date(date);
    d?.setHours(9, 0, 0, 0); // Default to 9 AM
    return d?.toISOString()?.slice(0, 16);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 z-1200" onClick={onClose} />
      {/* Panel */}
      <div className={`
        fixed right-0 top-0 h-full w-96 bg-card border-l border-border z-1300 
        transform transition-transform duration-300 overflow-y-auto
        ${className}
      `}>
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-foreground">สร้างโพสต์ใหม่</h2>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <Icon name="X" size={20} />
            </Button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* AI Content Generation */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">สร้างเนื้อหาด้วย AI</label>
              <div className="space-y-2">
                {aiPrompts?.map((prompt, index) => (
                  <Button
                    key={index}
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleAIGenerate(prompt)}
                    disabled={isGeneratingAI}
                    className="w-full justify-start text-left"
                  >
                    <Icon name="Sparkles" size={14} className="mr-2" />
                    {prompt}
                  </Button>
                ))}
              </div>
              {isGeneratingAI && (
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Icon name="Loader2" size={16} className="animate-spin" />
                  <span>กำลังสร้างเนื้อหา...</span>
                </div>
              )}
            </div>

            {/* Content */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">เนื้อหาโพสต์</label>
              <textarea
                value={formData?.content}
                onChange={(e) => handleInputChange('content', e?.target?.value)}
                placeholder="เขียนเนื้อหาโพสต์ของคุณที่นี่..."
                className="w-full h-32 p-3 border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
              <div className="text-xs text-muted-foreground mt-1">
                {formData?.content?.length}/2000 ตัวอักษร
              </div>
            </div>

            {/* Platform Selection */}
            <div>
              <label className="text-sm font-medium text-foreground mb-3 block">เลือกแพลตฟอร์ม</label>
              <div className="space-y-2">
                {platformOptions?.map((platform) => (
                  <div key={platform?.id} className="flex items-center space-x-3">
                    <Checkbox
                      checked={formData?.platforms?.includes(platform?.id)}
                      onChange={() => handlePlatformToggle(platform?.id)}
                    />
                    <div className="flex items-center space-x-2">
                      <div className={`w-4 h-4 rounded-full ${platform?.color}`}></div>
                      <span className="text-sm">{platform?.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Post Type */}
            <Select
              label="ประเภทโพสต์"
              options={postTypeOptions}
              value={formData?.postType}
              onChange={(value) => handleInputChange('postType', value)}
            />

            {/* Scheduled Time */}
            <Input
              label="กำหนดเวลาโพสต์"
              type="datetime-local"
              value={formData?.scheduledTime || formatDateForInput(selectedDate)}
              onChange={(e) => handleInputChange('scheduledTime', e?.target?.value)}
            />

            {/* Media Upload */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">อัปโหลดสื่อ</label>
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                <Icon name="Upload" size={24} className="mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-2">ลากไฟล์มาวางที่นี่ หรือคลิกเพื่อเลือก</p>
                <Button type="button" variant="outline" size="sm">
                  เลือกไฟล์
                </Button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex space-x-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="flex-1"
              >
                ยกเลิก
              </Button>
              <Button
                type="submit"
                variant="default"
                className="flex-1"
                disabled={!formData?.content?.trim() || formData?.platforms?.length === 0}
              >
                สร้างโพสต์
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default QuickCreatePanel;