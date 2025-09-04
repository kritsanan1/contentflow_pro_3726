import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import StatusIndicator from '../../../components/ui/StatusIndicator';

const MessageThread = ({ 
  conversation, 
  messages, 
  onSendMessage, 
  onMarkAsRead,
  onAssignConversation,
  onResolveConversation 
}) => {
  const [newMessage, setNewMessage] = useState('');
  const [showTemplates, setShowTemplates] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  const quickTemplates = [
    { id: 1, text: "สวัสดีครับ/ค่ะ ขอบคุณที่ติดต่อเรา", translation: "Hello, thank you for contacting us" },
    { id: 2, text: "เราจะตรวจสอบและติดตามให้ครับ/ค่ะ", translation: "We will check and follow up for you" },
    { id: 3, text: "ขออภัยในความไม่สะดวก เราจะแก้ไขให้เร็วที่สุด", translation: "Sorry for the inconvenience, we will fix it as soon as possible" },
    { id: 4, text: "ขอบคุณสำหรับข้อเสนอแนะครับ/ค่ะ", translation: "Thank you for your feedback" },
    { id: 5, text: "หากมีคำถามเพิ่มเติม สามารถติดต่อเราได้ตลอดเวลา", translation: "If you have any additional questions, you can contact us anytime" }
  ];

  const teamMembers = [
    { value: '', label: 'Unassigned' },
    { value: 'somchai', label: 'Somchai Jaidee' },
    { value: 'siriporn', label: 'Siriporn Thanakit' },
    { value: 'niran', label: 'Niran Suksan' },
    { value: 'ploy', label: 'Ploy Wanida' }
  ];

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = () => {
    if (newMessage?.trim()) {
      onSendMessage(newMessage);
      setNewMessage('');
      setIsTyping(false);
    }
  };

  const handleTemplateSelect = (template) => {
    setNewMessage(template?.text);
    setShowTemplates(false);
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && !e?.shiftKey) {
      e?.preventDefault();
      handleSendMessage();
    }
  };

  const handleFileUpload = () => {
    fileInputRef?.current?.click();
  };

  const formatMessageTime = (timestamp) => {
    return new Date(timestamp)?.toLocaleString('th-TH', {
      timeZone: 'Asia/Bangkok',
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: '2-digit',
      year: '2-digit'
    });
  };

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

  if (!conversation) {
    return (
      <div className="h-full flex items-center justify-center bg-background">
        <div className="text-center">
          <Icon name="MessageCircle" size={64} className="mx-auto mb-4 text-muted-foreground opacity-50" />
          <h3 className="text-lg font-medium text-foreground mb-2">Select a conversation</h3>
          <p className="text-muted-foreground">Choose a conversation from the list to start messaging</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="p-4 border-b border-border bg-card">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Image
                src={conversation?.avatar}
                alt={conversation?.customerName}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center ${getPlatformColor(conversation?.platform)}`}>
                <Icon name={getPlatformIcon(conversation?.platform)} size={10} />
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{conversation?.customerName}</h3>
              <div className="flex items-center space-x-2">
                <StatusIndicator 
                  status={conversation?.status === 'unread' ? 'error' : 
                         conversation?.status === 'assigned' ? 'warning' : 'success'} 
                  size="sm"
                  label={conversation?.status}
                />
                <span className="text-sm text-muted-foreground capitalize">
                  {conversation?.status}
                </span>
                {conversation?.assignedTo && (
                  <>
                    <span className="text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground">
                      Assigned to {conversation?.assignedTo}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Select
              options={teamMembers}
              value={conversation?.assignedTo || ''}
              onChange={(value) => onAssignConversation(conversation?.id, value)}
              placeholder="Assign to..."
              className="w-40"
            />
            <Button
              variant="outline"
              size="sm"
              onClick={() => onMarkAsRead(conversation?.id)}
              disabled={conversation?.status === 'read'}
            >
              <Icon name="Check" size={16} />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onResolveConversation(conversation?.id)}
              disabled={conversation?.status === 'resolved'}
            >
              <Icon name="CheckCircle" size={16} />
            </Button>
            <Button variant="ghost" size="icon">
              <Icon name="MoreVertical" size={16} />
            </Button>
          </div>
        </div>
      </div>
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages?.map((message) => (
          <div
            key={message?.id}
            className={`flex ${message?.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[70%] ${message?.sender === 'user' ? 'order-2' : 'order-1'}`}>
              <div
                className={`p-3 rounded-lg ${
                  message?.sender === 'user' ?'bg-primary text-primary-foreground ml-auto' :'bg-card border border-border'
                }`}
              >
                {message?.type === 'text' && (
                  <p className="text-sm whitespace-pre-wrap">{message?.content}</p>
                )}
                
                {message?.type === 'image' && (
                  <div>
                    <Image
                      src={message?.content}
                      alt="Shared image"
                      className="rounded-lg max-w-full h-auto mb-2"
                    />
                    {message?.caption && (
                      <p className="text-sm">{message?.caption}</p>
                    )}
                  </div>
                )}

                {message?.type === 'file' && (
                  <div className="flex items-center space-x-2 p-2 bg-muted rounded">
                    <Icon name="File" size={16} />
                    <span className="text-sm">{message?.fileName}</span>
                    <Button variant="ghost" size="sm">
                      <Icon name="Download" size={14} />
                    </Button>
                  </div>
                )}

                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs opacity-70">
                    {formatMessageTime(message?.timestamp)}
                  </span>
                  {message?.sender === 'user' && (
                    <div className="flex items-center space-x-1">
                      {message?.status === 'sent' && <Icon name="Check" size={12} className="opacity-70" />}
                      {message?.status === 'delivered' && <Icon name="CheckCheck" size={12} className="opacity-70" />}
                      {message?.status === 'read' && <Icon name="CheckCheck" size={12} className="text-primary" />}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-card border border-border p-3 rounded-lg">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>
      {/* Quick Templates */}
      {showTemplates && (
        <div className="border-t border-border bg-card p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-medium text-foreground">Quick Templates</h4>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowTranslation(!showTranslation)}
            >
              <Icon name="Languages" size={16} />
              {showTranslation ? 'Hide' : 'Show'} Translation
            </Button>
          </div>
          <div className="grid gap-2 max-h-40 overflow-y-auto">
            {quickTemplates?.map((template) => (
              <button
                key={template?.id}
                onClick={() => handleTemplateSelect(template)}
                className="text-left p-2 rounded hover:bg-muted transition-colors duration-150"
              >
                <p className="text-sm text-foreground">{template?.text}</p>
                {showTranslation && (
                  <p className="text-xs text-muted-foreground mt-1">{template?.translation}</p>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
      {/* Message Input */}
      <div className="p-4 border-t border-border bg-card">
        <div className="flex items-center space-x-2 mb-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowTemplates(!showTemplates)}
          >
            <Icon name="MessageSquare" size={16} />
            Templates
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleFileUpload}
          >
            <Icon name="Paperclip" size={16} />
            Attach
          </Button>
          <Button
            variant="ghost"
            size="sm"
          >
            <Icon name="Smile" size={16} />
            Emoji
          </Button>
        </div>

        <div className="flex items-end space-x-2">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Type your message... (Thai/English supported)"
              value={newMessage}
              onChange={(e) => {
                setNewMessage(e?.target?.value);
                setIsTyping(e?.target?.value?.length > 0);
              }}
              onKeyPress={handleKeyPress}
              className="resize-none"
            />
          </div>
          <Button
            variant="default"
            onClick={handleSendMessage}
            disabled={!newMessage?.trim()}
          >
            <Icon name="Send" size={16} />
          </Button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          accept="image/*,video/*,.pdf,.doc,.docx"
          onChange={(e) => {
            // Handle file upload
            console.log('File selected:', e?.target?.files?.[0]);
          }}
        />
      </div>
    </div>
  );
};

export default MessageThread;