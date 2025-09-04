import React from 'react';
import Icon from '../../../components/AppIcon';
import StatusIndicator from '../../../components/ui/StatusIndicator';

const ConnectionStatus = ({ connectedPlatforms, totalPlatforms, overallHealth }) => {
  const connectionPercentage = Math.round((connectedPlatforms / totalPlatforms) * 100);
  
  const getHealthColor = (health) => {
    switch (health) {
      case 'excellent': return 'text-success';
      case 'good': return 'text-primary';
      case 'warning': return 'text-warning';
      case 'poor': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getHealthText = (health) => {
    switch (health) {
      case 'excellent': return 'ยอดเยี่ยม';
      case 'good': return 'ดี';
      case 'warning': return 'ต้องระวัง';
      case 'poor': return 'มีปัญหา';
      default: return 'ไม่ทราบ';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-foreground">สถานะการเชื่อมต่อ</h2>
        <div className="flex items-center space-x-2">
          <StatusIndicator
            status={overallHealth === 'excellent' || overallHealth === 'good' ? 'connected' : 'error'}
            animated={true}
            size="default"
            label={getHealthText(overallHealth)}
          />
          <span className={`text-sm font-medium ${getHealthColor(overallHealth)}`}>
            {getHealthText(overallHealth)}
          </span>
        </div>
      </div>

      {/* Connection Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-3 bg-primary/10 rounded-full flex items-center justify-center">
            <Icon name="Link" size={24} className="text-primary" />
          </div>
          <p className="text-2xl font-bold text-foreground">{connectedPlatforms}</p>
          <p className="text-sm text-muted-foreground">แพลตฟอร์มที่เชื่อมต่อ</p>
        </div>

        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-3 bg-accent/10 rounded-full flex items-center justify-center">
            <Icon name="Globe" size={24} className="text-accent" />
          </div>
          <p className="text-2xl font-bold text-foreground">{totalPlatforms}</p>
          <p className="text-sm text-muted-foreground">แพลตฟอร์มทั้งหมด</p>
        </div>

        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-3 bg-success/10 rounded-full flex items-center justify-center">
            <Icon name="TrendingUp" size={24} className="text-success" />
          </div>
          <p className="text-2xl font-bold text-foreground">{connectionPercentage}%</p>
          <p className="text-sm text-muted-foreground">อัตราการเชื่อมต่อ</p>
        </div>
      </div>

      {/* Connection Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-foreground">ความคืบหน้าการเชื่อมต่อ</span>
          <span className="text-sm text-muted-foreground">{connectedPlatforms}/{totalPlatforms}</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${connectionPercentage}%` }}
          />
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-background rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center">
              <Icon name="CheckCircle" size={16} className="text-success" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">การเชื่อมต่อที่ใช้งานได้</p>
              <p className="text-xs text-muted-foreground">ทุกแพลตฟอร์มทำงานปกติ</p>
            </div>
          </div>
        </div>

        <div className="bg-background rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="Zap" size={16} className="text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">ซิงค์อัตโนมัติ</p>
              <p className="text-xs text-muted-foreground">อัปเดตทุก 15 นาที</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConnectionStatus;