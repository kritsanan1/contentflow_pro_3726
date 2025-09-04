import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const CommentCard = ({ 
  comment, 
  onModerate, 
  onReply, 
  onSelect, 
  isSelected = false,
  showBulkSelect = false 
}) => {
  const [isReplying, setIsReplying] = useState(false);
  const [replyText, setReplyText] = useState('');

  const getPlatformIcon = (platform) => {
    const icons = {
      facebook: 'Facebook',
      instagram: 'Instagram',
      twitter: 'Twitter',
      linkedin: 'Linkedin',
      tiktok: 'Music',
      youtube: 'Youtube'
    };
    return icons?.[platform] || 'MessageSquare';
  };

  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case 'positive': return 'text-success bg-success/10';
      case 'negative': return 'text-error bg-error/10';
      case 'neutral': return 'text-muted-foreground bg-muted';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getSentimentIcon = (sentiment) => {
    switch (sentiment) {
      case 'positive': return 'ThumbsUp';
      case 'negative': return 'ThumbsDown';
      case 'neutral': return 'Minus';
      default: return 'Minus';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'text-success bg-success/10';
      case 'pending': return 'text-warning bg-warning/10';
      case 'hidden': return 'text-error bg-error/10';
      case 'flagged': return 'text-error bg-error/20';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const handleReplySubmit = () => {
    if (replyText?.trim()) {
      onReply(comment?.id, replyText);
      setReplyText('');
      setIsReplying(false);
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const commentTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - commentTime) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'เมื่อสักครู่';
    if (diffInMinutes < 60) return `${diffInMinutes} นาทีที่แล้ว`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)} ชั่วโมงที่แล้ว`;
    return `${Math.floor(diffInMinutes / 1440)} วันที่แล้ว`;
  };

  return (
    <div className={`bg-card border border-border rounded-lg p-4 transition-all duration-200 hover:shadow-card ${
      isSelected ? 'ring-2 ring-primary' : ''
    } ${comment?.priority === 'high' ? 'border-l-4 border-l-error' : ''}`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start space-x-3 flex-1">
          {showBulkSelect && (
            <Checkbox
              checked={isSelected}
              onChange={(e) => onSelect(comment?.id, e?.target?.checked)}
              className="mt-1"
            />
          )}
          
          <Image
            src={comment?.commenter?.avatar}
            alt={comment?.commenter?.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-1">
              <h4 className="font-medium text-foreground truncate">
                {comment?.commenter?.name}
              </h4>
              <div className="flex items-center space-x-1">
                <Icon 
                  name={getPlatformIcon(comment?.platform)} 
                  size={14} 
                  className="text-muted-foreground" 
                />
                <span className="text-xs text-muted-foreground capitalize">
                  {comment?.platform}
                </span>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 text-xs text-muted-foreground">
              <span>{formatTimeAgo(comment?.timestamp)}</span>
              <span>•</span>
              <span>{comment?.likes} ถูกใจ</span>
              {comment?.replies > 0 && (
                <>
                  <span>•</span>
                  <span>{comment?.replies} ตอบกลับ</span>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* Sentiment Badge */}
          <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs ${getSentimentColor(comment?.sentiment)}`}>
            <Icon name={getSentimentIcon(comment?.sentiment)} size={12} />
            <span className="capitalize">{comment?.sentiment}</span>
          </div>

          {/* Status Badge */}
          <div className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(comment?.status)}`}>
            {comment?.status === 'approved' && 'อนุมัติแล้ว'}
            {comment?.status === 'pending' && 'รอดำเนินการ'}
            {comment?.status === 'hidden' && 'ซ่อนแล้ว'}
            {comment?.status === 'flagged' && 'ถูกแจ้ง'}
          </div>
        </div>
      </div>
      {/* Original Post Context */}
      {comment?.originalPost && (
        <div className="bg-muted/50 rounded-lg p-3 mb-3">
          <div className="flex items-start space-x-2">
            <Icon name="Quote" size={14} className="text-muted-foreground mt-1 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm text-muted-foreground line-clamp-2">
                {comment?.originalPost?.content}
              </p>
              {comment?.originalPost?.media && (
                <div className="mt-2">
                  <Image
                    src={comment?.originalPost?.media}
                    alt="Original post media"
                    className="w-16 h-16 rounded object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      {/* Comment Content */}
      <div className="mb-4">
        <p className="text-foreground leading-relaxed">
          {comment?.content}
        </p>
        
        {comment?.media && comment?.media?.length > 0 && (
          <div className="mt-3 flex space-x-2">
            {comment?.media?.map((media, index) => (
              <Image
                key={index}
                src={media?.url}
                alt={`Comment media ${index + 1}`}
                className="w-20 h-20 rounded object-cover"
              />
            ))}
          </div>
        )}

        {comment?.keywords && comment?.keywords?.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1">
            {comment?.keywords?.map((keyword, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full"
              >
                #{keyword}
              </span>
            ))}
          </div>
        )}
      </div>
      {/* Reply Section */}
      {isReplying && (
        <div className="mb-4 p-3 bg-muted/30 rounded-lg">
          <textarea
            value={replyText}
            onChange={(e) => setReplyText(e?.target?.value)}
            placeholder="พิมพ์การตอบกลับ..."
            className="w-full p-2 border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary"
            rows={3}
          />
          <div className="flex justify-end space-x-2 mt-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsReplying(false)}
            >
              ยกเลิก
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={handleReplySubmit}
              disabled={!replyText?.trim()}
            >
              ตอบกลับ
            </Button>
          </div>
        </div>
      )}
      {/* Action Buttons */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsReplying(!isReplying)}
            iconName="Reply"
            iconPosition="left"
            iconSize={14}
          >
            ตอบกลับ
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onModerate(comment?.id, 'like')}
            iconName="Heart"
            iconPosition="left"
            iconSize={14}
          >
            ถูกใจ
          </Button>
        </div>

        <div className="flex items-center space-x-1">
          {comment?.status === 'pending' && (
            <>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onModerate(comment?.id, 'approve')}
                iconName="Check"
                iconSize={14}
                className="text-success hover:bg-success/10"
              >
                อนุมัติ
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onModerate(comment?.id, 'hide')}
                iconName="EyeOff"
                iconSize={14}
                className="text-error hover:bg-error/10"
              >
                ซ่อน
              </Button>
            </>
          )}
          
          {comment?.status === 'approved' && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onModerate(comment?.id, 'hide')}
              iconName="EyeOff"
              iconSize={14}
              className="text-error hover:bg-error/10"
            >
              ซ่อน
            </Button>
          )}
          
          {comment?.status === 'hidden' && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onModerate(comment?.id, 'approve')}
              iconName="Eye"
              iconSize={14}
              className="text-success hover:bg-success/10"
            >
              แสดง
            </Button>
          )}

          <Button
            variant="ghost"
            size="sm"
            onClick={() => onModerate(comment?.id, 'flag')}
            iconName="Flag"
            iconSize={14}
            className="text-warning hover:bg-warning/10"
          >
            แจ้ง
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CommentCard;