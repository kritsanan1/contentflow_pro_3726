import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const QuickResponseTemplates = ({ onSelectTemplate, onCreateTemplate }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [newTemplate, setNewTemplate] = useState({ title: '', content: '' });
  const [showCreateForm, setShowCreateForm] = useState(false);

  const defaultTemplates = [
    {
      id: 1,
      title: 'ขอบคุณสำหรับความคิดเห็น',
      content: 'ขอบคุณมากสำหรับความคิดเห็นของคุณ! เราขอขอบคุณที่สละเวลามาแสดงความคิดเห็น 🙏',
      category: 'general',
      usageCount: 45
    },
    {
      id: 2,
      title: 'ตอบคำถามทั่วไป',
      content: 'สวัสดีครับ/ค่ะ ขอบคุณสำหรับคำถาม เราจะตอบกลับให้คุณโดยเร็วที่สุด หากมีคำถามเพิ่มเติม สามารถติดต่อเราได้ตลอดเวลา',
      category: 'support',
      usageCount: 32
    },
    {
      id: 3,
      title: 'ขอโทษสำหรับปัญหา',
      content: 'เราขออภัยอย่างยิ่งสำหรับปัญหาที่เกิดขึ้น เราจะดำเนินการแก้ไขและปรับปรุงให้ดีขึ้น ขอบคุณสำหรับการแจ้งให้ทราบ',
      category: 'support',
      usageCount: 28
    },
    {
      id: 4,
      title: 'ชื่นชมและกำลังใจ',
      content: 'ขอบคุณมากสำหรับกำลังใจ! คำพูดของคุณเป็นแรงบันดาลใจให้เราทำงานต่อไปอย่างเต็มที่ 💪❤️',
      category: 'positive',
      usageCount: 67
    },
    {
      id: 5,
      title: 'ข้อมูลการติดต่อ',
      content: 'หากต้องการข้อมูลเพิ่มเติม สามารถติดต่อเราได้ที่:\n📞 โทร: 02-xxx-xxxx\n📧 อีเมล: info@company.com\n🕐 เวลาทำการ: จันทr์-ศุกร์ 9:00-18:00',
      category: 'info',
      usageCount: 19
    },
    {
      id: 6,
      title: 'ขอข้อมูลเพิ่มเติม',
      content: 'ขอบคุณสำหรับความสนใจ! เราจะส่งข้อมูลเพิ่มเติมให้คุณทาง DM หรือหากต้องการข้อมูลด่วน สามารถติดต่อเราโดยตรงได้เลย',
      category: 'sales',
      usageCount: 41
    }
  ];

  const categories = [
    { value: 'all', label: 'ทั้งหมด', icon: 'MessageSquare' },
    { value: 'general', label: 'ทั่วไป', icon: 'MessageCircle' },
    { value: 'support', label: 'สนับสนุน', icon: 'HelpCircle' },
    { value: 'positive', label: 'เชิงบวก', icon: 'Heart' },
    { value: 'info', label: 'ข้อมูล', icon: 'Info' },
    { value: 'sales', label: 'ขาย', icon: 'ShoppingBag' }
  ];

  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredTemplates = selectedCategory === 'all' 
    ? defaultTemplates 
    : defaultTemplates?.filter(template => template?.category === selectedCategory);

  const handleCreateTemplate = () => {
    if (newTemplate?.title?.trim() && newTemplate?.content?.trim()) {
      onCreateTemplate({
        ...newTemplate,
        id: Date.now(),
        category: 'custom',
        usageCount: 0
      });
      setNewTemplate({ title: '', content: '' });
      setShowCreateForm(false);
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <Icon name="MessageSquare" size={20} className="text-primary" />
          <h3 className="font-medium text-foreground">เทมเพลตตอบกลับด่วน</h3>
          <span className="bg-muted text-muted-foreground text-xs px-2 py-1 rounded-full">
            {filteredTemplates?.length}
          </span>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowCreateForm(!showCreateForm)}
            iconName="Plus"
            iconPosition="left"
            iconSize={14}
          >
            สร้างใหม่
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <Icon name={isExpanded ? "ChevronUp" : "ChevronDown"} size={16} />
          </Button>
        </div>
      </div>
      {/* Content */}
      {isExpanded && (
        <div className="p-4">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-4">
            {categories?.map((category) => (
              <Button
                key={category?.value}
                variant={selectedCategory === category?.value ? "default" : "ghost"}
                size="sm"
                onClick={() => setSelectedCategory(category?.value)}
                iconName={category?.icon}
                iconPosition="left"
                iconSize={14}
              >
                {category?.label}
              </Button>
            ))}
          </div>

          {/* Create Template Form */}
          {showCreateForm && (
            <div className="bg-muted/50 rounded-lg p-4 mb-4">
              <h4 className="font-medium text-foreground mb-3">สร้างเทมเพลตใหม่</h4>
              <div className="space-y-3">
                <Input
                  label="ชื่อเทมเพลต"
                  value={newTemplate?.title}
                  onChange={(e) => setNewTemplate(prev => ({ ...prev, title: e?.target?.value }))}
                  placeholder="ใส่ชื่อเทมเพลต..."
                />
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    เนื้อหาตอบกลับ
                  </label>
                  <textarea
                    value={newTemplate?.content}
                    onChange={(e) => setNewTemplate(prev => ({ ...prev, content: e?.target?.value }))}
                    placeholder="ใส่เนื้อหาการตอบกลับ..."
                    className="w-full p-3 border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                    rows={4}
                  />
                </div>
                <div className="flex justify-end space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowCreateForm(false)}
                  >
                    ยกเลิก
                  </Button>
                  <Button
                    variant="default"
                    size="sm"
                    onClick={handleCreateTemplate}
                    disabled={!newTemplate?.title?.trim() || !newTemplate?.content?.trim()}
                  >
                    บันทึก
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Template List */}
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {filteredTemplates?.map((template) => (
              <div
                key={template?.id}
                className="border border-border rounded-lg p-3 hover:bg-muted/50 transition-colors duration-150 cursor-pointer"
                onClick={() => onSelectTemplate(template)}
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-foreground text-sm">
                    {template?.title}
                  </h4>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-muted-foreground">
                      ใช้ {template?.usageCount} ครั้ง
                    </span>
                    <Icon name="Copy" size={14} className="text-muted-foreground" />
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                  {template?.content}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-full capitalize">
                    {template?.category === 'general' && 'ทั่วไป'}
                    {template?.category === 'support' && 'สนับสนุน'}
                    {template?.category === 'positive' && 'เชิงบวก'}
                    {template?.category === 'info' && 'ข้อมูล'}
                    {template?.category === 'sales' && 'ขาย'}
                    {template?.category === 'custom' && 'กำหนดเอง'}
                  </span>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e?.stopPropagation();
                      onSelectTemplate(template);
                    }}
                    iconName="Send"
                    iconSize={14}
                  >
                    ใช้เทมเพลต
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {filteredTemplates?.length === 0 && (
            <div className="text-center py-8">
              <Icon name="MessageSquare" size={48} className="mx-auto text-muted-foreground mb-3" />
              <p className="text-muted-foreground">ไม่พบเทมเพลตในหมวดหมู่นี้</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default QuickResponseTemplates;