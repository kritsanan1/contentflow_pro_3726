import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Sidebar = ({ isCollapsed = false, onToggle }) => {
  const [isExpanded, setIsExpanded] = useState(!isCollapsed);
  const location = useLocation();

  const navigationItems = [
    { 
      path: '/', 
      label: 'Dashboard', 
      icon: 'LayoutDashboard',
      description: 'Overview and analytics'
    },
    { 
      path: '/content-calendar', 
      label: 'Content Calendar', 
      icon: 'Calendar',
      description: 'Schedule and manage posts'
    },
    { 
      path: '/upload-posts', 
      label: 'Upload Posts', 
      icon: 'Plus',
      description: 'Create new content'
    },
    { 
      path: '/social-messages-inbox', 
      label: 'Messages', 
      icon: 'MessageCircle',
      badge: 3,
      status: 'active',
      description: 'Customer communications'
    },
    { 
      path: '/social-comments-management', 
      label: 'Comments', 
      icon: 'MessageSquare',
      badge: 7,
      status: 'active',
      description: 'Manage user comments'
    },
    { 
      path: '/connect-socials', 
      label: 'Connected Accounts', 
      icon: 'Link',
      status: 'connected',
      description: 'Manage social platforms'
    },
    { 
      path: '/account-settings', 
      label: 'Account Settings', 
      icon: 'Settings',
      description: 'Profile and preferences'
    },
  ];

  const handleNavClick = (path) => {
    window.location.href = path;
  };

  const handleToggle = () => {
    const newState = !isExpanded;
    setIsExpanded(newState);
    if (onToggle) {
      onToggle(newState);
    }
  };

  const isActivePath = (path) => {
    if (path === '/') {
      return location?.pathname === '/';
    }
    return location?.pathname === path;
  };

  const getStatusIndicator = (status) => {
    switch (status) {
      case 'active':
        return <div className="w-2 h-2 bg-success rounded-full animate-pulse-subtle" />;
      case 'connected':
        return <div className="w-2 h-2 bg-primary rounded-full" />;
      default:
        return null;
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isExpanded && (
        <div 
          className="fixed inset-0 bg-black/50 z-1200 lg:hidden"
          onClick={() => setIsExpanded(false)}
        />
      )}
      {/* Sidebar */}
      <aside 
        className={`fixed left-0 top-0 h-full bg-card border-r border-border z-1300 lg:z-1000 transition-all duration-200 ${
          isExpanded ? 'w-80' : 'w-16'
        } ${isExpanded ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            {isExpanded && (
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 2L2 7L12 12L22 7L12 2Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-primary-foreground"
                    />
                    <path
                      d="M2 17L12 22L22 17"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-primary-foreground"
                    />
                    <path
                      d="M2 12L12 17L22 12"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-primary-foreground"
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-foreground">Contentflow Pro</h2>
                </div>
              </div>
            )}
            
            <Button
              variant="ghost"
              size="icon"
              onClick={handleToggle}
              className="shrink-0"
            >
              <Icon name={isExpanded ? "ChevronLeft" : "ChevronRight"} size={20} />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {navigationItems?.map((item) => (
              <div key={item?.path} className="relative group">
                <button
                  onClick={() => handleNavClick(item?.path)}
                  className={`w-full flex items-center space-x-3 p-3 rounded-lg text-left transition-all duration-200 hover:bg-muted hover:scale-102 ${
                    isActivePath(item?.path)
                      ? 'bg-primary text-primary-foreground shadow-card'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <div className="relative shrink-0">
                    <Icon name={item?.icon} size={20} />
                    {item?.status && (
                      <div className="absolute -top-1 -right-1">
                        {getStatusIndicator(item?.status)}
                      </div>
                    )}
                  </div>
                  
                  {isExpanded && (
                    <>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium truncate">{item?.label}</div>
                        <div className="text-xs opacity-70 truncate">{item?.description}</div>
                      </div>
                      
                      {item?.badge && (
                        <span className="bg-error text-error-foreground text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                          {item?.badge}
                        </span>
                      )}
                    </>
                  )}

                  {item?.badge && !isExpanded && (
                    <span className="absolute -top-1 -right-1 bg-error text-error-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {item?.badge}
                    </span>
                  )}
                </button>

                {/* Tooltip for collapsed state */}
                {!isExpanded && (
                  <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-3 py-2 bg-popover text-popover-foreground text-sm rounded-lg shadow-modal opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-1100">
                    <div className="font-medium">{item?.label}</div>
                    <div className="text-xs opacity-70">{item?.description}</div>
                    {item?.badge && (
                      <div className="text-xs text-error mt-1">{item?.badge} new</div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-border">
            {isExpanded ? (
              <div className="flex items-center space-x-3 p-3 rounded-lg bg-muted">
                <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                  <Icon name="User" size={16} className="text-secondary-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm truncate">John Doe</div>
                  <div className="text-xs text-muted-foreground truncate">john@example.com</div>
                </div>
                <Button variant="ghost" size="icon">
                  <Icon name="MoreVertical" size={16} />
                </Button>
              </div>
            ) : (
              <div className="flex justify-center">
                <Button variant="ghost" size="icon" className="relative group">
                  <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                    <Icon name="User" size={16} className="text-secondary-foreground" />
                  </div>
                  
                  {/* User tooltip */}
                  <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-3 py-2 bg-popover text-popover-foreground text-sm rounded-lg shadow-modal opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-1100">
                    <div className="font-medium">John Doe</div>
                    <div className="text-xs opacity-70">john@example.com</div>
                  </div>
                </Button>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;