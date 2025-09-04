import React from 'react';

const NotificationBadge = ({ 
  count = 0, 
  variant = 'default', 
  size = 'default',
  className = '',
  showZero = false,
  maxCount = 99
}) => {
  if (!showZero && count === 0) return null;

  const displayCount = count > maxCount ? `${maxCount}+` : count;

  const variants = {
    default: 'bg-error text-error-foreground',
    primary: 'bg-primary text-primary-foreground',
    success: 'bg-success text-success-foreground',
    warning: 'bg-warning text-warning-foreground',
    secondary: 'bg-secondary text-secondary-foreground',
  };

  const sizes = {
    sm: 'w-4 h-4 text-xs',
    default: 'w-5 h-5 text-xs',
    lg: 'w-6 h-6 text-sm',
  };

  return (
    <span 
      className={`
        inline-flex items-center justify-center rounded-full font-medium
        ${variants?.[variant]}
        ${sizes?.[size]}
        ${className}
      `}
    >
      {displayCount}
    </span>
  );
};

export default NotificationBadge;