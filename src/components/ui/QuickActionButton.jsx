import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const QuickActionButton = ({ className = '' }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const location = useLocation();

  const quickActions = [
    {
      id: 'upload-post',
      label: 'Upload Post',
      icon: 'Plus',
      action: () => window.location.href = '/upload-posts',
      primary: true
    },
    {
      id: 'schedule-post',
      label: 'Schedule Post',
      icon: 'Calendar',
      action: () => window.location.href = '/content-calendar',
    },
    {
      id: 'check-messages',
      label: 'Check Messages',
      icon: 'MessageCircle',
      action: () => window.location.href = '/social-messages-inbox',
      badge: 3
    },
    {
      id: 'view-comments',
      label: 'View Comments',
      icon: 'MessageSquare',
      action: () => window.location.href = '/social-comments-management',
      badge: 7
    }
  ];

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
  };

  const handleActionClick = (action) => {
    action();
    setIsExpanded(false);
  };

  // Don't show on upload posts page
  if (location?.pathname === '/upload-posts') {
    return null;
  }

  return (
    <>
      {/* Backdrop */}
      {isExpanded && (
        <div 
          className="fixed inset-0 bg-black/20 z-1200"
          onClick={() => setIsExpanded(false)}
        />
      )}
      {/* Quick Actions Menu */}
      {isExpanded && (
        <div className="fixed bottom-20 right-6 z-1300 space-y-3">
          {quickActions?.slice()?.reverse()?.map((action, index) => (
            <div
              key={action?.id}
              className="flex items-center space-x-3 animate-in slide-in-from-bottom-2 duration-200"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <span className="bg-popover text-popover-foreground px-3 py-2 rounded-lg shadow-modal text-sm font-medium whitespace-nowrap">
                {action?.label}
              </span>
              <Button
                variant={action?.primary ? "default" : "secondary"}
                size="icon"
                onClick={() => handleActionClick(action?.action)}
                className="relative w-12 h-12 shadow-modal hover:scale-110 transition-transform duration-150"
              >
                <Icon name={action?.icon} size={20} />
                {action?.badge && (
                  <span className="absolute -top-1 -right-1 bg-error text-error-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {action?.badge}
                  </span>
                )}
              </Button>
            </div>
          ))}
        </div>
      )}
      {/* Main FAB */}
      <Button
        variant="default"
        size="icon"
        onClick={handleToggle}
        className={`
          fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-modal hover:shadow-elevation-3 z-1300
          transition-all duration-200 hover:scale-110
          ${isExpanded ? 'rotate-45' : 'rotate-0'}
          ${className}
        `}
      >
        <Icon name="Plus" size={24} />
      </Button>
    </>
  );
};

export default QuickActionButton;