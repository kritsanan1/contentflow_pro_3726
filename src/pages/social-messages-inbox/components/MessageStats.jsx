import React from 'react';
import Icon from '../../../components/AppIcon';

const MessageStats = ({ conversations }) => {
  const stats = {
    total: conversations?.length,
    unread: conversations?.filter(c => c?.status === 'unread')?.length,
    assigned: conversations?.filter(c => c?.status === 'assigned')?.length,
    resolved: conversations?.filter(c => c?.status === 'resolved')?.length,
    responseTime: '2.5h', // Average response time
    satisfaction: '94%' // Customer satisfaction rate
  };

  const platformStats = conversations?.reduce((acc, conv) => {
    acc[conv.platform] = (acc?.[conv?.platform] || 0) + 1;
    return acc;
  }, {});

  const getPlatformIcon = (platform) => {
    const icons = {
      facebook: 'Facebook',
      instagram: 'Instagram',
      line: 'MessageCircle',
      twitter: 'Twitter',
      tiktok: 'Music'
    };
    return icons?.[platform] || 'MessageCircle';
  };

  const getPlatformColor = (platform) => {
    const colors = {
      facebook: 'text-blue-600',
      instagram: 'text-pink-600',
      line: 'text-green-600',
      twitter: 'text-sky-600',
      tiktok: 'text-purple-600'
    };
    return colors?.[platform] || 'text-muted-foreground';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {/* Total Messages */}
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Total Messages</p>
            <p className="text-2xl font-semibold text-foreground">{stats?.total}</p>
          </div>
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="MessageCircle" size={20} className="text-primary" />
          </div>
        </div>
      </div>
      {/* Unread Messages */}
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Unread</p>
            <p className="text-2xl font-semibold text-error">{stats?.unread}</p>
          </div>
          <div className="w-10 h-10 bg-error/10 rounded-lg flex items-center justify-center">
            <Icon name="AlertCircle" size={20} className="text-error" />
          </div>
        </div>
      </div>
      {/* Response Time */}
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Avg Response</p>
            <p className="text-2xl font-semibold text-warning">{stats?.responseTime}</p>
          </div>
          <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
            <Icon name="Clock" size={20} className="text-warning" />
          </div>
        </div>
      </div>
      {/* Satisfaction Rate */}
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Satisfaction</p>
            <p className="text-2xl font-semibold text-success">{stats?.satisfaction}</p>
          </div>
          <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
            <Icon name="Heart" size={20} className="text-success" />
          </div>
        </div>
      </div>
      {/* Platform Distribution */}
      <div className="bg-card border border-border rounded-lg p-4 md:col-span-2 lg:col-span-4">
        <h3 className="font-medium text-foreground mb-4">Messages by Platform</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {Object.entries(platformStats)?.map(([platform, count]) => (
            <div key={platform} className="text-center">
              <div className={`w-12 h-12 mx-auto mb-2 rounded-lg flex items-center justify-center bg-muted ${getPlatformColor(platform)}`}>
                <Icon name={getPlatformIcon(platform)} size={20} />
              </div>
              <p className="text-lg font-semibold text-foreground">{count}</p>
              <p className="text-xs text-muted-foreground capitalize">{platform}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MessageStats;