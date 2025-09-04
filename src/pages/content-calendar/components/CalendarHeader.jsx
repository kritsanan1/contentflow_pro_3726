import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const CalendarHeader = ({ 
  currentDate, 
  viewMode, 
  onViewModeChange, 
  onDateChange, 
  onTodayClick,
  selectedPlatforms,
  onPlatformFilter,
  postTypeFilter,
  onPostTypeFilter,
  statusFilter,
  onStatusFilter
}) => {
  const viewOptions = [
    { value: 'month', label: 'เดือน' },
    { value: 'week', label: 'สัปดาห์' },
    { value: 'day', label: 'วัน' }
  ];

  const platformOptions = [
    { value: 'all', label: 'ทุกแพลตฟอร์ม' },
    { value: 'facebook', label: 'Facebook' },
    { value: 'instagram', label: 'Instagram' },
    { value: 'twitter', label: 'Twitter' },
    { value: 'linkedin', label: 'LinkedIn' },
    { value: 'tiktok', label: 'TikTok' }
  ];

  const postTypeOptions = [
    { value: 'all', label: 'ทุกประเภท' },
    { value: 'image', label: 'รูปภาพ' },
    { value: 'video', label: 'วิดีโอ' },
    { value: 'text', label: 'ข้อความ' },
    { value: 'carousel', label: 'แกลเลอรี่' }
  ];

  const statusOptions = [
    { value: 'all', label: 'ทุกสถานะ' },
    { value: 'draft', label: 'แบบร่าง' },
    { value: 'scheduled', label: 'กำหนดเวลา' },
    { value: 'published', label: 'เผยแพร่แล้ว' },
    { value: 'pending', label: 'รออนุมัติ' }
  ];

  const formatDateThai = (date) => {
    const months = [
      'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
      'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
    ];
    return `${months?.[date?.getMonth()]} ${date?.getFullYear() + 543}`;
  };

  const goToPrevious = () => {
    const newDate = new Date(currentDate);
    if (viewMode === 'month') {
      newDate?.setMonth(newDate?.getMonth() - 1);
    } else if (viewMode === 'week') {
      newDate?.setDate(newDate?.getDate() - 7);
    } else {
      newDate?.setDate(newDate?.getDate() - 1);
    }
    onDateChange(newDate);
  };

  const goToNext = () => {
    const newDate = new Date(currentDate);
    if (viewMode === 'month') {
      newDate?.setMonth(newDate?.getMonth() + 1);
    } else if (viewMode === 'week') {
      newDate?.setDate(newDate?.getDate() + 7);
    } else {
      newDate?.setDate(newDate?.getDate() + 1);
    }
    onDateChange(newDate);
  };

  return (
    <div className="bg-card border-b border-border p-6">
      {/* Top Row - Navigation and View Controls */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="icon" onClick={goToPrevious}>
              <Icon name="ChevronLeft" size={20} />
            </Button>
            <h2 className="text-2xl font-semibold text-foreground min-w-[200px] text-center">
              {formatDateThai(currentDate)}
            </h2>
            <Button variant="outline" size="icon" onClick={goToNext}>
              <Icon name="ChevronRight" size={20} />
            </Button>
          </div>
          <Button variant="outline" onClick={onTodayClick}>
            วันนี้
          </Button>
        </div>

        <div className="flex items-center space-x-3">
          <Select
            options={viewOptions}
            value={viewMode}
            onChange={onViewModeChange}
            className="w-32"
          />
          <Button variant="default" iconName="Plus" iconPosition="left">
            สร้างโพสต์
          </Button>
        </div>
      </div>

      {/* Bottom Row - Filters */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Select
            options={platformOptions}
            value={selectedPlatforms}
            onChange={onPlatformFilter}
            className="w-40"
          />
          <Select
            options={postTypeOptions}
            value={postTypeFilter}
            onChange={onPostTypeFilter}
            className="w-36"
          />
          <Select
            options={statusOptions}
            value={statusFilter}
            onChange={onStatusFilter}
            className="w-36"
          />
        </div>

        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span>Facebook</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-pink-500 rounded-full"></div>
            <span>Instagram</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-sky-500 rounded-full"></div>
            <span>Twitter</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-blue-700 rounded-full"></div>
            <span>LinkedIn</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarHeader;