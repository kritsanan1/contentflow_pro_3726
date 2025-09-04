import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';

const CommentFilters = ({ 
  filters, 
  onFilterChange, 
  onClearFilters,
  commentCounts 
}) => {
  const platformOptions = [
    { value: 'all', label: 'ทุกแพลตฟอร์ม' },
    { value: 'facebook', label: 'Facebook' },
    { value: 'instagram', label: 'Instagram' },
    { value: 'twitter', label: 'Twitter' },
    { value: 'linkedin', label: 'LinkedIn' },
    { value: 'tiktok', label: 'TikTok' },
    { value: 'youtube', label: 'YouTube' }
  ];

  const statusOptions = [
    { value: 'all', label: 'ทุกสถานะ' },
    { value: 'pending', label: 'รอดำเนินการ' },
    { value: 'approved', label: 'อนุมัติแล้ว' },
    { value: 'hidden', label: 'ซ่อนแล้ว' },
    { value: 'flagged', label: 'ถูกแจ้ง' }
  ];

  const sentimentOptions = [
    { value: 'all', label: 'ทุกอารมณ์' },
    { value: 'positive', label: 'เชิงบวก' },
    { value: 'neutral', label: 'เป็นกลาง' },
    { value: 'negative', label: 'เชิงลบ' }
  ];

  const sortOptions = [
    { value: 'newest', label: 'ใหม่ที่สุด' },
    { value: 'oldest', label: 'เก่าที่สุด' },
    { value: 'most_likes', label: 'ถูกใจมากที่สุด' },
    { value: 'most_replies', label: 'ตอบกลับมากที่สุด' },
    { value: 'priority', label: 'ความสำคัญ' }
  ];

  const timeRangeOptions = [
    { value: 'today', label: 'วันนี้' },
    { value: 'yesterday', label: 'เมื่อวาน' },
    { value: 'week', label: '7 วันที่ผ่านมา' },
    { value: 'month', label: '30 วันที่ผ่านมา' },
    { value: 'custom', label: 'กำหนดเอง' }
  ];

  const hasActiveFilters = () => {
    return filters?.platform !== 'all' || 
           filters?.status !== 'all' || 
           filters?.sentiment !== 'all' || 
           filters?.timeRange !== 'today' || 
           filters?.keyword?.trim() !== '';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      {/* Filter Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="Filter" size={20} className="text-muted-foreground" />
          <h3 className="font-medium text-foreground">ตัวกรองความคิดเห็น</h3>
          {hasActiveFilters() && (
            <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
              กำลังกรอง
            </span>
          )}
        </div>
        
        {hasActiveFilters() && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            iconName="X"
            iconPosition="left"
            iconSize={14}
          >
            ล้างตัวกรอง
          </Button>
        )}
      </div>
      {/* Filter Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-4">
        {/* Platform Filter */}
        <Select
          label="แพลตฟอร์ม"
          options={platformOptions}
          value={filters?.platform}
          onChange={(value) => onFilterChange('platform', value)}
        />

        {/* Status Filter */}
        <Select
          label="สถานะ"
          options={statusOptions}
          value={filters?.status}
          onChange={(value) => onFilterChange('status', value)}
        />

        {/* Sentiment Filter */}
        <Select
          label="อารมณ์"
          options={sentimentOptions}
          value={filters?.sentiment}
          onChange={(value) => onFilterChange('sentiment', value)}
        />

        {/* Time Range Filter */}
        <Select
          label="ช่วงเวลา"
          options={timeRangeOptions}
          value={filters?.timeRange}
          onChange={(value) => onFilterChange('timeRange', value)}
        />

        {/* Sort Filter */}
        <Select
          label="เรียงตาม"
          options={sortOptions}
          value={filters?.sortBy}
          onChange={(value) => onFilterChange('sortBy', value)}
        />

        {/* Keyword Search */}
        <Input
          label="ค้นหาคำสำคัญ"
          type="search"
          placeholder="ค้นหาในความคิดเห็น..."
          value={filters?.keyword}
          onChange={(e) => onFilterChange('keyword', e?.target?.value)}
        />
      </div>
      {/* Comment Counts */}
      <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-border">
        <div className="flex items-center space-x-2">
          <Icon name="MessageSquare" size={16} className="text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            ทั้งหมด: <span className="font-medium text-foreground">{commentCounts?.total}</span>
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-warning rounded-full"></div>
          <span className="text-sm text-muted-foreground">
            รอดำเนินการ: <span className="font-medium text-warning">{commentCounts?.pending}</span>
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-success rounded-full"></div>
          <span className="text-sm text-muted-foreground">
            อนุมัติแล้ว: <span className="font-medium text-success">{commentCounts?.approved}</span>
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-error rounded-full"></div>
          <span className="text-sm text-muted-foreground">
            ซ่อนแล้ว: <span className="font-medium text-error">{commentCounts?.hidden}</span>
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-error rounded-full animate-pulse"></div>
          <span className="text-sm text-muted-foreground">
            ถูกแจ้ง: <span className="font-medium text-error">{commentCounts?.flagged}</span>
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <Icon name="TrendingUp" size={16} className="text-primary" />
          <span className="text-sm text-muted-foreground">
            เชิงบวก: <span className="font-medium text-success">{commentCounts?.positive}%</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default CommentFilters;