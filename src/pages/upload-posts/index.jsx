import React, { useState, useEffect } from 'react';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import QuickActionButton from '../../components/ui/QuickActionButton';

// Import all components
import MediaUploadSection from './components/MediaUploadSection';
import ContentEditor from './components/ContentEditor';
import PlatformSelector from './components/PlatformSelector';
import SchedulingControls from './components/SchedulingControls';
import PostPreview from './components/PostPreview';
import AIContentGenerator from './components/AIContentGenerator';
import MediaLibraryModal from './components/MediaLibraryModal';

const UploadPosts = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('thai');
  
  // Content state
  const [postContent, setPostContent] = useState('');
  const [uploadedMedia, setUploadedMedia] = useState([]);
  const [selectedPlatforms, setSelectedPlatforms] = useState([]);
  
  // Scheduling state
  const [schedulingType, setSchedulingType] = useState('now');
  const [scheduledDate, setScheduledDate] = useState('');
  const [timezone, setTimezone] = useState('Asia/Bangkok');
  
  // Modal states
  const [isAIGeneratorOpen, setIsAIGeneratorOpen] = useState(false);
  const [isMediaLibraryOpen, setIsMediaLibraryOpen] = useState(false);
  
  // Form state
  const [isDraft, setIsDraft] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);

  // Load saved language preference
  useEffect(() => {
    const savedLanguage = localStorage.getItem('selectedLanguage') || 'thai';
    setCurrentLanguage(savedLanguage);
  }, []);

  // Auto-save draft functionality
  useEffect(() => {
    const autoSaveTimer = setTimeout(() => {
      if (postContent || uploadedMedia?.length > 0) {
        const draftData = {
          content: postContent,
          media: uploadedMedia,
          platforms: selectedPlatforms,
          schedulingType,
          scheduledDate,
          timestamp: new Date()?.toISOString()
        };
        localStorage.setItem('postDraft', JSON.stringify(draftData));
      }
    }, 2000);

    return () => clearTimeout(autoSaveTimer);
  }, [postContent, uploadedMedia, selectedPlatforms, schedulingType, scheduledDate]);

  // Load draft on component mount
  useEffect(() => {
    const savedDraft = localStorage.getItem('postDraft');
    if (savedDraft) {
      try {
        const draftData = JSON.parse(savedDraft);
        setPostContent(draftData?.content || '');
        setUploadedMedia(draftData?.media || []);
        setSelectedPlatforms(draftData?.platforms || []);
        setSchedulingType(draftData?.schedulingType || 'now');
        setScheduledDate(draftData?.scheduledDate || '');
      } catch (error) {
        console.error('Error loading draft:', error);
      }
    }
  }, []);

  const handleSidebarToggle = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const handleMediaUpload = (mediaItem) => {
    setUploadedMedia(prev => [...prev, mediaItem]);
  };

  const handleMediaRemove = (mediaId) => {
    setUploadedMedia(prev => prev?.filter(item => item?.id !== mediaId));
  };

  const handleMediaLibrarySelect = (mediaItem) => {
    setUploadedMedia(prev => [...prev, mediaItem]);
  };

  const handleContentChange = (content) => {
    setPostContent(content);
  };

  const handlePlatformToggle = (platforms) => {
    setSelectedPlatforms(platforms);
  };

  const handleAIContentGenerated = (content) => {
    setPostContent(content);
  };

  const handleHashtagSuggestion = () => {
    const hashtags = ['#ธุรกิจไทย', '#การตลาดออนไลน์', '#SME'];
    const randomHashtag = hashtags?.[Math.floor(Math.random() * hashtags?.length)];
    setPostContent(prev => prev + ' ' + randomHashtag);
  };

  const handleAIGenerate = () => {
    setIsAIGeneratorOpen(true);
  };

  const validateForm = () => {
    const errors = [];
    
    if (!postContent?.trim() && uploadedMedia?.length === 0) {
      errors?.push('กรุณาเพิ่มเนื้อหาหรือสื่อ');
    }
    
    if (selectedPlatforms?.length === 0) {
      errors?.push('กรุณาเลือกอย่างน้อย 1 แพลตฟอร์ม');
    }
    
    if (schedulingType === 'scheduled' && !scheduledDate) {
      errors?.push('กรุณากำหนดวันที่และเวลาสำหรับการโพสต์');
    }
    
    return errors;
  };

  const handlePublish = async () => {
    const errors = validateForm();
    
    if (errors?.length > 0) {
      alert(errors?.join('\n'));
      return;
    }

    setIsPublishing(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Clear form after successful publish
      setPostContent('');
      setUploadedMedia([]);
      setSelectedPlatforms([]);
      setSchedulingType('now');
      setScheduledDate('');
      localStorage.removeItem('postDraft');
      
      alert(schedulingType === 'now' ? 'โพสต์เผยแพร่สำเร็จ!' : 'กำหนดการโพสต์สำเร็จ!');
      
    } catch (error) {
      alert('เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง');
    } finally {
      setIsPublishing(false);
    }
  };

  const handleSaveDraft = () => {
    const draftData = {
      content: postContent,
      media: uploadedMedia,
      platforms: selectedPlatforms,
      schedulingType,
      scheduledDate,
      timestamp: new Date()?.toISOString()
    };
    
    localStorage.setItem('postDraft', JSON.stringify(draftData));
    setIsDraft(true);
    alert('บันทึกแบบร่างสำเร็จ!');
  };

  const handleClearAll = () => {
    if (confirm('คุณต้องการล้างข้อมูลทั้งหมดหรือไม่?')) {
      setPostContent('');
      setUploadedMedia([]);
      setSelectedPlatforms([]);
      setSchedulingType('now');
      setScheduledDate('');
      localStorage.removeItem('postDraft');
    }
  };

  const getActionButtonText = () => {
    if (schedulingType === 'now') return 'เผยแพร่ทันที';
    if (schedulingType === 'scheduled') return 'กำหนดการโพสต์';
    return 'บันทึกแบบร่าง';
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onSidebarToggle={handleSidebarToggle} isSidebarCollapsed={isSidebarCollapsed} />
      <Sidebar isCollapsed={isSidebarCollapsed} onToggle={setIsSidebarCollapsed} />
      <main className={`pt-16 transition-all duration-200 ${isSidebarCollapsed ? 'lg:ml-16' : 'lg:ml-80'}`}>
        <div className="p-6 max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold text-foreground">สร้างโพสต์ใหม่</h1>
                <p className="text-muted-foreground mt-2">
                  สร้างและเผยแพร่เนื้อหาไปยังแพลตฟอร์มโซเชียลมีเดียต่างๆ
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={handleClearAll}
                  iconName="Trash2"
                  iconPosition="left"
                >
                  ล้างทั้งหมด
                </Button>
                <Button
                  variant="secondary"
                  onClick={handleSaveDraft}
                  iconName="Save"
                  iconPosition="left"
                >
                  บันทึกแบบร่าง
                </Button>
              </div>
            </div>

            {/* Progress Indicator */}
            <div className="flex items-center space-x-4 text-sm">
              <div className={`flex items-center space-x-2 ${postContent || uploadedMedia?.length > 0 ? 'text-success' : 'text-muted-foreground'}`}>
                <Icon name={postContent || uploadedMedia?.length > 0 ? "CheckCircle" : "Circle"} size={16} />
                <span>เนื้อหา</span>
              </div>
              <div className={`flex items-center space-x-2 ${selectedPlatforms?.length > 0 ? 'text-success' : 'text-muted-foreground'}`}>
                <Icon name={selectedPlatforms?.length > 0 ? "CheckCircle" : "Circle"} size={16} />
                <span>แพลตฟอร์ม</span>
              </div>
              <div className={`flex items-center space-x-2 ${schedulingType !== 'now' || scheduledDate ? 'text-success' : 'text-muted-foreground'}`}>
                <Icon name={schedulingType !== 'now' || scheduledDate ? "CheckCircle" : "Circle"} size={16} />
                <span>กำหนดการ</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Content Creation */}
            <div className="lg:col-span-2 space-y-8">
              {/* Content Editor */}
              <div className="bg-card rounded-lg border border-border p-6">
                <ContentEditor
                  content={postContent}
                  onContentChange={handleContentChange}
                  selectedPlatforms={selectedPlatforms}
                  onHashtagSuggestion={handleHashtagSuggestion}
                  onAIGenerate={handleAIGenerate}
                />
              </div>

              {/* Media Upload */}
              <div className="bg-card rounded-lg border border-border p-6">
                <MediaUploadSection
                  uploadedMedia={uploadedMedia}
                  onMediaUpload={handleMediaUpload}
                  onMediaRemove={handleMediaRemove}
                  onMediaLibraryOpen={() => setIsMediaLibraryOpen(true)}
                />
              </div>

              {/* Platform Selection */}
              <div className="bg-card rounded-lg border border-border p-6">
                <PlatformSelector
                  selectedPlatforms={selectedPlatforms}
                  onPlatformToggle={handlePlatformToggle}
                  connectedAccounts={[]}
                />
              </div>

              {/* Scheduling Controls */}
              <div className="bg-card rounded-lg border border-border p-6">
                <SchedulingControls
                  schedulingType={schedulingType}
                  onSchedulingTypeChange={setSchedulingType}
                  scheduledDate={scheduledDate}
                  onScheduledDateChange={setScheduledDate}
                  timezone={timezone}
                  onTimezoneChange={setTimezone}
                />
              </div>
            </div>

            {/* Right Column - Preview and Actions */}
            <div className="space-y-6">
              {/* Post Preview */}
              <div className="bg-card rounded-lg border border-border p-6 sticky top-24">
                <PostPreview
                  content={postContent}
                  media={uploadedMedia}
                  selectedPlatforms={selectedPlatforms}
                  schedulingType={schedulingType}
                  scheduledDate={scheduledDate}
                />
              </div>

              {/* Action Buttons */}
              <div className="bg-card rounded-lg border border-border p-6">
                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground">การดำเนินการ</h3>
                  
                  <Button
                    onClick={handlePublish}
                    loading={isPublishing}
                    disabled={!postContent?.trim() && uploadedMedia?.length === 0}
                    className="w-full"
                    iconName={schedulingType === 'now' ? "Send" : schedulingType === 'scheduled' ? "Clock" : "Save"}
                    iconPosition="left"
                  >
                    {isPublishing ? 'กำลังดำเนินการ...' : getActionButtonText()}
                  </Button>

                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      variant="outline"
                      onClick={() => setIsAIGeneratorOpen(true)}
                      iconName="Sparkles"
                      iconPosition="left"
                      size="sm"
                    >
                      AI ช่วยเขียน
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setIsMediaLibraryOpen(true)}
                      iconName="FolderOpen"
                      iconPosition="left"
                      size="sm"
                    >
                      คลังสื่อ
                    </Button>
                  </div>

                  {/* Quick Stats */}
                  <div className="pt-4 border-t border-border">
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <p className="text-2xl font-bold text-primary">{uploadedMedia?.length}</p>
                        <p className="text-sm text-muted-foreground">สื่อ</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-primary">{selectedPlatforms?.length}</p>
                        <p className="text-sm text-muted-foreground">แพลตฟอร์ม</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* Modals */}
      <AIContentGenerator
        isOpen={isAIGeneratorOpen}
        onClose={() => setIsAIGeneratorOpen(false)}
        onContentGenerated={handleAIContentGenerated}
        selectedPlatforms={selectedPlatforms}
      />
      <MediaLibraryModal
        isOpen={isMediaLibraryOpen}
        onClose={() => setIsMediaLibraryOpen(false)}
        onMediaSelect={handleMediaLibrarySelect}
      />
      <QuickActionButton />
    </div>
  );
};

export default UploadPosts;