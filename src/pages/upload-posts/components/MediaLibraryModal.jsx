import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const MediaLibraryModal = ({ 
  isOpen, 
  onClose, 
  onMediaSelect 
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedMedia, setSelectedMedia] = useState([]);

  const categories = [
    { id: 'all', label: 'ทั้งหมด', count: 156 },
    { id: 'images', label: 'รูปภาพ', count: 124 },
    { id: 'videos', label: 'วิดีโอ', count: 32 },
    { id: 'recent', label: 'ล่าสุด', count: 24 },
    { id: 'favorites', label: 'รายการโปรด', count: 18 }
  ];

  const mockMediaLibrary = [
    {
      id: 1,
      type: 'image',
      url: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop',
      name: 'product-showcase-1.jpg',
      size: '2.4 MB',
      uploadDate: '2024-01-15',
      tags: ['สินค้า', 'โชว์เคส']
    },
    {
      id: 2,
      type: 'image',
      url: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&h=300&fit=crop',
      name: 'team-meeting.jpg',
      size: '1.8 MB',
      uploadDate: '2024-01-14',
      tags: ['ทีม', 'ประชุม']
    },
    {
      id: 3,
      type: 'video',
      url: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=300&fit=crop',
      name: 'product-demo.mp4',
      size: '15.2 MB',
      uploadDate: '2024-01-13',
      tags: ['สาธิต', 'สินค้า']
    },
    {
      id: 4,
      type: 'image',
      url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
      name: 'analytics-chart.jpg',
      size: '1.2 MB',
      uploadDate: '2024-01-12',
      tags: ['กราฟ', 'วิเคราะห์']
    },
    {
      id: 5,
      type: 'image',
      url: 'https://images.unsplash.com/photo-1553484771-371a605b060b?w=400&h=300&fit=crop',
      name: 'office-workspace.jpg',
      size: '3.1 MB',
      uploadDate: '2024-01-11',
      tags: ['สำนักงาน', 'ทำงาน']
    },
    {
      id: 6,
      type: 'image',
      url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
      name: 'customer-service.jpg',
      size: '2.7 MB',
      uploadDate: '2024-01-10',
      tags: ['ลูกค้า', 'บริการ']
    },
    {
      id: 7,
      type: 'video',
      url: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop',
      name: 'behind-scenes.mp4',
      size: '22.8 MB',
      uploadDate: '2024-01-09',
      tags: ['เบื้องหลัง', 'ทีม']
    },
    {
      id: 8,
      type: 'image',
      url: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=300&fit=crop',
      name: 'product-flat-lay.jpg',
      size: '1.9 MB',
      uploadDate: '2024-01-08',
      tags: ['สินค้า', 'แฟลตเลย์']
    }
  ];

  const filteredMedia = mockMediaLibrary?.filter(item => {
    const matchesSearch = item?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                         item?.tags?.some(tag => tag?.includes(searchQuery));
    const matchesCategory = selectedCategory === 'all' || 
                           (selectedCategory === 'images' && item?.type === 'image') ||
                           (selectedCategory === 'videos' && item?.type === 'video') ||
                           (selectedCategory === 'recent' && new Date(item.uploadDate) > new Date('2024-01-12'));
    return matchesSearch && matchesCategory;
  });

  const handleMediaToggle = (media) => {
    setSelectedMedia(prev => {
      const isSelected = prev?.some(item => item?.id === media?.id);
      if (isSelected) {
        return prev?.filter(item => item?.id !== media?.id);
      } else {
        return [...prev, media];
      }
    });
  };

  const handleSelectMedia = () => {
    selectedMedia?.forEach(media => {
      const mediaItem = {
        id: media?.id,
        url: media?.url,
        type: media?.type,
        name: media?.name,
        size: media?.size
      };
      onMediaSelect(mediaItem);
    });
    setSelectedMedia([]);
    onClose();
  };

  const formatFileSize = (sizeStr) => {
    return sizeStr;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-1300 flex items-center justify-center p-4">
      <div className="bg-card rounded-lg shadow-modal w-full max-w-6xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="FolderOpen" size={20} className="text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">คลังสื่อ</h2>
              <p className="text-sm text-muted-foreground">เลือกสื่อจากคลังที่มีอยู่</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        <div className="flex flex-1 min-h-0">
          {/* Sidebar */}
          <div className="w-64 border-r border-border p-4 space-y-4">
            <Input
              placeholder="ค้นหาสื่อ..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e?.target?.value)}
              iconName="Search"
            />

            <div className="space-y-1">
              <p className="text-sm font-medium text-foreground mb-2">หมวดหมู่</p>
              {categories?.map((category) => (
                <button
                  key={category?.id}
                  onClick={() => setSelectedCategory(category?.id)}
                  className={`w-full flex items-center justify-between p-2 rounded-lg text-left transition-colors duration-150 ${
                    selectedCategory === category?.id
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-muted text-muted-foreground'
                  }`}
                >
                  <span className="text-sm">{category?.label}</span>
                  <span className="text-xs opacity-70">{category?.count}</span>
                </button>
              ))}
            </div>

            {selectedMedia?.length > 0 && (
              <div className="pt-4 border-t border-border">
                <p className="text-sm font-medium text-foreground mb-2">
                  เลือกแล้ว ({selectedMedia?.length})
                </p>
                <Button
                  onClick={handleSelectMedia}
                  size="sm"
                  className="w-full"
                  iconName="Check"
                  iconPosition="left"
                >
                  ใช้สื่อที่เลือก
                </Button>
              </div>
            )}
          </div>

          {/* Media Grid */}
          <div className="flex-1 p-6 overflow-y-auto">
            {filteredMedia?.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredMedia?.map((media) => {
                  const isSelected = selectedMedia?.some(item => item?.id === media?.id);
                  return (
                    <div
                      key={media?.id}
                      className={`relative group cursor-pointer rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                        isSelected
                          ? 'border-primary shadow-card'
                          : 'border-transparent hover:border-primary/50'
                      }`}
                      onClick={() => handleMediaToggle(media)}
                    >
                      <div className="aspect-square bg-muted relative">
                        <Image
                          src={media?.url}
                          alt={media?.name}
                          className="w-full h-full object-cover"
                        />
                        
                        {/* Media Type Badge */}
                        <div className="absolute top-2 left-2 px-2 py-1 bg-black/70 text-white text-xs rounded">
                          {media?.type === 'image' ? 'รูปภาพ' : 'วิดีโอ'}
                        </div>

                        {/* Selection Indicator */}
                        <div className={`absolute top-2 right-2 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                          isSelected
                            ? 'bg-primary border-primary' :'bg-white/80 border-white group-hover:bg-primary/20'
                        }`}>
                          {isSelected && (
                            <Icon name="Check" size={12} className="text-primary-foreground" />
                          )}
                        </div>

                        {/* Video Play Icon */}
                        {media?.type === 'video' && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-12 h-12 bg-black/50 rounded-full flex items-center justify-center">
                              <Icon name="Play" size={20} className="text-white ml-1" />
                            </div>
                          </div>
                        )}

                        {/* Hover Overlay */}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-200" />
                      </div>
                      <div className="p-3 bg-card">
                        <p className="text-sm font-medium text-foreground truncate mb-1">
                          {media?.name}
                        </p>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>{formatFileSize(media?.size)}</span>
                          <span>{new Date(media.uploadDate)?.toLocaleDateString('th-TH')}</span>
                        </div>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {media?.tags?.slice(0, 2)?.map((tag, index) => (
                            <span
                              key={index}
                              className="px-2 py-1 bg-muted text-xs rounded"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-center">
                <Icon name="Search" size={48} className="text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">ไม่พบสื่อ</h3>
                <p className="text-muted-foreground">
                  {searchQuery ? `ไม่พบสื่อที่ตรงกับ "${searchQuery}"` : 'ไม่มีสื่อในหมวดหมู่นี้'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MediaLibraryModal;