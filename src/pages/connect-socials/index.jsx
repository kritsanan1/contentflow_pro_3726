import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import PlatformCard from './components/PlatformCard';
import ConnectionStatus from './components/ConnectionStatus';
import PlatformSettings from './components/PlatformSettings';
import TroubleshootingGuide from './components/TroubleshootingGuide';

const ConnectSocials = () => {
  const [currentLanguage, setCurrentLanguage] = useState('th');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState(null);
  const [showTroubleshooting, setShowTroubleshooting] = useState(false);
  const [platforms, setPlatforms] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Mock platform data
  const mockPlatforms = [
    {
      id: 'facebook',
      name: 'Facebook',
      description: 'เชื่อมต่อกับเพจ Facebook ของคุณ',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg',
      isConnected: true,
      accountInfo: {
        displayName: 'Contentflow Pro Thailand',
        username: 'contentflow.th',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
        followers: 15420,
        following: 892
      },
      lastSync: new Date(Date.now() - 300000), // 5 minutes ago
      apiHealth: 'healthy',
      rateLimit: { used: 45, total: 200 },
      permissions: ['read', 'write', 'manage'],
      features: ['โพสต์', 'สตอรี่', 'วิเคราะห์', 'ข้อความ'],
      settings: {
        autoPost: true,
        defaultHashtags: '#contentflow #socialmedia',
        postFormat: 'standard',
        audienceTargeting: 'all',
        contentFilters: ['spam'],
        schedulingPreference: 'optimal',
        postToPage: true,
        crossPost: false
      }
    },
    {
      id: 'instagram',
      name: 'Instagram',
      description: 'จัดการโพสต์และสตอรี่ Instagram',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png',
      isConnected: true,
      accountInfo: {
        displayName: 'ContentFlow Pro',
        username: 'contentflow_pro',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
        followers: 8750,
        following: 1200
      },
      lastSync: new Date(Date.now() - 600000), // 10 minutes ago
      apiHealth: 'healthy',
      rateLimit: { used: 120, total: 200 },
      permissions: ['read', 'write'],
      features: ['โพสต์', 'สตอรี่', 'รีลส์', 'IGTV'],
      settings: {
        autoPost: true,
        defaultHashtags: '#instagram #content #thailand',
        postFormat: 'standard',
        audienceTargeting: 'followers',
        contentFilters: ['adult', 'spam'],
        schedulingPreference: 'optimal',
        autoStory: true,
        shoppingTags: false
      }
    },
    {
      id: 'twitter',
      name: 'Twitter (X)',
      description: 'โพสต์ทวีตและจัดการการมีส่วนร่วม',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/c/ce/X_logo_2023.svg',
      isConnected: false,
      accountInfo: null,
      lastSync: null,
      apiHealth: 'unknown',
      rateLimit: { used: 0, total: 300 },
      permissions: [],
      features: ['ทวีต', 'รีทวีต', 'ข้อความ', 'วิเคราะห์']
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      description: 'เชื่อมต่อกับเครือข่ายมืออาชีพ',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png',
      isConnected: false,
      accountInfo: null,
      lastSync: null,
      apiHealth: 'unknown',
      rateLimit: { used: 0, total: 100 },
      permissions: [],
      features: ['โพสต์', 'บทความ', 'เครือข่าย', 'วิเคราะห์']
    },
    {
      id: 'tiktok',
      name: 'TikTok',
      description: 'อัปโหลดวิดีโอสั้นและจัดการเนื้อหา',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/3/34/Ionicons_logo-tiktok.svg',
      isConnected: true,
      accountInfo: {
        displayName: 'ContentFlow Thailand',
        username: 'contentflow_th',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
        followers: 25600,
        following: 450
      },
      lastSync: new Date(Date.now() - 1800000), // 30 minutes ago
      apiHealth: 'warning',
      rateLimit: { used: 80, total: 100 },
      permissions: ['read', 'write'],
      features: ['วิดีโอ', 'ไลฟ์', 'วิเคราะห์', 'ความท้าทาย']
    },
    {
      id: 'youtube',
      name: 'YouTube',
      description: 'จัดการช่อง YouTube และวิดีโอ',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/0/09/YouTube_full-color_icon_%282017%29.svg',
      isConnected: false,
      accountInfo: null,
      lastSync: null,
      apiHealth: 'unknown',
      rateLimit: { used: 0, total: 10000 },
      permissions: [],
      features: ['วิดีโอ', 'ไลฟ์', 'ชุมชน', 'วิเคราะห์']
    }
  ];

  useEffect(() => {
    // Load language preference
    const savedLanguage = localStorage.getItem('language') || 'th';
    setCurrentLanguage(savedLanguage);

    // Simulate loading platforms
    const loadPlatforms = async () => {
      setIsLoading(true);
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setPlatforms(mockPlatforms);
      setIsLoading(false);
    };

    loadPlatforms();
  }, []);

  const connectedPlatforms = platforms?.filter(p => p?.isConnected);
  const overallHealth = connectedPlatforms?.length > 0 ? 
    (connectedPlatforms?.every(p => p?.apiHealth === 'healthy') ? 'excellent' : 
     connectedPlatforms?.some(p => p?.apiHealth === 'warning') ? 'warning' : 'good') : 'poor';

  const filteredPlatforms = platforms?.filter(platform =>
    platform?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
    platform?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase())
  );

  const handleConnect = async (platformId) => {
    // Mock OAuth flow
    const platform = platforms?.find(p => p?.id === platformId);
    if (!platform) return;

    // Simulate OAuth redirect
    const authUrl = `https://oauth.${platform?.id}.com/authorize?client_id=mock&redirect_uri=${encodeURIComponent(window.location?.origin)}/auth/callback&scope=read,write`;
    
    // In a real app, this would redirect to OAuth provider
    // For demo, we'll simulate successful connection
    setTimeout(() => {
      setPlatforms(prev => prev?.map(p => 
        p?.id === platformId 
          ? {
              ...p,
              isConnected: true,
              accountInfo: {
                displayName: `Mock ${p?.name} Account`,
                username: `mock_${p?.id}`,
                avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
                followers: Math.floor(Math.random() * 50000),
                following: Math.floor(Math.random() * 2000)
              },
              lastSync: new Date(),
              apiHealth: 'healthy',
              permissions: ['read', 'write']
            }
          : p
      ));
    }, 2000);
  };

  const handleDisconnect = async (platformId) => {
    if (!confirm('คุณแน่ใจหรือไม่ที่จะยกเลิกการเชื่อมต่อ?')) return;

    setPlatforms(prev => prev?.map(p => 
      p?.id === platformId 
        ? {
            ...p,
            isConnected: false,
            accountInfo: null,
            lastSync: null,
            apiHealth: 'unknown',
            permissions: []
          }
        : p
    ));
  };

  const handleRefresh = async (platformId) => {
    const platform = platforms?.find(p => p?.id === platformId);
    if (!platform || !platform?.isConnected) return;

    // Simulate refresh
    setTimeout(() => {
      setPlatforms(prev => prev?.map(p => 
        p?.id === platformId 
          ? {
              ...p,
              lastSync: new Date(),
              accountInfo: {
                ...p?.accountInfo,
                followers: p?.accountInfo?.followers + Math.floor(Math.random() * 100),
                following: p?.accountInfo?.following + Math.floor(Math.random() * 10)
              }
            }
          : p
      ));
    }, 1000);
  };

  const handleSaveSettings = async (platformId, settings) => {
    setPlatforms(prev => prev?.map(p => 
      p?.id === platformId 
        ? { ...p, settings }
        : p
    ));
    setSelectedPlatform(null);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="flex items-center justify-center h-96">
          <div className="flex items-center space-x-3">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            <span className="text-muted-foreground">กำลังโหลดแพลตฟอร์ม...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>เชื่อมต่อโซเชียลมีเดีย - Contentflow Pro</title>
        <meta name="description" content="เชื่อมต่อและจัดการบัญชีโซเชียลมีเดียหลายแพลตฟอร์มในที่เดียว" />
      </Helmet>
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">เชื่อมต่อโซเชียลมีเดีย</h1>
              <p className="text-muted-foreground">
                เชื่อมต่อและจัดการบัญชีโซเชียลมีเดียของคุณในที่เดียว
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                onClick={() => setShowTroubleshooting(!showTroubleshooting)}
                iconName="HelpCircle"
                iconPosition="left"
              >
                คู่มือแก้ไขปัญหา
              </Button>
              <Button
                variant="default"
                onClick={() => window.location?.reload()}
                iconName="RefreshCw"
                iconPosition="left"
              >
                รีเฟรชทั้งหมด
              </Button>
            </div>
          </div>

          {/* Search */}
          <div className="max-w-md">
            <Input
              type="search"
              placeholder="ค้นหาแพลตฟอร์ม..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e?.target?.value)}
              className="w-full"
            />
          </div>
        </div>

        {/* Connection Status */}
        <div className="mb-8">
          <ConnectionStatus
            connectedPlatforms={connectedPlatforms?.length}
            totalPlatforms={platforms?.length}
            overallHealth={overallHealth}
          />
        </div>

        {/* Platform Settings Modal */}
        {selectedPlatform && (
          <div className="fixed inset-0 bg-black/50 z-1200 flex items-center justify-center p-4">
            <div className="bg-background rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <PlatformSettings
                platform={selectedPlatform}
                onSave={handleSaveSettings}
                onCancel={() => setSelectedPlatform(null)}
              />
            </div>
          </div>
        )}

        {/* Troubleshooting Guide */}
        {showTroubleshooting && (
          <div className="mb-8">
            <TroubleshootingGuide />
          </div>
        )}

        {/* Platform Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredPlatforms?.map((platform) => (
            <PlatformCard
              key={platform?.id}
              platform={platform}
              onConnect={handleConnect}
              onDisconnect={handleDisconnect}
              onRefresh={handleRefresh}
              onSettings={() => setSelectedPlatform(platform)}
            />
          ))}
        </div>

        {/* Empty State */}
        {filteredPlatforms?.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
              <Icon name="Search" size={24} className="text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">ไม่พบแพลตฟอร์ม</h3>
            <p className="text-muted-foreground mb-4">
              ไม่พบแพลตฟอร์มที่ตรงกับคำค้นหา "{searchQuery}"
            </p>
            <Button variant="outline" onClick={() => setSearchQuery('')}>
              ล้างการค้นหา
            </Button>
          </div>
        )}

        {/* Quick Actions */}
        <div className="mt-12 bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">การดำเนินการด่วน</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              variant="outline"
              onClick={() => window.location.href = '/upload-posts'}
              iconName="Plus"
              iconPosition="left"
              fullWidth
            >
              สร้างโพสต์ใหม่
            </Button>
            <Button
              variant="outline"
              onClick={() => window.location.href = '/content-calendar'}
              iconName="Calendar"
              iconPosition="left"
              fullWidth
            >
              ดูปฏิทินเนื้อหา
            </Button>
            <Button
              variant="outline"
              onClick={() => window.location.href = '/account-settings'}
              iconName="Settings"
              iconPosition="left"
              fullWidth
            >
              ตั้งค่าบัญชี
            </Button>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>
            ข้อมูลของคุณได้รับการปกป้องด้วยการเข้ารหัส SSL และเราไม่เก็บรหัสผ่านของคุณ
          </p>
          <p className="mt-1">
            อัปเดตล่าสุด: {new Date()?.toLocaleDateString('th-TH', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ConnectSocials;