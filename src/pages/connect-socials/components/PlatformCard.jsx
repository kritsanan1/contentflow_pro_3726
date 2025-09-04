import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import StatusIndicator from '../../../components/ui/StatusIndicator';

const PlatformCard = ({ platform, onConnect, onDisconnect, onRefresh }) => {
  const [isConnecting, setIsConnecting] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleConnect = async () => {
    setIsConnecting(true);
    try {
      await onConnect(platform?.id);
    } finally {
      setIsConnecting(false);
    }
  };

  const handleDisconnect = async () => {
    await onDisconnect(platform?.id);
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await onRefresh(platform?.id);
    } finally {
      setIsRefreshing(false);
    }
  };

  const formatFollowerCount = (count) => {
    if (count >= 1000000) {
      return `${(count / 1000000)?.toFixed(1)}M`;
    } else if (count >= 1000) {
      return `${(count / 1000)?.toFixed(1)}K`;
    }
    return count?.toLocaleString() || '0';
  };

  const formatLastSync = (timestamp) => {
    if (!timestamp) return 'ไม่เคยซิงค์';
    const now = new Date();
    const syncTime = new Date(timestamp);
    const diffMinutes = Math.floor((now - syncTime) / (1000 * 60));
    
    if (diffMinutes < 1) return 'เมื่อสักครู่';
    if (diffMinutes < 60) return `${diffMinutes} นาทีที่แล้ว`;
    if (diffMinutes < 1440) return `${Math.floor(diffMinutes / 60)} ชั่วโมงที่แล้ว`;
    return `${Math.floor(diffMinutes / 1440)} วันที่แล้ว`;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-card transition-shadow duration-200">
      {/* Platform Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted flex items-center justify-center">
            <Image
              src={platform?.logo}
              alt={`${platform?.name} logo`}
              className="w-8 h-8 object-contain"
            />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">{platform?.name}</h3>
            <p className="text-sm text-muted-foreground">{platform?.description}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <StatusIndicator
            status={platform?.isConnected ? 'connected' : 'disconnected'}
            animated={platform?.isConnected}
            size="default"
            label={platform?.isConnected ? 'เชื่อมต่อแล้ว' : 'ยังไม่เชื่อมต่อ'}
          />
          <span className="text-sm font-medium text-muted-foreground">
            {platform?.isConnected ? 'เชื่อมต่อแล้ว' : 'ยังไม่เชื่อมต่อ'}
          </span>
        </div>
      </div>
      {/* Connected Account Info */}
      {platform?.isConnected && platform?.accountInfo && (
        <div className="bg-muted rounded-lg p-4 mb-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-background">
                <Image
                  src={platform?.accountInfo?.avatar}
                  alt={`${platform?.accountInfo?.username} avatar`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="font-medium text-foreground">{platform?.accountInfo?.displayName}</p>
                <p className="text-sm text-muted-foreground">@{platform?.accountInfo?.username}</p>
              </div>
            </div>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={handleRefresh}
              loading={isRefreshing}
              className="shrink-0"
            >
              <Icon name="RefreshCw" size={16} />
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">ผู้ติดตาม</p>
              <p className="font-semibold text-foreground">
                {formatFollowerCount(platform?.accountInfo?.followers)}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">กำลังติดตาม</p>
              <p className="font-semibold text-foreground">
                {formatFollowerCount(platform?.accountInfo?.following)}
              </p>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-border">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>ซิงค์ล่าสุด: {formatLastSync(platform?.lastSync)}</span>
              <div className="flex items-center space-x-1">
                <div className={`w-2 h-2 rounded-full ${
                  platform?.apiHealth === 'healthy' ? 'bg-success' : 
                  platform?.apiHealth === 'warning' ? 'bg-warning' : 'bg-error'
                }`} />
                <span>API {platform?.apiHealth === 'healthy' ? 'ปกติ' : 'มีปัญหา'}</span>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Rate Limits & Permissions */}
      {platform?.isConnected && (
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-background rounded-lg p-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-muted-foreground">API Limit</span>
              <span className="text-xs font-medium text-foreground">
                {platform?.rateLimit?.used || 0}/{platform?.rateLimit?.total || 100}
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-1.5">
              <div 
                className="bg-primary h-1.5 rounded-full transition-all duration-300"
                style={{ 
                  width: `${Math.min(((platform?.rateLimit?.used || 0) / (platform?.rateLimit?.total || 100)) * 100, 100)}%` 
                }}
              />
            </div>
          </div>

          <div className="bg-background rounded-lg p-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-muted-foreground">สิทธิ์</span>
              <Icon 
                name={platform?.permissions?.includes('write') ? 'CheckCircle' : 'AlertCircle'} 
                size={12} 
                className={platform?.permissions?.includes('write') ? 'text-success' : 'text-warning'}
              />
            </div>
            <p className="text-xs text-foreground">
              {platform?.permissions?.includes('write') ? 'อ่าน/เขียน' : 'อ่านอย่างเดียว'}
            </p>
          </div>
        </div>
      )}
      {/* Action Buttons */}
      <div className="flex items-center space-x-3">
        {!platform?.isConnected ? (
          <Button
            variant="default"
            onClick={handleConnect}
            loading={isConnecting}
            iconName="Link"
            iconPosition="left"
            fullWidth
          >
            เชื่อมต่อ {platform?.name}
          </Button>
        ) : (
          <>
            <Button
              variant="outline"
              onClick={handleDisconnect}
              iconName="Unlink"
              iconPosition="left"
              className="flex-1"
            >
              ยกเลิกการเชื่อมต่อ
            </Button>
            <Button
              variant="secondary"
              onClick={() => window.open(`/connect-socials/settings/${platform?.id}`, '_blank')}
              iconName="Settings"
              iconPosition="left"
              className="flex-1"
            >
              ตั้งค่า
            </Button>
          </>
        )}
      </div>
      {/* Platform-specific Features */}
      {platform?.isConnected && platform?.features && (
        <div className="mt-4 pt-4 border-t border-border">
          <p className="text-xs text-muted-foreground mb-2">ฟีเจอร์ที่รองรับ:</p>
          <div className="flex flex-wrap gap-2">
            {platform?.features?.map((feature) => (
              <span
                key={feature}
                className="inline-flex items-center px-2 py-1 rounded-md bg-accent/10 text-accent text-xs font-medium"
              >
                {feature}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PlatformCard;