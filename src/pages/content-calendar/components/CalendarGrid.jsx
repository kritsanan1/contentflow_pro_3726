import React, { useState, useRef } from 'react';
import PostCard from './PostCard';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CalendarGrid = ({ 
  currentDate, 
  viewMode, 
  posts, 
  onPostEdit, 
  onPostDelete, 
  onPostDuplicate,
  onPostMove,
  onDateClick,
  onCreatePost
}) => {
  const [draggedPost, setDraggedPost] = useState(null);
  const [dragOverDate, setDragOverDate] = useState(null);
  const dragCounter = useRef(0);

  const getDaysInMonth = (date) => {
    const year = date?.getFullYear();
    const month = date?.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay?.getDate();
    const startingDayOfWeek = firstDay?.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days?.push(null);
    }
    
    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days?.push(new Date(year, month, day));
    }
    
    return days;
  };

  const getWeekDays = (date) => {
    const startOfWeek = new Date(date);
    let day = startOfWeek?.getDay();
    const diff = startOfWeek?.getDate() - day;
    startOfWeek?.setDate(diff);

    const days = [];
    for (let i = 0; i < 7; i++) {
      let day = new Date(startOfWeek);
      day?.setDate(startOfWeek?.getDate() + i);
      days?.push(day);
    }
    return days;
  };

  const getPostsForDate = (date) => {
    if (!date) return [];
    const dateString = date?.toISOString()?.split('T')?.[0];
    return posts?.filter(post => {
      const postDate = new Date(post.scheduledTime)?.toISOString()?.split('T')?.[0];
      return postDate === dateString;
    });
  };

  const isToday = (date) => {
    if (!date) return false;
    const today = new Date();
    return date?.toDateString() === today?.toDateString();
  };

  const isCurrentMonth = (date) => {
    if (!date) return false;
    return date?.getMonth() === currentDate?.getMonth();
  };

  const handleDragStart = (e, post) => {
    setDraggedPost(post);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e?.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDragEnter = (e, date) => {
    e?.preventDefault();
    dragCounter.current++;
    setDragOverDate(date);
  };

  const handleDragLeave = (e) => {
    dragCounter.current--;
    if (dragCounter?.current === 0) {
      setDragOverDate(null);
    }
  };

  const handleDrop = (e, date) => {
    e?.preventDefault();
    dragCounter.current = 0;
    setDragOverDate(null);
    
    if (draggedPost && date) {
      onPostMove(draggedPost, date);
    }
    setDraggedPost(null);
  };

  const formatDateThai = (date) => {
    return date?.toLocaleDateString('th-TH', {
      day: 'numeric',
      timeZone: 'Asia/Bangkok'
    });
  };

  const weekDays = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];

  const renderMonthView = () => {
    const days = getDaysInMonth(currentDate);
    
    return (
      <div className="bg-card rounded-lg border border-border overflow-hidden">
        {/* Week day headers */}
        <div className="grid grid-cols-7 border-b border-border">
          {weekDays?.map((day) => (
            <div key={day} className="p-4 text-center font-medium text-muted-foreground bg-muted">
              {day}
            </div>
          ))}
        </div>
        {/* Calendar grid */}
        <div className="grid grid-cols-7">
          {days?.map((date, index) => {
            const dayPosts = getPostsForDate(date);
            const isDateToday = isToday(date);
            const isCurrentMonthDate = isCurrentMonth(date);
            const isDragOver = dragOverDate && date && dragOverDate?.toDateString() === date?.toDateString();

            return (
              <div
                key={index}
                className={`
                  min-h-[120px] border-r border-b border-border p-2 relative
                  ${!isCurrentMonthDate ? 'bg-muted/30 text-muted-foreground' : 'bg-background'}
                  ${isDateToday ? 'bg-primary/5 border-primary/20' : ''}
                  ${isDragOver ? 'bg-accent/20 border-accent' : ''}
                  ${date ? 'hover:bg-muted/50 cursor-pointer' : ''}
                `}
                onDragOver={handleDragOver}
                onDragEnter={(e) => handleDragEnter(e, date)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, date)}
                onClick={() => date && onDateClick(date)}
              >
                {date && (
                  <>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-sm font-medium ${isDateToday ? 'text-primary' : ''}`}>
                        {formatDateThai(date)}
                      </span>
                      {isDateToday && (
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                      )}
                    </div>

                    <div className="space-y-1">
                      {dayPosts?.slice(0, 2)?.map((post) => (
                        <div
                          key={post?.id}
                          draggable
                          onDragStart={(e) => handleDragStart(e, post)}
                          className="group cursor-move"
                        >
                          <PostCard
                            post={post}
                            onEdit={onPostEdit}
                            onDelete={onPostDelete}
                            onDuplicate={onPostDuplicate}
                            onStatusChange={() => {}} // Add missing required prop
                            isDragging={draggedPost?.id === post?.id}
                            className="text-xs"
                          />
                        </div>
                      ))}
                      
                      {dayPosts?.length > 2 && (
                        <div className="text-xs text-muted-foreground text-center py-1">
                          +{dayPosts?.length - 2} เพิ่มเติม
                        </div>
                      )}
                    </div>

                    {/* Quick add button */}
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => {
                        e?.stopPropagation();
                        onCreatePost(date);
                      }}
                      className="absolute bottom-1 right-1 w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Icon name="Plus" size={12} />
                    </Button>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderWeekView = () => {
    const days = getWeekDays(currentDate);
    
    return (
      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <div className="grid grid-cols-7 border-b border-border">
          {days?.map((date, index) => {
            const dayPosts = getPostsForDate(date);
            const isDateToday = isToday(date);
            const isDragOver = dragOverDate && dragOverDate?.toDateString() === date?.toDateString();

            return (
              <div key={index} className="border-r border-border last:border-r-0">
                <div className={`p-4 text-center border-b border-border ${isDateToday ? 'bg-primary/5' : 'bg-muted'}`}>
                  <div className="text-sm text-muted-foreground">{weekDays?.[index]}</div>
                  <div className={`text-lg font-semibold ${isDateToday ? 'text-primary' : ''}`}>
                    {formatDateThai(date)}
                  </div>
                </div>
                <div
                  className={`
                    min-h-[400px] p-2 space-y-2
                    ${isDragOver ? 'bg-accent/20' : ''}
                  `}
                  onDragOver={handleDragOver}
                  onDragEnter={(e) => handleDragEnter(e, date)}
                  onDragLeave={handleDragLeave}
                  onDrop={(e) => handleDrop(e, date)}
                >
                  {dayPosts?.map((post) => (
                    <div
                      key={post?.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, post)}
                      className="cursor-move"
                    >
                      <PostCard
                        post={post}
                        onEdit={onPostEdit}
                        onDelete={onPostDelete}
                        onDuplicate={onPostDuplicate}
                        onStatusChange={() => {}} // Add missing required prop
                        isDragging={draggedPost?.id === post?.id}
                      />
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderDayView = () => {
    const dayPosts = getPostsForDate(currentDate);
    const hours = Array.from({ length: 24 }, (_, i) => i);

    return (
      <div className="bg-card rounded-lg border border-border overflow-hidden">
        <div className="p-4 border-b border-border bg-muted">
          <h3 className="text-lg font-semibold">
            {currentDate?.toLocaleDateString('th-TH', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              timeZone: 'Asia/Bangkok'
            })}
          </h3>
        </div>
        <div className="max-h-[600px] overflow-y-auto">
          {hours?.map((hour) => {
            const hourPosts = dayPosts?.filter(post => {
              const postHour = new Date(post.scheduledTime)?.getHours();
              return postHour === hour;
            });

            return (
              <div key={hour} className="flex border-b border-border">
                <div className="w-16 p-4 text-sm text-muted-foreground bg-muted border-r border-border">
                  {hour?.toString()?.padStart(2, '0')}:00
                </div>
                <div className="flex-1 p-2 min-h-[60px]">
                  <div className="space-y-2">
                    {hourPosts?.map((post) => (
                      <PostCard
                        key={post?.id}
                        post={post}
                        onEdit={onPostEdit}
                        onDelete={onPostDelete}
                        onDuplicate={onPostDuplicate}
                        onStatusChange={() => {}} // Add missing required prop
                      />
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="flex-1 p-6">
      {viewMode === 'month' && renderMonthView()}
      {viewMode === 'week' && renderWeekView()}
      {viewMode === 'day' && renderDayView()}
    </div>
  );
};

export default CalendarGrid;