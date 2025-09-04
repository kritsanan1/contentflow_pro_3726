import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import QuickActionButton from '../../components/ui/QuickActionButton';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import CommentCard from './components/CommentCard';
import CommentFilters from './components/CommentFilters';
import BulkModerationPanel from './components/BulkModerationPanel';
import CommentAnalytics from './components/CommentAnalytics';
import QuickResponseTemplates from './components/QuickResponseTemplates';

const SocialCommentsManagement = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [selectedComments, setSelectedComments] = useState([]);
  const [showBulkSelect, setShowBulkSelect] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [filters, setFilters] = useState({
    platform: 'all',
    status: 'all',
    sentiment: 'all',
    timeRange: 'today',
    sortBy: 'newest',
    keyword: ''
  });

  // Mock comments data
  const mockComments = [
    {
      id: 1,
      commenter: {
        name: 'สมชาย ใจดี',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
      },
      content: 'สินค้าดีมากครับ ใช้แล้วประทับใจ จะแนะนำเพื่อนต่อแน่นอน ขอบคุณทีมงานที่ให้บริการดีมาก 👍',
      platform: 'facebook',
      timestamp: new Date(Date.now() - 300000),
      likes: 12,
      replies: 3,
      sentiment: 'positive',
      status: 'approved',
      priority: 'normal',
      keywords: ['สินค้าดี', 'ประทับใจ', 'แนะนำ'],
      originalPost: {
        content: 'เปิดตัวสินค้าใหม่ล่าสุด พร้อมโปรโมชั่นพิเศษ!',
        media: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300&h=200&fit=crop'
      }
    },
    {
      id: 2,
      commenter: {
        name: 'นางสาวมาลี สวยงาม',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
      },
      content: 'ราคาแพงไปหน่อยนะคะ แต่คุณภาพดี อยากให้มีโปรโมชั่นบ่อยๆ หน่อย',
      platform: 'instagram',
      timestamp: new Date(Date.now() - 600000),
      likes: 8,
      replies: 1,
      sentiment: 'neutral',
      status: 'pending',
      priority: 'normal',
      keywords: ['ราคาแพง', 'คุณภาพดี', 'โปรโมชั่น']
    },
    {
      id: 3,
      commenter: {
        name: 'วิชัย รักเรียน',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
      },
      content: 'สั่งมา 3 วันแล้วยังไม่ได้รับของ ติดต่อไลน์ก็ไม่ตอบ บริการแย่มาก!',
      platform: 'twitter',
      timestamp: new Date(Date.now() - 900000),
      likes: 2,
      replies: 0,
      sentiment: 'negative',
      status: 'flagged',
      priority: 'high',
      keywords: ['ไม่ได้รับของ', 'ไม่ตอบ', 'บริการแย่']
    },
    {
      id: 4,
      commenter: {
        name: 'ปิยะ ชอบช้อป',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
      },
      content: 'อยากทราบว่ามีสีอื่นไหมคะ และมีไซส์ XL ไหม ถ้ามีจะสั่งเลย',
      platform: 'facebook',
      timestamp: new Date(Date.now() - 1200000),
      likes: 5,
      replies: 2,
      sentiment: 'neutral',
      status: 'pending',
      priority: 'normal',
      keywords: ['สีอื่น', 'ไซส์', 'XL']
    },
    {
      id: 5,
      commenter: {
        name: 'ธนากร ลูกค้าเก่า',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face'
      },
      content: 'ซื้อมาหลายครั้งแล้ว คุณภาพคงที่ ส่งเร็ว บริการดี จะติดตามต่อไป ❤️',
      platform: 'instagram',
      timestamp: new Date(Date.now() - 1800000),
      likes: 15,
      replies: 4,
      sentiment: 'positive',
      status: 'approved',
      priority: 'normal',
      keywords: ['คุณภาพคงที่', 'ส่งเร็ว', 'บริการดี'],
      media: [
        { url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop' }
      ]
    },
    {
      id: 6,
      commenter: {
        name: 'สุดา ใจร้อน',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face'
      },
      content: 'ทำไมยังไม่มีการอัพเดทสถานะการจัดส่งอะคะ รอมา 5 วันแล้ว กังวลมาก',
      platform: 'linkedin',
      timestamp: new Date(Date.now() - 2400000),
      likes: 1,
      replies: 0,
      sentiment: 'negative',
      status: 'pending',
      priority: 'high',
      keywords: ['อัพเดทสถานะ', 'การจัดส่ง', 'กังวล']
    },
    {
      id: 7,
      commenter: {
        name: 'กิตติ นักรีวิว',
        avatar: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=150&h=150&fit=crop&crop=face'
      },
      content: 'รีวิวจริงๆ นะครับ สินค้าดีจริง คุ้มค่าเงิน แพคเกจสวย จะรีวิวในช่องยูทูบด้วย',
      platform: 'youtube',
      timestamp: new Date(Date.now() - 3600000),
      likes: 23,
      replies: 8,
      sentiment: 'positive',
      status: 'approved',
      priority: 'normal',
      keywords: ['รีวิวจริง', 'คุ้มค่า', 'แพคเกจสวย', 'ยูทูบ']
    }
  ];

  // Mock analytics data
  const mockAnalyticsData = {
    totalComments: 1247,
    pendingComments: 23,
    responseRate: 94,
    avgResponseTime: 15,
    sentimentBreakdown: {
      positive: 65,
      neutral: 25,
      negative: 10
    },
    platformBreakdown: {
      facebook: 450,
      instagram: 320,
      twitter: 180,
      linkedin: 120,
      tiktok: 97,
      youtube: 80
    },
    engagementTrend: [
      { date: '01/09', comments: 45, replies: 32, likes: 156 },
      { date: '02/09', comments: 52, replies: 38, likes: 189 },
      { date: '03/09', comments: 38, replies: 29, likes: 142 },
      { date: '04/09', comments: 61, replies: 45, likes: 203 }
    ],
    topKeywords: [
      { word: 'สินค้าดี', count: 89 },
      { word: 'บริการดี', count: 76 },
      { word: 'ส่งเร็ว', count: 65 },
      { word: 'คุณภาพ', count: 58 },
      { word: 'ราคา', count: 52 },
      { word: 'โปรโมชั่น', count: 41 },
      { word: 'แนะนำ', count: 38 },
      { word: 'ประทับใจ', count: 35 },
      { word: 'คุ้มค่า', count: 32 },
      { word: 'รีวิว', count: 29 }
    ]
  };

  const commentCounts = {
    total: mockComments?.length,
    pending: mockComments?.filter(c => c?.status === 'pending')?.length,
    approved: mockComments?.filter(c => c?.status === 'approved')?.length,
    hidden: mockComments?.filter(c => c?.status === 'hidden')?.length,
    flagged: mockComments?.filter(c => c?.status === 'flagged')?.length,
    positive: Math.round((mockComments?.filter(c => c?.sentiment === 'positive')?.length / mockComments?.length) * 100)
  };

  const handleSidebarToggle = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleClearFilters = () => {
    setFilters({
      platform: 'all',
      status: 'all',
      sentiment: 'all',
      timeRange: 'today',
      sortBy: 'newest',
      keyword: ''
    });
  };

  const handleCommentSelect = (commentId, isSelected) => {
    if (isSelected) {
      setSelectedComments(prev => [...prev, commentId]);
    } else {
      setSelectedComments(prev => prev?.filter(id => id !== commentId));
    }
  };

  const handleSelectAll = () => {
    if (selectedComments?.length === mockComments?.length) {
      setSelectedComments([]);
    } else {
      setSelectedComments(mockComments?.map(c => c?.id));
    }
  };

  const handleBulkAction = (action, commentIds) => {
    console.log(`Bulk action: ${action} on comments:`, commentIds);
    // Simulate API call
    setTimeout(() => {
      setSelectedComments([]);
      setShowBulkSelect(false);
    }, 1000);
  };

  const handleModerateComment = (commentId, action) => {
    console.log(`Moderate comment ${commentId} with action: ${action}`);
    // Simulate API call
  };

  const handleReplyToComment = (commentId, replyText) => {
    console.log(`Reply to comment ${commentId}:`, replyText);
    // Simulate API call
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    // Simulate API refresh
    setTimeout(() => {
      setRefreshing(false);
    }, 1500);
  };

  const handleSelectTemplate = (template) => {
    console.log('Selected template:', template);
    // This would typically populate a reply form
  };

  const handleCreateTemplate = (template) => {
    console.log('Created new template:', template);
    // This would typically save to backend
  };

  // Filter comments based on current filters
  const filteredComments = mockComments?.filter(comment => {
    if (filters?.platform !== 'all' && comment?.platform !== filters?.platform) return false;
    if (filters?.status !== 'all' && comment?.status !== filters?.status) return false;
    if (filters?.sentiment !== 'all' && comment?.sentiment !== filters?.sentiment) return false;
    if (filters?.keyword && !comment?.content?.toLowerCase()?.includes(filters?.keyword?.toLowerCase())) return false;
    return true;
  });

  // Sort comments
  const sortedComments = [...filteredComments]?.sort((a, b) => {
    switch (filters?.sortBy) {
      case 'oldest':
        return new Date(a.timestamp) - new Date(b.timestamp);
      case 'most_likes':
        return b?.likes - a?.likes;
      case 'most_replies':
        return b?.replies - a?.replies;
      case 'priority':
        const priorityOrder = { high: 3, normal: 2, low: 1 };
        return priorityOrder?.[b?.priority] - priorityOrder?.[a?.priority];
      default: // newest
        return new Date(b.timestamp) - new Date(a.timestamp);
    }
  });

  return (
    <>
      <Helmet>
        <title>การจัดการความคิดเห็น - Contentflow Pro</title>
        <meta name="description" content="จัดการและตอบกลับความคิดเห็นจากทุกแพลตฟอร์มโซเชียลมีเดียในที่เดียว" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header onSidebarToggle={handleSidebarToggle} isSidebarCollapsed={isSidebarCollapsed} />
        <Sidebar isCollapsed={isSidebarCollapsed} onToggle={setIsSidebarCollapsed} />
        
        <main className={`pt-16 transition-all duration-200 ${
          isSidebarCollapsed ? 'lg:ml-16' : 'lg:ml-80'
        } ${showAnalytics ? 'lg:mr-80' : ''}`}>
          <div className="p-6">
            {/* Page Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-semibold text-foreground mb-2">
                  การจัดการความคิดเห็น
                </h1>
                <p className="text-muted-foreground">
                  ตอบกลับและจัดการความคิดเห็นจากทุกแพลตฟอร์มโซเชียลมีเดีย
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={handleRefresh}
                  loading={refreshing}
                  iconName="RefreshCw"
                  iconPosition="left"
                  iconSize={16}
                >
                  รีเฟรช
                </Button>
                
                <Button
                  variant={showBulkSelect ? "default" : "outline"}
                  onClick={() => setShowBulkSelect(!showBulkSelect)}
                  iconName="CheckSquare"
                  iconPosition="left"
                  iconSize={16}
                >
                  เลือกหลายรายการ
                </Button>
                
                <Button
                  variant="outline"
                  onClick={() => setShowAnalytics(!showAnalytics)}
                  iconName="BarChart3"
                  iconPosition="left"
                  iconSize={16}
                >
                  การวิเคราะห์
                </Button>
              </div>
            </div>

            {/* Filters */}
            <CommentFilters
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearFilters={handleClearFilters}
              commentCounts={commentCounts}
            />

            {/* Bulk Selection Header */}
            {showBulkSelect && (
              <div className="bg-muted/50 border border-border rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleSelectAll}
                      iconName={selectedComments?.length === sortedComments?.length ? "CheckSquare" : "Square"}
                      iconPosition="left"
                      iconSize={16}
                    >
                      {selectedComments?.length === sortedComments?.length ? 'ยกเลิกเลือกทั้งหมด' : 'เลือกทั้งหมด'}
                    </Button>
                    
                    {selectedComments?.length > 0 && (
                      <span className="text-sm text-muted-foreground">
                        เลือกแล้ว {selectedComments?.length} รายการ
                      </span>
                    )}
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setShowBulkSelect(false);
                      setSelectedComments([]);
                    }}
                    iconName="X"
                    iconSize={16}
                  >
                    ปิด
                  </Button>
                </div>
              </div>
            )}

            {/* Quick Response Templates */}
            <div className="mb-6">
              <QuickResponseTemplates
                onSelectTemplate={handleSelectTemplate}
                onCreateTemplate={handleCreateTemplate}
              />
            </div>

            {/* Comments List */}
            <div className="space-y-4">
              {sortedComments?.length > 0 ? (
                sortedComments?.map((comment) => (
                  <CommentCard
                    key={comment?.id}
                    comment={comment}
                    onModerate={handleModerateComment}
                    onReply={handleReplyToComment}
                    onSelect={handleCommentSelect}
                    isSelected={selectedComments?.includes(comment?.id)}
                    showBulkSelect={showBulkSelect}
                  />
                ))
              ) : (
                <div className="text-center py-12">
                  <Icon name="MessageSquare" size={64} className="mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">
                    ไม่พบความคิดเห็น
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    ไม่มีความคิดเห็นที่ตรงกับตัวกรองที่เลือก
                  </p>
                  <Button
                    variant="outline"
                    onClick={handleClearFilters}
                    iconName="RotateCcw"
                    iconPosition="left"
                    iconSize={16}
                  >
                    ล้างตัวกรอง
                  </Button>
                </div>
              )}
            </div>

            {/* Load More Button */}
            {sortedComments?.length > 0 && (
              <div className="text-center mt-8">
                <Button
                  variant="outline"
                  iconName="ChevronDown"
                  iconPosition="left"
                  iconSize={16}
                >
                  โหลดความคิดเห็นเพิ่มเติม
                </Button>
              </div>
            )}
          </div>
        </main>

        {/* Bulk Moderation Panel */}
        <BulkModerationPanel
          selectedComments={selectedComments}
          onBulkAction={handleBulkAction}
          onClearSelection={() => setSelectedComments([])}
          totalComments={sortedComments?.length}
        />

        {/* Analytics Panel */}
        <CommentAnalytics
          analyticsData={mockAnalyticsData}
          isVisible={showAnalytics}
          onToggle={() => setShowAnalytics(!showAnalytics)}
        />

        <QuickActionButton />
      </div>
    </>
  );
};

export default SocialCommentsManagement;