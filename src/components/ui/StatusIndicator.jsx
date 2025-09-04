import React from 'react';

const StatusIndicator = ({ 
  status = 'default', 
  size = 'default',
  animated = false,
  className = '',
  label,
  showLabel = false
}) => {
  const statusColors = {
    online: 'bg-success',
    offline: 'bg-muted-foreground',
    away: 'bg-warning',
    busy: 'bg-error',
    connected: 'bg-primary',
    disconnected: 'bg-muted-foreground',
    syncing: 'bg-accent',
    error: 'bg-error',
    default: 'bg-muted-foreground',
  };

  const sizes = {
    sm: 'w-2 h-2',
    default: 'w-3 h-3',
    lg: 'w-4 h-4',
  };

  const animationClass = animated ? 'animate-pulse-subtle' : '';

  if (showLabel && label) {
    return (
      <div className={`flex items-center space-x-2 ${className}`}>
        <div 
          className={`
            rounded-full
            ${statusColors?.[status]}
            ${sizes?.[size]}
            ${animationClass}
          `}
        />
        <span className="text-sm text-muted-foreground">{label}</span>
      </div>
    );
  }

  return (
    <div 
      className={`
        rounded-full
        ${statusColors?.[status]}
        ${sizes?.[size]}
        ${animationClass}
        ${className}
      `}
    />
  );
};

export default StatusIndicator;