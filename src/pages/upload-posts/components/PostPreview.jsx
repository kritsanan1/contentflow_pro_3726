import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const PostPreview = ({ 
  content, 
  media, 
  selectedPlatforms,
  schedulingType,
  scheduledDate 
}) => {
  const [activePreview, setActivePreview] = useState(selectedPlatforms?.[0]?.id || 'facebook');

  const mockUserData = {
    facebook: {
      name: 'My Business Thailand',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face',
      verified: true
    },
    instagram: {
      name: 'mybusiness_th',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face',
      verified: false
    },
    twitter: {
      name: 'My Business',
      username: '@mybusiness',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face',
      verified: true
    }
  };

  const formatContent = (text, platform) => {
    if (!text) return '';
    
    // Convert hashtags and mentions to styled elements
    return text?.split(/(\s+)/)?.map((word, index) => {
      if (word?.startsWith('#')) {
        return (
          <span key={index} className="text-primary font-medium">
            {word}
          </span>
        );
      } else if (word?.startsWith('@')) {
        return (
          <span key={index} className="text-primary font-medium">
            {word}
          </span>
        );
      }
      return word;
    });
  };

  const getPreviewTime = () => {
    if (schedulingType === 'now') {
      return 'ตอนนี้';
    } else if (schedulingType === 'scheduled' && scheduledDate) {
      const date = new Date(scheduledDate);
      return date?.toLocaleDateString('th-TH', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    }
    return 'แบบร่าง';
  };

  const FacebookPreview = () => (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="p-4 flex items-center space-x-3">
        <Image
          src={mockUserData?.facebook?.avatar}
          alt="Profile"
          className="w-10 h-10 rounded-full"
        />
        <div className="flex-1">
          <div className="flex items-center space-x-1">
            <h4 className="font-semibold text-gray-900">{mockUserData?.facebook?.name}</h4>
            {mockUserData?.facebook?.verified && (
              <Icon name="CheckCircle" size={16} className="text-blue-500" />
            )}
          </div>
          <p className="text-sm text-gray-500">{getPreviewTime()} · 🌍</p>
        </div>
        <Button variant="ghost" size="sm">
          <Icon name="MoreHorizontal" size={16} />
        </Button>
      </div>

      {/* Content */}
      {content && (
        <div className="px-4 pb-3">
          <p className="text-gray-900 whitespace-pre-wrap">
            {formatContent(content, 'facebook')}
          </p>
        </div>
      )}

      {/* Media */}
      {media?.length > 0 && (
        <div className="relative">
          {media?.length === 1 ? (
            <div className="aspect-video bg-gray-100">
              <Image
                src={media?.[0]?.url}
                alt="Post media"
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-1">
              {media?.slice(0, 4)?.map((item, index) => (
                <div key={index} className="aspect-square bg-gray-100 relative">
                  <Image
                    src={item?.url}
                    alt={`Media ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  {index === 3 && media?.length > 4 && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="text-white font-semibold">+{media?.length - 4}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="p-4 border-t border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-600">
              <Icon name="ThumbsUp" size={20} />
              <span className="text-sm">ถูกใจ</span>
            </button>
            <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-600">
              <Icon name="MessageCircle" size={20} />
              <span className="text-sm">แสดงความคิดเห็น</span>
            </button>
            <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-600">
              <Icon name="Share" size={20} />
              <span className="text-sm">แชร์</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const InstagramPreview = () => (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden max-w-sm mx-auto">
      {/* Header */}
      <div className="p-3 flex items-center space-x-3">
        <Image
          src={mockUserData?.instagram?.avatar}
          alt="Profile"
          className="w-8 h-8 rounded-full"
        />
        <div className="flex-1">
          <h4 className="font-semibold text-sm text-gray-900">{mockUserData?.instagram?.name}</h4>
          <p className="text-xs text-gray-500">{getPreviewTime()}</p>
        </div>
        <Button variant="ghost" size="sm">
          <Icon name="MoreHorizontal" size={16} />
        </Button>
      </div>

      {/* Media */}
      {media?.length > 0 && (
        <div className="aspect-square bg-gray-100">
          <Image
            src={media?.[0]?.url}
            alt="Post media"
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Actions */}
      <div className="p-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-4">
            <Icon name="Heart" size={24} className="text-gray-700" />
            <Icon name="MessageCircle" size={24} className="text-gray-700" />
            <Icon name="Send" size={24} className="text-gray-700" />
          </div>
          <Icon name="Bookmark" size={24} className="text-gray-700" />
        </div>

        {/* Content */}
        {content && (
          <div className="text-sm text-gray-900">
            <span className="font-semibold">{mockUserData?.instagram?.name}</span>{' '}
            <span className="whitespace-pre-wrap">{formatContent(content, 'instagram')}</span>
          </div>
        )}
      </div>
    </div>
  );

  const TwitterPreview = () => (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex space-x-3">
        <Image
          src={mockUserData?.twitter?.avatar}
          alt="Profile"
          className="w-12 h-12 rounded-full"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-1 mb-1">
            <h4 className="font-bold text-gray-900">{mockUserData?.twitter?.name}</h4>
            {mockUserData?.twitter?.verified && (
              <Icon name="CheckCircle" size={16} className="text-blue-500" />
            )}
            <span className="text-gray-500">{mockUserData?.twitter?.username}</span>
            <span className="text-gray-500">·</span>
            <span className="text-gray-500 text-sm">{getPreviewTime()}</span>
          </div>

          {content && (
            <p className="text-gray-900 mb-3 whitespace-pre-wrap">
              {formatContent(content, 'twitter')}
            </p>
          )}

          {media?.length > 0 && (
            <div className="mb-3 rounded-2xl overflow-hidden border border-gray-200">
              <Image
                src={media?.[0]?.url}
                alt="Post media"
                className="w-full aspect-video object-cover"
              />
            </div>
          )}

          <div className="flex items-center justify-between max-w-md">
            <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-500">
              <Icon name="MessageCircle" size={18} />
              <span className="text-sm">0</span>
            </button>
            <button className="flex items-center space-x-2 text-gray-500 hover:text-green-500">
              <Icon name="Repeat2" size={18} />
              <span className="text-sm">0</span>
            </button>
            <button className="flex items-center space-x-2 text-gray-500 hover:text-red-500">
              <Icon name="Heart" size={18} />
              <span className="text-sm">0</span>
            </button>
            <button className="text-gray-500 hover:text-blue-500">
              <Icon name="Share" size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPreview = () => {
    switch (activePreview) {
      case 'facebook':
        return <FacebookPreview />;
      case 'instagram':
        return <InstagramPreview />;
      case 'twitter':
        return <TwitterPreview />;
      default:
        return <FacebookPreview />;
    }
  };

  if (selectedPlatforms?.length === 0) {
    return (
      <div className="p-8 text-center bg-muted/30 rounded-lg border">
        <Icon name="Eye" size={48} className="mx-auto mb-4 text-muted-foreground" />
        <h3 className="text-lg font-semibold text-foreground mb-2">ตัวอย่างโพสต์</h3>
        <p className="text-muted-foreground">เลือกแพลตฟอร์มเพื่อดูตัวอย่างโพสต์</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">ตัวอย่างโพสต์</h3>
        {selectedPlatforms?.length > 1 && (
          <div className="flex items-center space-x-2">
            {selectedPlatforms?.map((platform) => (
              <button
                key={platform?.id}
                onClick={() => setActivePreview(platform?.id)}
                className={`px-3 py-1 text-sm rounded-full transition-colors duration-150 ${
                  activePreview === platform?.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-primary/10'
                }`}
              >
                {platform?.name}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="bg-gray-50 p-6 rounded-lg">
        {renderPreview()}
      </div>
      {(!content && media?.length === 0) && (
        <div className="p-4 bg-warning/10 border border-warning/20 rounded-lg">
          <div className="flex items-center space-x-2">
            <Icon name="AlertTriangle" size={16} className="text-warning" />
            <p className="text-sm text-warning">
              เพิ่มเนื้อหาหรือสื่อเพื่อดูตัวอย่างโพสต์
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default PostPreview;