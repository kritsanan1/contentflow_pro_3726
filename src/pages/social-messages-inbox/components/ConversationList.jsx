import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import NotificationBadge from '../../../components/ui/NotificationBadge';
import StatusIndicator from '../../../components/ui/StatusIndicator';

const ConversationList = ({ 
  conversations, 
  selectedConversation, 
  onConversationSelect,
  onMarkAsRead,
  onAssignConversation 
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPlatform, setFilterPlatform] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const platformOptions = [
    { value: 'all', label: 'All Platforms' },
    { value: 'facebook', label: 'Facebook' },
    { value: 'instagram', label: 'Instagram' },
    { value: 'line', label: 'LINE' },
    { value: 'twitter', label: 'Twitter' },
    { value: 'tiktok', label: 'TikTok' }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'unread', label: 'Unread' },
    { value: 'read', label: 'Read' },
    { value: 'resolved', label: 'Resolved' },
    { value: 'assigned', label: 'Assigned' }
  ];

  const getPlatformIcon = (platform) => {
    const icons = {
      facebook: 'Facebook',
      instagram: 'Instagram',
      line: 'MessageCircle',
      twitter: 'Twitter',
      tiktok: 'Music'
    };
    return icons?.[platform] || 'MessageCircle';
  };

  const getPlatformColor = (platform) => {
    const colors = {
      facebook: 'text-blue-600',
      instagram: 'text-pink-600',
      line: 'text-green-600',
      twitter: 'text-sky-600',
      tiktok: 'text-purple-600'
    };
    return colors?.[platform] || 'text-muted-foreground';
  };

  const filteredConversations = conversations?.filter(conversation => {
    const matchesSearch = conversation?.customerName?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                         conversation?.lastMessage?.toLowerCase()?.includes(searchQuery?.toLowerCase());
    const matchesPlatform = filterPlatform === 'all' || conversation?.platform === filterPlatform;
    const matchesStatus = filterStatus === 'all' || conversation?.status === filterStatus;
    
    return matchesSearch && matchesPlatform && matchesStatus;
  });

  const formatTime = (timestamp) => {
    const now = new Date();
    const messageTime = new Date(timestamp);
    const diffInHours = (now - messageTime) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
      const diffInMinutes = Math.floor((now - messageTime) / (1000 * 60));
      return `${diffInMinutes}m ago`;
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`;
    } else {
      return messageTime?.toLocaleDateString('th-TH', {
        day: '2-digit',
        month: '2-digit',
        year: '2-digit'
      });
    }
  };

  return (
    <div className="h-full flex flex-col bg-card border-r border-border">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Messages</h2>
          <Button variant="ghost" size="icon">
            <Icon name="Settings" size={16} />
          </Button>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Icon 
            name="Search" 
            size={16} 
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" 
          />
          <Input
            type="search"
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e?.target?.value)}
            className="pl-10"
          />
        </div>

        {/* Filters */}
        <div className="grid grid-cols-2 gap-2">
          <Select
            options={platformOptions}
            value={filterPlatform}
            onChange={setFilterPlatform}
            placeholder="Platform"
          />
          <Select
            options={statusOptions}
            value={filterStatus}
            onChange={setFilterStatus}
            placeholder="Status"
          />
        </div>
      </div>
      {/* Conversation List */}
      <div className="flex-1 overflow-y-auto">
        {filteredConversations?.length === 0 ? (
          <div className="p-8 text-center">
            <Icon name="MessageCircle" size={48} className="mx-auto mb-4 text-muted-foreground opacity-50" />
            <p className="text-muted-foreground">No conversations found</p>
          </div>
        ) : (
          <div className="space-y-1 p-2">
            {filteredConversations?.map((conversation) => (
              <div
                key={conversation?.id}
                onClick={() => onConversationSelect(conversation)}
                className={`p-3 rounded-lg cursor-pointer transition-all duration-150 hover:bg-muted ${
                  selectedConversation?.id === conversation?.id 
                    ? 'bg-primary/10 border border-primary/20' :'hover:bg-muted'
                }`}
              >
                <div className="flex items-start space-x-3">
                  {/* Avatar */}
                  <div className="relative shrink-0">
                    <Image
                      src={conversation?.avatar}
                      alt={conversation?.customerName}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center ${getPlatformColor(conversation?.platform)}`}>
                      <Icon name={getPlatformIcon(conversation?.platform)} size={10} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-medium text-foreground truncate">
                        {conversation?.customerName}
                      </h3>
                      <div className="flex items-center space-x-2 shrink-0">
                        {conversation?.unreadCount > 0 && (
                          <NotificationBadge count={conversation?.unreadCount} size="sm" />
                        )}
                        <span className="text-xs text-muted-foreground">
                          {formatTime(conversation?.lastMessageTime)}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground truncate mb-2">
                      {conversation?.lastMessage}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <StatusIndicator 
                          status={conversation?.status === 'unread' ? 'error' : 
                                 conversation?.status === 'assigned' ? 'warning' : 'success'} 
                          size="sm"
                          label={conversation?.status}
                        />
                        <span className="text-xs text-muted-foreground capitalize">
                          {conversation?.status}
                        </span>
                      </div>

                      {conversation?.assignedTo && (
                        <div className="flex items-center space-x-1">
                          <Icon name="User" size={12} className="text-muted-foreground" />
                          <span className="text-xs text-muted-foreground">
                            {conversation?.assignedTo}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {/* Footer Stats */}
      <div className="p-4 border-t border-border bg-muted/30">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-lg font-semibold text-foreground">
              {conversations?.filter(c => c?.status === 'unread')?.length}
            </div>
            <div className="text-xs text-muted-foreground">Unread</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-foreground">
              {conversations?.filter(c => c?.status === 'assigned')?.length}
            </div>
            <div className="text-xs text-muted-foreground">Assigned</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-foreground">
              {conversations?.filter(c => c?.status === 'resolved')?.length}
            </div>
            <div className="text-xs text-muted-foreground">Resolved</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConversationList;