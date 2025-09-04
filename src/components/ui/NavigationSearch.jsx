import React, { useState, useRef, useEffect } from 'react';
import Icon from '../AppIcon';
import Input from './Input';

const NavigationSearch = ({ 
  placeholder = "Search...",
  onSearch,
  className = '',
  searchableItems = []
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredResults, setFilteredResults] = useState([]);
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  // Default searchable navigation items
  const defaultItems = [
    { id: 'dashboard', label: 'Dashboard', path: '/', icon: 'LayoutDashboard', category: 'Navigation' },
    { id: 'calendar', label: 'Content Calendar', path: '/content-calendar', icon: 'Calendar', category: 'Navigation' },
    { id: 'upload', label: 'Upload Posts', path: '/upload-posts', icon: 'Plus', category: 'Navigation' },
    { id: 'messages', label: 'Messages', path: '/social-messages-inbox', icon: 'MessageCircle', category: 'Navigation' },
    { id: 'comments', label: 'Comments', path: '/social-comments-management', icon: 'MessageSquare', category: 'Navigation' },
    { id: 'connect', label: 'Connected Accounts', path: '/connect-socials', icon: 'Link', category: 'Navigation' },
    { id: 'settings', label: 'Account Settings', path: '/account-settings', icon: 'Settings', category: 'Navigation' },
  ];

  const allItems = [...defaultItems, ...searchableItems];

  useEffect(() => {
    if (searchQuery?.trim()) {
      const filtered = allItems?.filter(item =>
        item?.label?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        (item?.description && item?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase())) ||
        (item?.category && item?.category?.toLowerCase()?.includes(searchQuery?.toLowerCase()))
      );
      setFilteredResults(filtered);
    } else {
      setFilteredResults([]);
    }
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef?.current && !containerRef?.current?.contains(event?.target)) {
        setIsExpanded(false);
        setSearchQuery('');
      }
    };

    if (isExpanded) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isExpanded]);

  const handleSearchClick = () => {
    setIsExpanded(true);
    setTimeout(() => inputRef?.current?.focus(), 100);
  };

  const handleInputChange = (e) => {
    const value = e?.target?.value;
    setSearchQuery(value);
    if (onSearch) {
      onSearch(value);
    }
  };

  const handleResultClick = (item) => {
    if (item?.path) {
      window.location.href = item?.path;
    } else if (item?.action) {
      item?.action();
    }
    setIsExpanded(false);
    setSearchQuery('');
  };

  const handleKeyDown = (e) => {
    if (e?.key === 'Escape') {
      setIsExpanded(false);
      setSearchQuery('');
    }
  };

  const groupedResults = filteredResults?.reduce((groups, item) => {
    const category = item?.category || 'Other';
    if (!groups?.[category]) {
      groups[category] = [];
    }
    groups?.[category]?.push(item);
    return groups;
  }, {});

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* Search Trigger */}
      {!isExpanded ? (
        <button
          onClick={handleSearchClick}
          className="flex items-center space-x-2 px-3 py-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors duration-150"
        >
          <Icon name="Search" size={16} />
          <span className="text-sm hidden sm:inline">Search...</span>
        </button>
      ) : (
        /* Expanded Search Input */
        (<div className="relative">
          <div className="relative">
            <Icon 
              name="Search" 
              size={16} 
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" 
            />
            <Input
              ref={inputRef}
              type="search"
              placeholder={placeholder}
              value={searchQuery}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              className="pl-10 pr-10 w-64 sm:w-80"
            />
            <button
              onClick={() => {
                setIsExpanded(false);
                setSearchQuery('');
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <Icon name="X" size={16} />
            </button>
          </div>
          {/* Search Results */}
          {searchQuery && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-popover border border-border rounded-lg shadow-modal max-h-96 overflow-y-auto z-1100">
              {Object.keys(groupedResults)?.length > 0 ? (
                <div className="py-2">
                  {Object.entries(groupedResults)?.map(([category, items]) => (
                    <div key={category}>
                      <div className="px-4 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        {category}
                      </div>
                      {items?.map((item) => (
                        <button
                          key={item?.id}
                          onClick={() => handleResultClick(item)}
                          className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-muted transition-colors duration-150 text-left"
                        >
                          {item?.icon && (
                            <Icon name={item?.icon} size={16} className="text-muted-foreground" />
                          )}
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-sm text-popover-foreground">
                              {item?.label}
                            </div>
                            {item?.description && (
                              <div className="text-xs text-muted-foreground truncate">
                                {item?.description}
                              </div>
                            )}
                          </div>
                          {item?.badge && (
                            <span className="bg-error text-error-foreground text-xs rounded-full px-2 py-1">
                              {item?.badge}
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="px-4 py-8 text-center text-muted-foreground">
                  <Icon name="Search" size={24} className="mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No results found for "{searchQuery}"</p>
                </div>
              )}
            </div>
          )}
        </div>)
      )}
    </div>
  );
};

export default NavigationSearch;