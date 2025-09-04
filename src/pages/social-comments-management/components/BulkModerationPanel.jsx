import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const BulkModerationPanel = ({ 
  selectedComments, 
  onBulkAction, 
  onClearSelection,
  totalComments 
}) => {
  const [selectedAction, setSelectedAction] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);

  const bulkActionOptions = [
    { value: '', label: 'เลือกการดำเนินการ' },
    { value: 'approve', label: 'อนุมัติทั้งหมด' },
    { value: 'hide', label: 'ซ่อนทั้งหมด' },
    { value: 'flag', label: 'แจ้งทั้งหมด' },
    { value: 'delete', label: 'ลบทั้งหมด' },
    { value: 'assign', label: 'มอบหมายให้ทีม' },
    { value: 'export', label: 'ส่งออกข้อมูล' }
  ];

  const handleActionSubmit = () => {
    if (!selectedAction) return;
    
    if (['delete', 'hide']?.includes(selectedAction)) {
      setShowConfirmation(true);
    } else {
      executeBulkAction();
    }
  };

  const executeBulkAction = () => {
    onBulkAction(selectedAction, selectedComments);
    setSelectedAction('');
    setShowConfirmation(false);
  };

  const getActionDescription = () => {
    const count = selectedComments?.length;
    switch (selectedAction) {
      case 'approve':
        return `อนุมัติความคิดเห็น ${count} รายการ`;
      case 'hide':
        return `ซ่อนความคิดเห็น ${count} รายการ`;
      case 'flag':
        return `แจ้งความคิดเห็น ${count} รายการ`;
      case 'delete':
        return `ลบความคิดเห็น ${count} รายการ (ไม่สามารถกู้คืนได้)`;
      case 'assign':
        return `มอบหมายความคิดเห็น ${count} รายการให้ทีม`;
      case 'export':
        return `ส่งออกข้อมูลความคิดเห็น ${count} รายการ`;
      default:
        return '';
    }
  };

  if (selectedComments?.length === 0) return null;

  return (
    <>
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-card border border-border rounded-lg shadow-modal p-4 z-1200 min-w-96">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <Icon name="Check" size={16} className="text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-medium text-foreground">
                เลือกแล้ว {selectedComments?.length} รายการ
              </h3>
              <p className="text-sm text-muted-foreground">
                จากทั้งหมด {totalComments} ความคิดเห็น
              </p>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={onClearSelection}
          >
            <Icon name="X" size={16} />
          </Button>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex-1">
            <Select
              options={bulkActionOptions}
              value={selectedAction}
              onChange={setSelectedAction}
              placeholder="เลือกการดำเนินการ"
            />
          </div>
          
          <Button
            variant="default"
            onClick={handleActionSubmit}
            disabled={!selectedAction}
            iconName="Play"
            iconPosition="left"
            iconSize={14}
          >
            ดำเนินการ
          </Button>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center space-x-2 mt-3 pt-3 border-t border-border">
          <span className="text-sm text-muted-foreground">การดำเนินการด่วน:</span>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onBulkAction('approve', selectedComments)}
            iconName="Check"
            iconSize={14}
            className="text-success hover:bg-success/10"
          >
            อนุมัติ
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onBulkAction('hide', selectedComments)}
            iconName="EyeOff"
            iconSize={14}
            className="text-error hover:bg-error/10"
          >
            ซ่อน
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onBulkAction('flag', selectedComments)}
            iconName="Flag"
            iconSize={14}
            className="text-warning hover:bg-warning/10"
          >
            แจ้ง
          </Button>
        </div>
      </div>
      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-1300">
          <div className="bg-card border border-border rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-warning/10 rounded-full flex items-center justify-center">
                <Icon name="AlertTriangle" size={20} className="text-warning" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">ยืนยันการดำเนินการ</h3>
                <p className="text-sm text-muted-foreground">
                  การดำเนินการนี้ไม่สามารถยกเลิกได้
                </p>
              </div>
            </div>

            <div className="bg-muted/50 rounded-lg p-3 mb-4">
              <p className="text-sm text-foreground">
                {getActionDescription()}
              </p>
            </div>

            <div className="flex justify-end space-x-3">
              <Button
                variant="ghost"
                onClick={() => setShowConfirmation(false)}
              >
                ยกเลิก
              </Button>
              <Button
                variant="destructive"
                onClick={executeBulkAction}
              >
                ยืนยัน
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default BulkModerationPanel;