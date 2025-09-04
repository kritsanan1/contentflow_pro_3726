import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const BulkActionsToolbar = ({ 
  selectedPosts, 
  onBulkEdit, 
  onBulkDelete, 
  onBulkSchedule,
  onBulkStatusChange,
  onClearSelection,
  className = ''
}) => {
  const [bulkAction, setBulkAction] = useState('');

  const bulkActionOptions = [
    { value: '', label: 'เลือกการดำเนินการ' },
    { value: 'edit', label: 'แก้ไขทั้งหมด' },
    { value: 'schedule', label: 'กำหนดเวลาใหม่' },
    { value: 'publish', label: 'เผยแพร่ทันที' },
    { value: 'draft', label: 'เปลี่ยนเป็นแบบร่าง' },
    { value: 'duplicate', label: 'ทำสำเนา' },
    { value: 'delete', label: 'ลบทั้งหมด' }
  ];

  const handleBulkAction = () => {
    if (!bulkAction || selectedPosts?.length === 0) return;

    switch (bulkAction) {
      case 'edit':
        onBulkEdit(selectedPosts);
        break;
      case 'schedule':
        onBulkSchedule(selectedPosts);
        break;
      case 'publish': onBulkStatusChange(selectedPosts,'published');
        break;
      case 'draft': onBulkStatusChange(selectedPosts,'draft');
        break;
      case 'duplicate':
        // Handle duplicate
        break;
      case 'delete':
        onBulkDelete(selectedPosts);
        break;
      default:
        break;
    }

    setBulkAction('');
  };

  if (selectedPosts?.length === 0) return null;

  return (
    <div className={`
      fixed bottom-6 left-1/2 transform -translate-x-1/2 
      bg-card border border-border rounded-lg shadow-modal p-4 z-1100
      flex items-center space-x-4
      ${className}
    `}>
      <div className="flex items-center space-x-2">
        <Icon name="CheckSquare" size={20} className="text-primary" />
        <span className="text-sm font-medium">
          เลือกแล้ว {selectedPosts?.length} โพสต์
        </span>
      </div>
      <div className="h-6 w-px bg-border"></div>
      <div className="flex items-center space-x-2">
        <Select
          options={bulkActionOptions}
          value={bulkAction}
          onChange={setBulkAction}
          className="w-48"
        />
        
        <Button
          variant="default"
          size="sm"
          onClick={handleBulkAction}
          disabled={!bulkAction}
        >
          ดำเนินการ
        </Button>
      </div>
      <div className="h-6 w-px bg-border"></div>
      <Button
        variant="ghost"
        size="sm"
        onClick={onClearSelection}
      >
        ยกเลิกการเลือก
      </Button>
    </div>
  );
};

export default BulkActionsToolbar;