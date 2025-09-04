import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const MediaUploadSection = ({ 
  uploadedMedia, 
  onMediaUpload, 
  onMediaRemove,
  onMediaLibraryOpen 
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e?.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e?.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e?.dataTransfer?.files);
    handleFileUpload(files);
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e?.target?.files);
    handleFileUpload(files);
  };

  const handleFileUpload = (files) => {
    files?.forEach(file => {
      if (file?.type?.startsWith('image/') || file?.type?.startsWith('video/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const mediaItem = {
            id: Date.now() + Math.random(),
            file,
            url: e?.target?.result,
            type: file?.type?.startsWith('image/') ? 'image' : 'video',
            name: file?.name,
            size: file?.size
          };
          onMediaUpload(mediaItem);
        };
        reader?.readAsDataURL(file);
      }
    });
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">สื่อ (Media)</h3>
        <Button
          variant="outline"
          size="sm"
          onClick={onMediaLibraryOpen}
          iconName="FolderOpen"
          iconPosition="left"
        >
          คลังสื่อ
        </Button>
      </div>
      {/* Upload Area */}
      <div
        className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors duration-200 ${
          isDragOver
            ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50 hover:bg-muted/50'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*,video/*"
          onChange={handleFileSelect}
          className="hidden"
        />
        
        <div className="space-y-4">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto">
            <Icon name="Upload" size={24} className="text-muted-foreground" />
          </div>
          
          <div>
            <p className="text-foreground font-medium mb-2">
              ลากและวางไฟล์ที่นี่ หรือ
            </p>
            <Button
              variant="outline"
              onClick={() => fileInputRef?.current?.click()}
              iconName="Plus"
              iconPosition="left"
            >
              เลือกไฟล์
            </Button>
          </div>
          
          <p className="text-sm text-muted-foreground">
            รองรับ: JPG, PNG, GIF, MP4, MOV (สูงสุด 50MB)
          </p>
        </div>
      </div>
      {/* Uploaded Media Preview */}
      {uploadedMedia?.length > 0 && (
        <div className="space-y-3">
          <h4 className="font-medium text-foreground">ไฟล์ที่อัปโหลด ({uploadedMedia?.length})</h4>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {uploadedMedia?.map((media) => (
              <div key={media?.id} className="relative group">
                <div className="aspect-square bg-muted rounded-lg overflow-hidden">
                  {media?.type === 'image' ? (
                    <Image
                      src={media?.url}
                      alt={media?.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-muted">
                      <Icon name="Play" size={32} className="text-muted-foreground" />
                    </div>
                  )}
                  
                  {/* Remove Button */}
                  <button
                    onClick={() => onMediaRemove(media?.id)}
                    className="absolute top-2 right-2 w-6 h-6 bg-error text-error-foreground rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  >
                    <Icon name="X" size={12} />
                  </button>
                  
                  {/* Media Type Badge */}
                  <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/70 text-white text-xs rounded">
                    {media?.type === 'image' ? 'รูปภาพ' : 'วิดีโอ'}
                  </div>
                </div>
                
                <div className="mt-2 space-y-1">
                  <p className="text-xs font-medium text-foreground truncate">
                    {media?.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {formatFileSize(media?.size)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MediaUploadSection;