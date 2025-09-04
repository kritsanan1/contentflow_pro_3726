import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const PostCard = ({ 
  post, 
  onEdit, 
  onDelete, 
  onDuplicate, 
  onStatusChange,
  isDragging = false,
  className = ''
}) => {
  const [showActions, setShowActions] = useState(false);

  const getPlatformColor = (platform) => {
    const colors = {
      facebook: 'bg-blue-500',
      instagram: 'bg-pink-500',
      twitter: 'bg-sky-500',
      linkedin: 'bg-blue-700',
      tiktok: 'bg-black'
    };
    return colors?.[platform] || 'bg-gray-500';
  };

  const getPlatformIcon = (platform) => {
    const icons = {
      facebook: 'Facebook',
      instagram: 'Instagram',
      twitter: 'Twitter',
      linkedin: 'Linkedin',
      tiktok: 'Music'
    };
    return icons?.[platform] || 'Globe';
  };

  const getStatusColor = (status) => {
    const colors = {
      draft: 'text-muted-foreground bg-muted',
      scheduled: 'text-primary bg-primary/10',
      published: 'text-success bg-success/10',
      pending: 'text-warning bg-warning/10',
      failed: 'text-error bg-error/10'
    };
    return colors?.[status] || 'text-muted-foreground bg-muted';
  };

  const getStatusText = (status) => {
    const texts = {
      draft: 'แบบร่าง',
      scheduled: 'กำหนดเวลา',
      published: 'เผยแพร่แล้ว',
      pending: 'รออนุมัติ',
      failed: 'ล้มเหลว'
    };
    return texts?.[status] || status;
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleTimeString('th-TH', { 
      hour: '2-digit', 
      minute: '2-digit',
      timeZone: 'Asia/Bangkok'
    });
  };

  const truncateText = (text, maxLength = 100) => {
    if (text?.length <= maxLength) return text;
    return text?.substring(0, maxLength) + '...';
  };

  return (
    <div 
      className={`
        bg-card border border-border rounded-lg p-3 shadow-sm hover:shadow-md transition-all duration-200
        ${isDragging ? 'opacity-50 rotate-2 scale-105' : ''}
        ${className}
      `}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-2">
          {post?.platforms?.map((platform) => (
            <div
              key={platform}
              className={`w-4 h-4 rounded-full ${getPlatformColor(platform)} flex items-center justify-center`}
            >
              <Icon 
                name={getPlatformIcon(platform)} 
                size={10} 
                className="text-white" 
              />
            </div>
          ))}
        </div>
        <div className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(post?.status)}`}>
          {getStatusText(post?.status)}
        </div>
      </div>
      {/* Content */}
      <div className="mb-3">
        {post?.media && post?.media?.length > 0 && (
          <div className="mb-2 overflow-hidden rounded-md">
            <Image
              src={post?.media?.[0]?.url}
              alt="Post media"
              className="w-full h-20 object-cover"
            />
            {post?.media?.length > 1 && (
              <div className="absolute top-1 right-1 bg-black/70 text-white text-xs px-1 rounded">
                +{post?.media?.length - 1}
              </div>
            )}
          </div>
        )}
        
        <p className="text-sm text-foreground leading-relaxed">
          {truncateText(post?.content)}
        </p>
      </div>
      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
          <Icon name="Clock" size={12} />
          <span>{formatTime(post?.scheduledTime)}</span>
        </div>

        {post?.engagementPrediction && (
          <div className="flex items-center space-x-1 text-xs text-muted-foreground">
            <Icon name="TrendingUp" size={12} />
            <span>{post?.engagementPrediction}%</span>
          </div>
        )}
      </div>
      {/* Action Buttons */}
      {showActions && (
        <div className="absolute top-2 right-2 flex items-center space-x-1 bg-popover border border-border rounded-lg shadow-modal p-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onEdit(post)}
            className="w-6 h-6"
          >
            <Icon name="Edit2" size={12} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDuplicate(post)}
            className="w-6 h-6"
          >
            <Icon name="Copy" size={12} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(post)}
            className="w-6 h-6 text-error hover:text-error"
          >
            <Icon name="Trash2" size={12} />
          </Button>
        </div>
      )}
      {/* Drag Handle */}
      <div className="absolute top-1 left-1 opacity-0 group-hover:opacity-100 transition-opacity cursor-move">
        <Icon name="GripVertical" size={12} className="text-muted-foreground" />
      </div>
    </div>
  );
};

export default PostCard;