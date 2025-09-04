import React from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';

const PlatformSelector = ({ 
  selectedPlatforms, 
  onPlatformToggle, 
  connectedAccounts 
}) => {
  const availablePlatforms = [
    {
      id: 'facebook',
      name: 'Facebook',
      icon: 'Facebook',
      color: '#1877F2',
      connected: true,
      accounts: ['My Business Page', 'Personal Profile']
    },
    {
      id: 'instagram',
      name: 'Instagram',
      icon: 'Instagram',
      color: '#E4405F',
      connected: true,
      accounts: ['@mybusiness_th']
    },
    {
      id: 'twitter',
      name: 'Twitter',
      icon: 'Twitter',
      color: '#1DA1F2',
      connected: true,
      accounts: ['@mybusiness']
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      icon: 'Linkedin',
      color: '#0A66C2',
      connected: false,
      accounts: []
    },
    {
      id: 'tiktok',
      name: 'TikTok',
      icon: 'Music',
      color: '#000000',
      connected: true,
      accounts: ['@mybusiness_tiktok']
    }
  ];

  const isPlatformSelected = (platformId) => {
    return selectedPlatforms?.some(p => p?.id === platformId);
  };

  const handlePlatformChange = (platform, checked) => {
    if (checked) {
      onPlatformToggle([...selectedPlatforms, platform]);
    } else {
      onPlatformToggle(selectedPlatforms?.filter(p => p?.id !== platform?.id));
    }
  };

  const getOptimalPostingTime = (platformId) => {
    const times = {
      facebook: '09:00 - 10:00',
      instagram: '11:00 - 13:00',
      twitter: '08:00 - 09:00',
      linkedin: '07:30 - 08:30',
      tiktok: '18:00 - 20:00'
    };
    return times?.[platformId] || '09:00 - 17:00';
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">เลือกแพลตฟอร์ม</h3>
        <span className="text-sm text-muted-foreground">
          {selectedPlatforms?.length} จาก {availablePlatforms?.filter(p => p?.connected)?.length} แพลตฟอร์ม
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {availablePlatforms?.map((platform) => (
          <div
            key={platform?.id}
            className={`p-4 border rounded-lg transition-all duration-200 ${
              platform?.connected
                ? isPlatformSelected(platform?.id)
                  ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50 hover:bg-muted/50' :'border-border bg-muted/30 opacity-60'
            }`}
          >
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 mt-1">
                <Checkbox
                  checked={isPlatformSelected(platform?.id)}
                  onChange={(e) => handlePlatformChange(platform, e?.target?.checked)}
                  disabled={!platform?.connected}
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-2">
                  <div 
                    className="w-6 h-6 rounded flex items-center justify-center"
                    style={{ backgroundColor: platform?.color }}
                  >
                    <Icon 
                      name={platform?.icon} 
                      size={14} 
                      className="text-white" 
                    />
                  </div>
                  <h4 className="font-medium text-foreground">{platform?.name}</h4>
                  {!platform?.connected && (
                    <span className="px-2 py-1 text-xs bg-warning text-warning-foreground rounded">
                      ไม่ได้เชื่อมต่อ
                    </span>
                  )}
                </div>

                {platform?.connected && (
                  <div className="space-y-2">
                    <div className="text-sm text-muted-foreground">
                      <p>บัญชี: {platform?.accounts?.join(', ')}</p>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Icon name="Clock" size={12} />
                        <span>เวลาที่เหมาะสม: {getOptimalPostingTime(platform?.id)}</span>
                      </div>
                    </div>

                    {isPlatformSelected(platform?.id) && (
                      <div className="mt-3 p-2 bg-background rounded border">
                        <p className="text-xs font-medium text-foreground mb-1">ตัวเลือกการโพสต์:</p>
                        <div className="space-y-1">
                          <label className="flex items-center space-x-2 text-xs">
                            <input type="checkbox" className="w-3 h-3" defaultChecked />
                            <span>โพสต์ทันที</span>
                          </label>
                          <label className="flex items-center space-x-2 text-xs">
                            <input type="checkbox" className="w-3 h-3" />
                            <span>เพิ่มลิงก์ในความคิดเห็น</span>
                          </label>
                          {platform?.id === 'instagram' && (
                            <label className="flex items-center space-x-2 text-xs">
                              <input type="checkbox" className="w-3 h-3" />
                              <span>โพสต์ใน Stories ด้วย</span>
                            </label>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {!platform?.connected && (
                  <button className="text-sm text-primary hover:text-primary/80 transition-colors">
                    เชื่อมต่อบัญชี →
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {selectedPlatforms?.length === 0 && (
        <div className="p-4 bg-warning/10 border border-warning/20 rounded-lg">
          <div className="flex items-center space-x-2">
            <Icon name="AlertTriangle" size={16} className="text-warning" />
            <p className="text-sm text-warning">
              กรุณาเลือกอย่างน้อย 1 แพลตฟอร์มเพื่อเผยแพร่โพสต์
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlatformSelector;