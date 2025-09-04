import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import QuickActionButton from '../../components/ui/QuickActionButton';
import ConversationList from './components/ConversationList';
import MessageThread from './components/MessageThread';
import MessageStats from './components/MessageStats';

const SocialMessagesInbox = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [conversations, setConversations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [currentLanguage, setCurrentLanguage] = useState('th');

  // Mock conversations data
  const mockConversations = [
    {
      id: 1,
      customerName: "สมชาย ใจดี",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      platform: "facebook",
      lastMessage: "สวัสดีครับ อยากสอบถามเรื่องสินค้าหน่อยครับ",
      lastMessageTime: new Date(Date.now() - 300000), // 5 minutes ago
      status: "unread",
      unreadCount: 2,
      assignedTo: null
    },
    {
      id: 2,
      customerName: "ศิริพร ธนกิจ",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      platform: "instagram",
      lastMessage: "ขอบคุณมากค่ะ สินค้าดีมากเลย จะแนะนำเพื่อนต่อ",
      lastMessageTime: new Date(Date.now() - 1800000), // 30 minutes ago
      status: "read",
      unreadCount: 0,
      assignedTo: "siriporn"
    },
    {
      id: 3,
      customerName: "นิรันดร์ สุขสาร",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      platform: "line",
      lastMessage: "เมื่อไหร่จะมีสินค้าใหม่เข้ามาครับ",
      lastMessageTime: new Date(Date.now() - 3600000), // 1 hour ago
      status: "assigned",
      unreadCount: 1,
      assignedTo: "niran"
    },
    {
      id: 4,
      customerName: "พลอย วนิดา",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      platform: "twitter",
      lastMessage: "Love your products! When will you ship internationally?",
      lastMessageTime: new Date(Date.now() - 7200000), // 2 hours ago
      status: "resolved",
      unreadCount: 0,
      assignedTo: "ploy"
    },
    {
      id: 5,
      customerName: "อรุณ มาลัย",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
      platform: "tiktok",
      lastMessage: "สินค้าที่เห็นในคลิปยังมีไหมครับ",
      lastMessageTime: new Date(Date.now() - 10800000), // 3 hours ago
      status: "unread",
      unreadCount: 3,
      assignedTo: null
    },
    {
      id: 6,
      customerName: "มาลี สุวรรณ",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
      platform: "facebook",
      lastMessage: "ขอใบเสร็จด้วยค่ะ สำหรับการสั่งซื้อเมื่อวาน",
      lastMessageTime: new Date(Date.now() - 14400000), // 4 hours ago
      status: "assigned",
      unreadCount: 1,
      assignedTo: "somchai"
    }
  ];

  // Mock messages for selected conversation
  const mockMessages = {
    1: [
      {
        id: 1,
        sender: "customer",
        type: "text",
        content: "สวัสดีครับ อยากสอบถามเรื่องสินค้าหน่อยครับ",
        timestamp: new Date(Date.now() - 600000),
        status: "read"
      },
      {
        id: 2,
        sender: "user",
        type: "text",
        content: "สวัสดีครับ ยินดีให้คำปรึกษาครับ อยากทราบว่าสนใจสินค้าอะไรครับ",
        timestamp: new Date(Date.now() - 480000),
        status: "read"
      },
      {
        id: 3,
        sender: "customer",
        type: "text",
        content: "อยากสอบถามเรื่องราคาและการจัดส่งครับ\nสินค้าที่สนใจคือเสื้อยืดคอลเลคชั่นใหม่",
        timestamp: new Date(Date.now() - 300000),
        status: "delivered"
      }
    ],
    2: [
      {
        id: 1,
        sender: "customer",
        type: "text",
        content: "ได้รับสินค้าแล้วค่ะ",
        timestamp: new Date(Date.now() - 2400000),
        status: "read"
      },
      {
        id: 2,
        sender: "user",
        type: "text",
        content: "ขอบคุณที่แจ้งให้ทราบค่ะ หวังว่าจะชอบสินค้าของเรานะคะ",
        timestamp: new Date(Date.now() - 2100000),
        status: "read"
      },
      {
        id: 3,
        sender: "customer",
        type: "text",
        content: "ขอบคุณมากค่ะ สินค้าดีมากเลย จะแนะนำเพื่อนต่อ",
        timestamp: new Date(Date.now() - 1800000),
        status: "read"
      }
    ]
  };

  useEffect(() => {
    // Load language preference
    const savedLanguage = localStorage.getItem('language') || 'th';
    setCurrentLanguage(savedLanguage);
    
    // Initialize conversations
    setConversations(mockConversations);
  }, []);

  const handleConversationSelect = (conversation) => {
    setSelectedConversation(conversation);
    setMessages(mockMessages?.[conversation?.id] || []);
    
    // Mark as read if unread
    if (conversation?.status === 'unread') {
      handleMarkAsRead(conversation?.id);
    }
  };

  const handleSendMessage = (messageContent) => {
    const newMessage = {
      id: messages?.length + 1,
      sender: "user",
      type: "text",
      content: messageContent,
      timestamp: new Date(),
      status: "sent"
    };
    
    setMessages(prev => [...prev, newMessage]);
    
    // Update conversation last message
    setConversations(prev => prev?.map(conv => 
      conv?.id === selectedConversation?.id 
        ? { ...conv, lastMessage: messageContent, lastMessageTime: new Date() }
        : conv
    ));
  };

  const handleMarkAsRead = (conversationId) => {
    setConversations(prev => prev?.map(conv => 
      conv?.id === conversationId 
        ? { ...conv, status: 'read', unreadCount: 0 }
        : conv
    ));
    
    if (selectedConversation?.id === conversationId) {
      setSelectedConversation(prev => ({ ...prev, status: 'read', unreadCount: 0 }));
    }
  };

  const handleAssignConversation = (conversationId, assignee) => {
    setConversations(prev => prev?.map(conv => 
      conv?.id === conversationId 
        ? { ...conv, assignedTo: assignee, status: assignee ? 'assigned' : 'unread' }
        : conv
    ));
    
    if (selectedConversation?.id === conversationId) {
      setSelectedConversation(prev => ({ 
        ...prev, 
        assignedTo: assignee, 
        status: assignee ? 'assigned' : 'unread' 
      }));
    }
  };

  const handleResolveConversation = (conversationId) => {
    setConversations(prev => prev?.map(conv => 
      conv?.id === conversationId 
        ? { ...conv, status: 'resolved' }
        : conv
    ));
    
    if (selectedConversation?.id === conversationId) {
      setSelectedConversation(prev => ({ ...prev, status: 'resolved' }));
    }
  };

  const handleSidebarToggle = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  return (
    <>
      <Helmet>
        <title>Social Messages Inbox - Contentflow Pro</title>
        <meta name="description" content="Manage all your social media messages in one unified inbox with AI-powered responses and team collaboration." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header onSidebarToggle={handleSidebarToggle} isSidebarCollapsed={isSidebarCollapsed} />
        <Sidebar isCollapsed={isSidebarCollapsed} onToggle={setIsSidebarCollapsed} />
        
        <main className={`pt-16 transition-all duration-200 ${isSidebarCollapsed ? 'lg:ml-16' : 'lg:ml-80'}`}>
          <div className="p-6">
            {/* Page Header */}
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground mb-2">
                {currentLanguage === 'th' ? 'กล่องข้อความโซเชียล' : 'Social Messages Inbox'}
              </h1>
              <p className="text-muted-foreground">
                {currentLanguage === 'th' ?'จัดการข้อความจากทุกแพลตฟอร์มโซเชียลมีเดียในที่เดียว' :'Manage messages from all social media platforms in one place'
                }
              </p>
            </div>

            {/* Stats */}
            <MessageStats conversations={conversations} />

            {/* Main Content */}
            <div className="bg-card border border-border rounded-lg overflow-hidden" style={{ height: 'calc(100vh - 300px)' }}>
              <div className="flex h-full">
                {/* Conversation List */}
                <div className="w-full md:w-96 border-r border-border">
                  <ConversationList
                    conversations={conversations}
                    selectedConversation={selectedConversation}
                    onConversationSelect={handleConversationSelect}
                    onMarkAsRead={handleMarkAsRead}
                    onAssignConversation={handleAssignConversation}
                  />
                </div>

                {/* Message Thread */}
                <div className="flex-1 hidden md:block">
                  <MessageThread
                    conversation={selectedConversation}
                    messages={messages}
                    onSendMessage={handleSendMessage}
                    onMarkAsRead={handleMarkAsRead}
                    onAssignConversation={handleAssignConversation}
                    onResolveConversation={handleResolveConversation}
                  />
                </div>
              </div>
            </div>
          </div>
        </main>

        <QuickActionButton />
      </div>
    </>
  );
};

export default SocialMessagesInbox;