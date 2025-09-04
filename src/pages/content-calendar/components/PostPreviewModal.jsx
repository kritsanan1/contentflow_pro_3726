import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const PostPreviewModal = ({ 
  post, 
  isOpen, 
  onClose, 
  onEdit, 
  onPublish,
  className = ''
}) => {
  if (!isOpen || !post) return null;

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

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleString('th-TH', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Bangkok'
    });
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

  const renderPlatformPreview = (platform) => {
    const platformStyles = {
      facebook: 'border-blue-500 bg-blue-50',
      instagram: 'border-pink-500 bg-pink-50',
      twitter: 'border-sky-500 bg-sky-50',
      linkedin: 'border-blue-700 bg-blue-50',
      tiktok: 'border-black bg-gray-50'
    };

    return (
      <div key={platform} className={`border-2 rounded-lg p-4 ${platformStyles?.[platform] || 'border-gray-300 bg-gray-50'}`}>
        <div className="flex items-center space-x-2 mb-3">
          <div className={`w-6 h-6 rounded-full ${getPlatformColor(platform)} flex items-center justify-center`}>
            <Icon name={getPlatformIcon(platform)} size={14} className="text-white" />
          </div>
          <span className="font-medium capitalize">{platform}</span>
        </div>
        <div className="space-y-3">
          {post?.media && post?.media?.length > 0 && (
            <div className="grid grid-cols-2 gap-2">
              {post?.media?.slice(0, 4)?.map((media, index) => (
                <div key={index} className="relative">
                  <Image
                    src={media?.url}
                    alt={`Media ${index + 1}`}
                    className="w-full h-24 object-cover rounded"
                  />
                  {index === 3 && post?.media?.length > 4 && (
                    <div className="absolute inset-0 bg-black/70 rounded flex items-center justify-center text-white text-sm font-medium">
                      +{post?.media?.length - 4}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          <p className="text-sm leading-relaxed whitespace-pre-wrap">
            {post?.content}
          </p>

          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{formatDateTime(post?.scheduledTime)}</span>
            {post?.engagementPrediction && (
              <div className="flex items-center space-x-1">
                <Icon name="TrendingUp" size={12} />
                <span>คาดการณ์: {post?.engagementPrediction}%</span>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 z-1200" onClick={onClose} />
      {/* Modal */}
      <div className={`
        fixed inset-4 bg-card rounded-lg border border-border z-1300 
        flex flex-col max-w-4xl mx-auto overflow-hidden
        ${className}
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-4">
            <h2 className="text-xl font-semibold text-foreground">ตัวอย่างโพสต์</h2>
            <div className="flex items-center space-x-2">
              <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                post?.status === 'published' ? 'bg-success/10 text-success' :
                post?.status === 'scheduled' ? 'bg-primary/10 text-primary' :
                post?.status === 'draft' ? 'bg-muted text-muted-foreground' :
                'bg-warning/10 text-warning'
              }`}>
                {getStatusText(post?.status)}
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button variant="outline" onClick={onEdit}>
              <Icon name="Edit2" size={16} className="mr-2" />
              แก้ไข
            </Button>
            {post?.status !== 'published' && (
              <Button variant="default" onClick={onPublish}>
                <Icon name="Send" size={16} className="mr-2" />
                เผยแพร่ทันที
              </Button>
            )}
            <Button variant="ghost" size="icon" onClick={onClose}>
              <Icon name="X" size={20} />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="space-y-6">
            {/* Post Info */}
            <div className="bg-muted rounded-lg p-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">กำหนดเวลา:</span>
                  <span className="ml-2 font-medium">{formatDateTime(post?.scheduledTime)}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">ประเภท:</span>
                  <span className="ml-2 font-medium capitalize">{post?.postType}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">แพลตฟอร์ม:</span>
                  <span className="ml-2">{post?.platforms?.length} แพลตฟอร์ม</span>
                </div>
                {post?.engagementPrediction && (
                  <div>
                    <span className="text-muted-foreground">คาดการณ์การมีส่วนร่วม:</span>
                    <span className="ml-2 font-medium text-success">{post?.engagementPrediction}%</span>
                  </div>
                )}
              </div>
            </div>

            {/* Platform Previews */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">ตัวอย่างในแต่ละแพลตฟอร์ม</h3>
              <div className="grid gap-4">
                {post?.platforms?.map(platform => renderPlatformPreview(platform))}
              </div>
            </div>

            {/* Analytics Prediction */}
            {post?.engagementPrediction && (
              <div className="bg-accent/10 rounded-lg p-4">
                <h4 className="font-medium mb-3 flex items-center">
                  <Icon name="BarChart3" size={16} className="mr-2" />
                  การคาดการณ์ประสิทธิภาพ
                </h4>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{post?.engagementPrediction}%</div>
                    <div className="text-muted-foreground">การมีส่วนร่วม</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-success">{Math.floor(post?.engagementPrediction * 1.2)}%</div>
                    <div className="text-muted-foreground">การเข้าถึง</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-warning">{Math.floor(post?.engagementPrediction * 0.8)}%</div>
                    <div className="text-muted-foreground">การแชร์</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default PostPreviewModal;