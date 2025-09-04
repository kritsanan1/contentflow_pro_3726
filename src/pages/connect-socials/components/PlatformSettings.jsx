import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const PlatformSettings = ({ platform, onSave, onCancel }) => {
  const [settings, setSettings] = useState({
    autoPost: platform?.settings?.autoPost || false,
    defaultHashtags: platform?.settings?.defaultHashtags || '',
    postFormat: platform?.settings?.postFormat || 'standard',
    audienceTargeting: platform?.settings?.audienceTargeting || 'all',
    contentFilters: platform?.settings?.contentFilters || [],
    schedulingPreference: platform?.settings?.schedulingPreference || 'optimal',
    ...platform?.settings
  });

  const [isSaving, setIsSaving] = useState(false);

  const postFormatOptions = [
    { value: 'standard', label: 'มาตรฐาน' },
    { value: 'story', label: 'สตอรี่' },
    { value: 'carousel', label: 'คาร์รูเซล' },
    { value: 'video', label: 'วิดีโอ' }
  ];

  const audienceOptions = [
    { value: 'all', label: 'ทุกคน' },
    { value: 'followers', label: 'ผู้ติดตามเท่านั้น' },
    { value: 'custom', label: 'กำหนดเอง' }
  ];

  const schedulingOptions = [
    { value: 'optimal', label: 'เวลาที่เหมาะสมที่สุด' },
    { value: 'immediate', label: 'โพสต์ทันที' },
    { value: 'custom', label: 'กำหนดเวลาเอง' }
  ];

  const contentFilterOptions = [
    { id: 'adult', label: 'เนื้อหาสำหรับผู้ใหญ่' },
    { id: 'violence', label: 'ความรุนแรง' },
    { id: 'spam', label: 'สแปม' },
    { id: 'inappropriate', label: 'เนื้อหาไม่เหมาะสม' }
  ];

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await onSave(platform?.id, settings);
    } finally {
      setIsSaving(false);
    }
  };

  const handleFilterChange = (filterId, checked) => {
    setSettings(prev => ({
      ...prev,
      contentFilters: checked 
        ? [...prev?.contentFilters, filterId]
        : prev?.contentFilters?.filter(id => id !== filterId)
    }));
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg overflow-hidden bg-muted flex items-center justify-center">
            <img
              src={platform?.logo}
              alt={`${platform?.name} logo`}
              className="w-6 h-6 object-contain"
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">ตั้งค่า {platform?.name}</h3>
            <p className="text-sm text-muted-foreground">กำหนดค่าการโพสต์และการจัดการเนื้อหา</p>
          </div>
        </div>
        
        <Button variant="ghost" size="icon" onClick={onCancel}>
          <Icon name="X" size={20} />
        </Button>
      </div>
      <div className="space-y-6">
        {/* Auto Posting */}
        <div className="space-y-4">
          <h4 className="font-medium text-foreground">การโพสต์อัตโนมัติ</h4>
          
          <Checkbox
            label="เปิดใช้งานการโพสต์อัตโนมัติ"
            description="อนุญาตให้ระบบโพสต์เนื้อหาไปยังแพลตฟอร์มนี้โดยอัตโนมัติ"
            checked={settings?.autoPost}
            onChange={(e) => setSettings(prev => ({ ...prev, autoPost: e?.target?.checked }))}
          />

          <Select
            label="ความถี่ในการโพสต์"
            options={schedulingOptions}
            value={settings?.schedulingPreference}
            onChange={(value) => setSettings(prev => ({ ...prev, schedulingPreference: value }))}
            disabled={!settings?.autoPost}
          />
        </div>

        {/* Content Settings */}
        <div className="space-y-4">
          <h4 className="font-medium text-foreground">การตั้งค่าเนื้อหา</h4>
          
          <Select
            label="รูปแบบการโพสต์เริ่มต้น"
            options={postFormatOptions}
            value={settings?.postFormat}
            onChange={(value) => setSettings(prev => ({ ...prev, postFormat: value }))}
          />

          <Input
            label="แฮชแท็กเริ่มต้น"
            type="text"
            placeholder="#contentflow #socialmedia #thailand"
            description="แฮชแท็กที่จะเพิ่มในทุกโพสต์ (คั่นด้วยเว้นวรรค)"
            value={settings?.defaultHashtags}
            onChange={(e) => setSettings(prev => ({ ...prev, defaultHashtags: e?.target?.value }))}
          />

          <Select
            label="กลุ่มเป้าหมาย"
            options={audienceOptions}
            value={settings?.audienceTargeting}
            onChange={(value) => setSettings(prev => ({ ...prev, audienceTargeting: value }))}
          />
        </div>

        {/* Content Filters */}
        <div className="space-y-4">
          <h4 className="font-medium text-foreground">ตัวกรองเนื้อหา</h4>
          <p className="text-sm text-muted-foreground">เลือกประเภทเนื้อหาที่ต้องการกรองออก</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {contentFilterOptions?.map((filter) => (
              <Checkbox
                key={filter?.id}
                label={filter?.label}
                checked={settings?.contentFilters?.includes(filter?.id)}
                onChange={(e) => handleFilterChange(filter?.id, e?.target?.checked)}
              />
            ))}
          </div>
        </div>

        {/* Platform Specific Settings */}
        {platform?.id === 'instagram' && (
          <div className="space-y-4">
            <h4 className="font-medium text-foreground">ตั้งค่าเฉพาะ Instagram</h4>
            
            <Checkbox
              label="โพสต์ไปยัง Stories อัตโนมัติ"
              description="สร้าง Story จากโพสต์ฟีดโดยอัตโนมัติ"
              checked={settings?.autoStory || false}
              onChange={(e) => setSettings(prev => ({ ...prev, autoStory: e?.target?.checked }))}
            />

            <Checkbox
              label="เปิดใช้งาน Shopping Tags"
              description="เพิ่มแท็กสินค้าในโพสต์ที่เกี่ยวข้อง"
              checked={settings?.shoppingTags || false}
              onChange={(e) => setSettings(prev => ({ ...prev, shoppingTags: e?.target?.checked }))}
            />
          </div>
        )}

        {platform?.id === 'facebook' && (
          <div className="space-y-4">
            <h4 className="font-medium text-foreground">ตั้งค่าเฉพาะ Facebook</h4>
            
            <Checkbox
              label="โพสต์ไปยังเพจธุรกิจ"
              description="โพสต์ไปยังเพจธุรกิจแทนโปรไฟล์ส่วนตัว"
              checked={settings?.postToPage || false}
              onChange={(e) => setSettings(prev => ({ ...prev, postToPage: e?.target?.checked }))}
            />

            <Checkbox
              label="เปิดใช้งาน Cross-posting"
              description="โพสต์ไปยัง Instagram พร้อมกันโดยอัตโนมัติ"
              checked={settings?.crossPost || false}
              onChange={(e) => setSettings(prev => ({ ...prev, crossPost: e?.target?.checked }))}
            />
          </div>
        )}

        {/* API Settings */}
        <div className="space-y-4">
          <h4 className="font-medium text-foreground">ตั้งค่า API</h4>
          
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">Rate Limit</span>
              <span className="text-sm text-muted-foreground">
                {platform?.rateLimit?.used || 0}/{platform?.rateLimit?.total || 100} requests
              </span>
            </div>
            <div className="w-full bg-background rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ 
                  width: `${Math.min(((platform?.rateLimit?.used || 0) / (platform?.rateLimit?.total || 100)) * 100, 100)}%` 
                }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              รีเซ็ตใน {platform?.rateLimit?.resetTime || '1 ชั่วโมง'}
            </p>
          </div>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex items-center justify-end space-x-3 mt-8 pt-6 border-t border-border">
        <Button variant="outline" onClick={onCancel}>
          ยกเลิก
        </Button>
        <Button 
          variant="default" 
          onClick={handleSave}
          loading={isSaving}
          iconName="Save"
          iconPosition="left"
        >
          บันทึกการตั้งค่า
        </Button>
      </div>
    </div>
  );
};

export default PlatformSettings;