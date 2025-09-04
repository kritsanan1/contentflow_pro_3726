import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const SchedulingControls = ({ 
  schedulingType, 
  onSchedulingTypeChange,
  scheduledDate,
  onScheduledDateChange,
  timezone,
  onTimezoneChange
}) => {
  const [isRecurring, setIsRecurring] = useState(false);
  const [recurringOptions, setRecurringOptions] = useState({
    frequency: 'daily',
    interval: 1,
    endDate: ''
  });

  const schedulingTypes = [
    { value: 'now', label: 'โพสต์ทันที' },
    { value: 'scheduled', label: 'กำหนดเวลาโพสต์' },
    { value: 'draft', label: 'บันทึกเป็นแบบร่าง' }
  ];

  const timezoneOptions = [
    { value: 'Asia/Bangkok', label: 'เวลาไทย (ICT, UTC+7)' },
    { value: 'Asia/Singapore', label: 'สิงคโปร์ (SGT, UTC+8)' },
    { value: 'Asia/Tokyo', label: 'ญี่ปุ่น (JST, UTC+9)' },
    { value: 'UTC', label: 'UTC (GMT+0)' }
  ];

  const frequencyOptions = [
    { value: 'daily', label: 'ทุกวัน' },
    { value: 'weekly', label: 'ทุกสัปดาห์' },
    { value: 'monthly', label: 'ทุกเดือน' }
  ];

  const getCurrentDateTime = () => {
    const now = new Date();
    const year = now?.getFullYear();
    const month = String(now?.getMonth() + 1)?.padStart(2, '0');
    const day = String(now?.getDate())?.padStart(2, '0');
    const hours = String(now?.getHours())?.padStart(2, '0');
    const minutes = String(now?.getMinutes())?.padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  };

  const getOptimalTimes = () => {
    return [
      { time: '09:00', label: '09:00 - เช้า (การมีส่วนร่วมสูง)' },
      { time: '12:00', label: '12:00 - เที่ยง (พักกลางวัน)' },
      { time: '15:00', label: '15:00 - บ่าย (ช่วงทำงาน)' },
      { time: '18:00', label: '18:00 - เย็น (หลังเลิกงาน)' },
      { time: '20:00', label: '20:00 - ค่ำ (เวลาผ่อนคลาย)' }
    ];
  };

  const handleRecurringChange = (field, value) => {
    setRecurringOptions(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">กำหนดการเผยแพร่</h3>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Clock" size={16} />
          <span>เขตเวลา: {timezone}</span>
        </div>
      </div>
      {/* Scheduling Type Selection */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-foreground">ประเภทการเผยแพร่:</label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {schedulingTypes?.map((type) => (
            <button
              key={type?.value}
              onClick={() => onSchedulingTypeChange(type?.value)}
              className={`p-4 border rounded-lg text-left transition-all duration-200 ${
                schedulingType === type?.value
                  ? 'border-primary bg-primary/5 text-primary' :'border-border hover:border-primary/50 hover:bg-muted/50'
              }`}
            >
              <div className="flex items-center space-x-2">
                <div className={`w-4 h-4 rounded-full border-2 ${
                  schedulingType === type?.value
                    ? 'border-primary bg-primary' :'border-muted-foreground'
                }`}>
                  {schedulingType === type?.value && (
                    <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5" />
                  )}
                </div>
                <span className="font-medium">{type?.label}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
      {/* Scheduled Date/Time Controls */}
      {schedulingType === 'scheduled' && (
        <div className="space-y-4 p-4 bg-muted/30 rounded-lg border">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="วันที่และเวลา"
              type="datetime-local"
              value={scheduledDate}
              onChange={(e) => onScheduledDateChange(e?.target?.value)}
              min={getCurrentDateTime()}
              required
            />
            
            <Select
              label="เขตเวลา"
              options={timezoneOptions}
              value={timezone}
              onChange={onTimezoneChange}
            />
          </div>

          {/* Optimal Time Suggestions */}
          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">เวลาที่แนะนำ:</p>
            <div className="flex flex-wrap gap-2">
              {getOptimalTimes()?.map((timeOption) => (
                <button
                  key={timeOption?.time}
                  onClick={() => {
                    const currentDate = scheduledDate ? scheduledDate?.split('T')?.[0] : new Date()?.toISOString()?.split('T')?.[0];
                    onScheduledDateChange(`${currentDate}T${timeOption?.time}`);
                  }}
                  className="px-3 py-1 text-xs bg-background hover:bg-primary hover:text-primary-foreground rounded-full border transition-colors duration-150"
                >
                  {timeOption?.label}
                </button>
              ))}
            </div>
          </div>

          {/* Recurring Options */}
          <div className="space-y-3">
            <Checkbox
              label="ตั้งค่าการโพสต์ซ้ำ"
              checked={isRecurring}
              onChange={(e) => setIsRecurring(e?.target?.checked)}
            />

            {isRecurring && (
              <div className="ml-6 space-y-3 p-3 bg-background rounded border">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <Select
                    label="ความถี่"
                    options={frequencyOptions}
                    value={recurringOptions?.frequency}
                    onChange={(value) => handleRecurringChange('frequency', value)}
                  />
                  
                  <Input
                    label="ทุก (จำนวน)"
                    type="number"
                    min="1"
                    max="30"
                    value={recurringOptions?.interval}
                    onChange={(e) => handleRecurringChange('interval', parseInt(e?.target?.value))}
                  />
                  
                  <Input
                    label="สิ้นสุดวันที่"
                    type="date"
                    value={recurringOptions?.endDate}
                    onChange={(e) => handleRecurringChange('endDate', e?.target?.value)}
                    min={new Date()?.toISOString()?.split('T')?.[0]}
                  />
                </div>
                
                <p className="text-xs text-muted-foreground">
                  โพสต์จะถูกสร้างและเผยแพร่อัตโนมัติตามกำหนดการที่ตั้งไว้
                </p>
              </div>
            )}
          </div>
        </div>
      )}
      {/* Draft Options */}
      {schedulingType === 'draft' && (
        <div className="p-4 bg-muted/30 rounded-lg border">
          <div className="flex items-center space-x-2 mb-3">
            <Icon name="FileText" size={16} className="text-muted-foreground" />
            <p className="text-sm font-medium text-foreground">ตัวเลือกแบบร่าง</p>
          </div>
          
          <div className="space-y-2">
            <Checkbox
              label="ส่งให้ทีมตรวจสอบก่อนเผยแพร่"
              defaultChecked
            />
            <Checkbox
              label="แจ้งเตือนเมื่อถึงเวลาที่เหมาะสมในการโพสต์"
            />
            <Checkbox
              label="บันทึกเป็นเทมเพลตสำหรับใช้ในอนาคต"
            />
          </div>
        </div>
      )}
      {/* Publishing Preview */}
      {schedulingType !== 'draft' && (
        <div className="p-4 bg-success/10 border border-success/20 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="CheckCircle" size={16} className="text-success" />
            <p className="text-sm font-medium text-success">
              {schedulingType === 'now' ? 'พร้อมเผยแพร่ทันที' : 'กำหนดการเผยแพร่'}
            </p>
          </div>
          
          <p className="text-sm text-muted-foreground">
            {schedulingType === 'now' ?'โพสต์จะถูกเผยแพร่ไปยังแพลตฟอร์มที่เลือกทันทีหลังจากกดปุ่มเผยแพร่'
              : `โพสต์จะถูกเผยแพร่ในวันที่ ${scheduledDate ? new Date(scheduledDate)?.toLocaleDateString('th-TH') : 'ที่กำหนด'} เวลา ${scheduledDate ? new Date(scheduledDate)?.toLocaleTimeString('th-TH') : 'ที่กำหนด'}`
            }
          </p>
        </div>
      )}
    </div>
  );
};

export default SchedulingControls;