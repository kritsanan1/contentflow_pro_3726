import React, { useState, useEffect } from 'react';
import CalendarHeader from './components/CalendarHeader';
import CalendarGrid from './components/CalendarGrid';
import QuickCreatePanel from './components/QuickCreatePanel';
import BulkActionsToolbar from './components/BulkActionsToolbar';
import PostPreviewModal from './components/PostPreviewModal';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import QuickActionButton from '../../components/ui/QuickActionButton';

const ContentCalendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState('month');
  const [selectedPlatforms, setSelectedPlatforms] = useState('all');
  const [postTypeFilter, setPostTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [posts, setPosts] = useState([]);
  const [selectedPosts, setSelectedPosts] = useState([]);
  const [isCreatePanelOpen, setIsCreatePanelOpen] = useState(false);
  const [selectedDateForCreate, setSelectedDateForCreate] = useState(null);
  const [previewPost, setPreviewPost] = useState(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Mock posts data
  useEffect(() => {
    const mockPosts = [
      {
        id: '1',
        content: `🚀 เปิดตัวแคมเปญการตลาดดิจิทัลใหม่!\n\nเราภูมิใจที่จะนำเสนอกลยุทธ์การตลาดออนไลน์ที่จะช่วยให้ธุรกิจของคุณเติบโตอย่างยั่งยืน\n\n✨ บริการของเรา:\n• Social Media Management\n• Content Creation\n• SEO Optimization\n• Paid Advertising\n\n#DigitalMarketing #Thailand #SocialMedia #ContentCreation #SEO`,
        platforms: ['facebook', 'instagram'],
        postType: 'image',
        scheduledTime: new Date(2025, 8, 5, 9, 0)?.toISOString(),
        status: 'scheduled',
        media: [
          { url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400', type: 'image' }
        ],
        engagementPrediction: 85,
        createdAt: new Date()?.toISOString()
      },
      {
        id: '2',
        content: `📊 สถิติการใช้โซเชียลมีเดียในไทย ปี 2025\n\nข้อมูลล่าสุดที่นักการตลาดต้องรู้:\n• Facebook: 52 ล้านผู้ใช้\n• Instagram: 28 ล้านผู้ใช้\n• TikTok: 35 ล้านผู้ใช้\n• Twitter: 12 ล้านผู้ใช้\n\nเวลาที่เหมาะสมในการโพสต์:\n🕘 Facebook: 9:00-11:00 น.\n🕘 Instagram: 11:00-13:00 น.\n🕘 TikTok: 18:00-21:00 น.\n\n#SocialMediaStats #Thailand #DigitalTrends`,
        platforms: ['facebook', 'twitter', 'linkedin'],
        postType: 'carousel',
        scheduledTime: new Date(2025, 8, 6, 10, 30)?.toISOString(),
        status: 'scheduled',
        media: [
          { url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400', type: 'image' },
          { url: 'https://images.unsplash.com/photo-1543286386-713bdd548da4?w=400', type: 'image' }
        ],
        engagementPrediction: 92,
        createdAt: new Date()?.toISOString()
      },
      {
        id: '3',
        content: `🎯 เคล็ดลับการสร้าง Content ที่ปัง!\n\n5 หลักการสำคัญ:\n1. รู้จักกลุ่มเป้าหมาย\n2. สร้างเนื้อหาที่มีคุณค่า\n3. ใช้ภาพและวิดีโอที่น่าสนใจ\n4. โต้ตอบกับผู้ติดตาม\n5. วิเคราะห์ผลลัพธ์และปรับปรุง\n\nอย่าลืม! เนื้อหาที่ดีคือกุญแจสำคัญของการตลาดออนไลน์ที่ประสบความสำเร็จ\n\n#ContentMarketing #SocialMediaTips #DigitalStrategy`,
        platforms: ['instagram', 'tiktok'],
        postType: 'video',
        scheduledTime: new Date(2025, 8, 7, 14, 0)?.toISOString(),
        status: 'draft',
        media: [
          { url: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400', type: 'video' }
        ],
        engagementPrediction: 78,
        createdAt: new Date()?.toISOString()
      },
      {
        id: '4',
        content: `🌟 ขอบคุณลูกค้าทุกท่านที่ไว้วางใจ!\n\nเดือนนี้เราได้ช่วยธุรกิจต่างๆ เพิ่มยอดขายผ่านโซเชียลมีเดียรวมกว่า 2.5 ล้านบาท\n\n📈 ผลลัพธ์ที่ได้:\n• เพิ่มผู้ติดตาม 150%\n• เพิ่ม Engagement Rate 200%\n• เพิ่มยอดขาย 180%\n\nพร้อมที่จะเติบโตไปด้วยกันไหม?\n\n#Success #ClientResults #DigitalMarketing #ThailandBusiness`,
        platforms: ['facebook', 'linkedin'],
        postType: 'image',
        scheduledTime: new Date(2025, 8, 8, 16, 30)?.toISOString(),
        status: 'pending',
        media: [
          { url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400', type: 'image' }
        ],
        engagementPrediction: 88,
        createdAt: new Date()?.toISOString()
      },
      {
        id: '5',
        content: `🎉 Workshop "Social Media Marketing 2025" \n\nเรียนรู้กลยุทธ์การตลาดโซเชียลมีเดียล่าสุด!\n\n📅 วันที่: 15 กันยายน 2025\n🕘 เวลา: 9:00-17:00 น.\n📍 สถานที่: โรงแรมเซ็นทารา แกรนด์ กรุงเทพฯ\n\nหัวข้อที่จะได้เรียนรู้:\n• AI in Social Media Marketing\n• Influencer Marketing Strategies\n• Video Content Creation\n• Analytics & ROI Measurement\n\nสมัครเลย! ที่นั่งจำกัด\n\n#Workshop #SocialMediaMarketing #Learning #Bangkok`,
        platforms: ['facebook', 'instagram', 'linkedin'],
        postType: 'text',
        scheduledTime: new Date(2025, 8, 10, 11, 0)?.toISOString(),
        status: 'scheduled',
        media: [],
        engagementPrediction: 75,
        createdAt: new Date()?.toISOString()
      }
    ];

    setPosts(mockPosts);
  }, []);

  const handleDateChange = (newDate) => {
    setCurrentDate(newDate);
  };

  const handleTodayClick = () => {
    setCurrentDate(new Date());
  };

  const handlePostEdit = (post) => {
    setPreviewPost(post);
  };

  const handlePostDelete = (post) => {
    setPosts(prev => prev?.filter(p => p?.id !== post?.id));
  };

  const handlePostDuplicate = (post) => {
    const duplicatedPost = {
      ...post,
      id: Date.now()?.toString(),
      content: `${post?.content}\n\n[สำเนา]`,
      status: 'draft',
      createdAt: new Date()?.toISOString()
    };
    setPosts(prev => [...prev, duplicatedPost]);
  };

  const handlePostMove = (post, newDate) => {
    const newScheduledTime = new Date(newDate);
    newScheduledTime?.setHours(new Date(post.scheduledTime)?.getHours());
    newScheduledTime?.setMinutes(new Date(post.scheduledTime)?.getMinutes());

    setPosts(prev => prev?.map(p => 
      p?.id === post?.id 
        ? { ...p, scheduledTime: newScheduledTime?.toISOString() }
        : p
    ));
  };

  const handleDateClick = (date) => {
    setSelectedDateForCreate(date);
    setIsCreatePanelOpen(true);
  };

  const handleCreatePost = (newPost) => {
    setPosts(prev => [...prev, newPost]);
  };

  const handleBulkEdit = (posts) => {
    console.log('Bulk edit:', posts);
  };

  const handleBulkDelete = (posts) => {
    const postIds = posts?.map(p => p?.id);
    setPosts(prev => prev?.filter(p => !postIds?.includes(p?.id)));
    setSelectedPosts([]);
  };

  const handleBulkSchedule = (posts) => {
    console.log('Bulk schedule:', posts);
  };

  const handleBulkStatusChange = (posts, newStatus) => {
    const postIds = posts?.map(p => p?.id);
    setPosts(prev => prev?.map(p => 
      postIds?.includes(p?.id) ? { ...p, status: newStatus } : p
    ));
    setSelectedPosts([]);
  };

  const handleSidebarToggle = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const filteredPosts = posts?.filter(post => {
    if (selectedPlatforms !== 'all' && !post?.platforms?.includes(selectedPlatforms)) {
      return false;
    }
    if (postTypeFilter !== 'all' && post?.postType !== postTypeFilter) {
      return false;
    }
    if (statusFilter !== 'all' && post?.status !== statusFilter) {
      return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-background">
      <Header onSidebarToggle={handleSidebarToggle} isSidebarCollapsed={isSidebarCollapsed} />
      <Sidebar isCollapsed={isSidebarCollapsed} onToggle={setIsSidebarCollapsed} />
      <main className={`transition-all duration-200 ${isSidebarCollapsed ? 'lg:ml-16' : 'lg:ml-80'} pt-16`}>
        <div className="flex flex-col h-[calc(100vh-4rem)]">
          <CalendarHeader
            currentDate={currentDate}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            onDateChange={handleDateChange}
            onTodayClick={handleTodayClick}
            selectedPlatforms={selectedPlatforms}
            onPlatformFilter={setSelectedPlatforms}
            postTypeFilter={postTypeFilter}
            onPostTypeFilter={setPostTypeFilter}
            statusFilter={statusFilter}
            onStatusFilter={setStatusFilter}
          />
          
          <CalendarGrid
            currentDate={currentDate}
            viewMode={viewMode}
            posts={filteredPosts}
            onPostEdit={handlePostEdit}
            onPostDelete={handlePostDelete}
            onPostDuplicate={handlePostDuplicate}
            onPostMove={handlePostMove}
            onDateClick={handleDateClick}
            onCreatePost={(date) => {
              setSelectedDateForCreate(date);
              setIsCreatePanelOpen(true);
            }}
          />
        </div>
      </main>
      <QuickCreatePanel
        isOpen={isCreatePanelOpen}
        onClose={() => setIsCreatePanelOpen(false)}
        onCreatePost={handleCreatePost}
        selectedDate={selectedDateForCreate}
      />
      <BulkActionsToolbar
        selectedPosts={selectedPosts}
        onBulkEdit={handleBulkEdit}
        onBulkDelete={handleBulkDelete}
        onBulkSchedule={handleBulkSchedule}
        onBulkStatusChange={handleBulkStatusChange}
        onClearSelection={() => setSelectedPosts([])}
      />
      <PostPreviewModal
        post={previewPost}
        isOpen={!!previewPost}
        onClose={() => setPreviewPost(null)}
        onEdit={(post) => {
          setPreviewPost(null);
          // Handle edit logic
        }}
        onPublish={(post) => {
          setPosts(prev => prev?.map(p => 
            p?.id === post?.id ? { ...p, status: 'published' } : p
          ));
          setPreviewPost(null);
        }}
      />
      <QuickActionButton />
    </div>
  );
};

export default ContentCalendar;