import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ContentEditor = ({ 
  content, 
  onContentChange, 
  selectedPlatforms,
  onHashtagSuggestion,
  onAIGenerate 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [cursorPosition, setCursorPosition] = useState(0);
  const textareaRef = useRef(null);

  const platformLimits = {
    facebook: 63206,
    instagram: 2200,
    twitter: 280,
    linkedin: 3000,
    tiktok: 2200
  };

  const hashtagSuggestions = [
    '#ธุรกิจไทย', '#การตลาดออนไลน์', '#SME', '#StartupThailand',
    '#DigitalMarketing', '#SocialMedia', '#ContentCreator', '#Influencer',
    '#ThailandBusiness', '#Entrepreneur', '#Innovation', '#Technology'
  ];

  const formatButtons = [
    { name: 'Bold', icon: 'Bold', action: 'bold' },
    { name: 'Italic', icon: 'Italic', action: 'italic' },
    { name: 'Link', icon: 'Link', action: 'link' },
    { name: 'List', icon: 'List', action: 'list' }
  ];

  useEffect(() => {
    if (textareaRef?.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef?.current?.scrollHeight + 'px';
    }
  }, [content]);

  const handleContentChange = (e) => {
    const newContent = e?.target?.value;
    setCursorPosition(e?.target?.selectionStart);
    onContentChange(newContent);
  };

  const insertHashtag = (hashtag) => {
    const textarea = textareaRef?.current;
    const start = textarea?.selectionStart;
    const end = textarea?.selectionEnd;
    const newContent = content?.substring(0, start) + hashtag + ' ' + content?.substring(end);
    onContentChange(newContent);
    
    setTimeout(() => {
      textarea?.focus();
      textarea?.setSelectionRange(start + hashtag?.length + 1, start + hashtag?.length + 1);
    }, 0);
  };

  const getCharacterCount = (platform) => {
    const limit = platformLimits?.[platform] || 2200;
    const remaining = limit - content?.length;
    const isOverLimit = remaining < 0;
    
    return {
      count: content?.length,
      limit,
      remaining: Math.abs(remaining),
      isOverLimit,
      percentage: (content?.length / limit) * 100
    };
  };

  const handleAIGenerate = () => {
    onAIGenerate();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">เนื้อหาโพสต์</h3>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleAIGenerate}
            iconName="Sparkles"
            iconPosition="left"
          >
            AI สร้างเนื้อหา
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            iconName={isExpanded ? "Minimize2" : "Maximize2"}
          >
            {isExpanded ? 'ย่อ' : 'ขยาย'}
          </Button>
        </div>
      </div>
      {/* Formatting Toolbar */}
      <div className="flex items-center space-x-2 p-2 bg-muted rounded-lg">
        {formatButtons?.map((button) => (
          <Button
            key={button?.action}
            variant="ghost"
            size="sm"
            iconName={button?.icon}
            className="w-8 h-8"
          />
        ))}
        <div className="w-px h-6 bg-border mx-2" />
        <Button
          variant="ghost"
          size="sm"
          onClick={onHashtagSuggestion}
          iconName="Hash"
          className="w-8 h-8"
        />
        <Button
          variant="ghost"
          size="sm"
          iconName="AtSign"
          className="w-8 h-8"
        />
      </div>
      {/* Content Textarea */}
      <div className="relative">
        <textarea
          ref={textareaRef}
          value={content}
          onChange={handleContentChange}
          placeholder="เขียนเนื้อหาโพสต์ของคุณที่นี่... \n\nใช้ # สำหรับแฮชแท็ก และ @ สำหรับการแท็กผู้ใช้"
          className={`w-full p-4 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-ring transition-all duration-200 ${
            isExpanded ? 'min-h-[300px]' : 'min-h-[120px]'
          }`}
          style={{ fontFamily: 'Inter, sans-serif' }}
        />
        
        {content?.length === 0 && (
          <div className="absolute top-16 left-4 text-muted-foreground text-sm">
            <p>💡 เคล็ดลับ: ใช้ AI เพื่อสร้างเนื้อหาที่น่าสนใจ</p>
          </div>
        )}
      </div>
      {/* Hashtag Suggestions */}
      <div className="space-y-2">
        <p className="text-sm font-medium text-foreground">แฮชแท็กแนะนำ:</p>
        <div className="flex flex-wrap gap-2">
          {hashtagSuggestions?.map((hashtag, index) => (
            <button
              key={index}
              onClick={() => insertHashtag(hashtag)}
              className="px-3 py-1 text-sm bg-muted hover:bg-primary hover:text-primary-foreground rounded-full transition-colors duration-150"
            >
              {hashtag}
            </button>
          ))}
        </div>
      </div>
      {/* Character Count for Selected Platforms */}
      {selectedPlatforms?.length > 0 && (
        <div className="space-y-3">
          <p className="text-sm font-medium text-foreground">จำนวนตัวอักษรตามแพลตฟอร์ม:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {selectedPlatforms?.map((platform) => {
              const stats = getCharacterCount(platform?.id);
              return (
                <div key={platform?.id} className="p-3 bg-muted rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <Icon name={platform?.icon} size={16} />
                      <span className="text-sm font-medium">{platform?.name}</span>
                    </div>
                    <span className={`text-sm font-medium ${
                      stats?.isOverLimit ? 'text-error' : 'text-muted-foreground'
                    }`}>
                      {stats?.count}/{stats?.limit}
                    </span>
                  </div>
                  <div className="w-full bg-background rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-200 ${
                        stats?.isOverLimit 
                          ? 'bg-error' 
                          : stats?.percentage > 80 
                            ? 'bg-warning' :'bg-success'
                      }`}
                      style={{ width: `${Math.min(stats?.percentage, 100)}%` }}
                    />
                  </div>
                  {stats?.isOverLimit && (
                    <p className="text-xs text-error mt-1">
                      เกินขีดจำกัด {stats?.remaining} ตัวอักษร
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default ContentEditor;