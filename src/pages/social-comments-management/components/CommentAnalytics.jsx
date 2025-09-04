import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';


const CommentAnalytics = ({ analyticsData, isVisible, onToggle }) => {
  const sentimentData = [
    { name: 'เชิงบวก', value: analyticsData?.sentimentBreakdown?.positive, color: '#10B981' },
    { name: 'เป็นกลาง', value: analyticsData?.sentimentBreakdown?.neutral, color: '#6B7280' },
    { name: 'เชิงลบ', value: analyticsData?.sentimentBreakdown?.negative, color: '#EF4444' }
  ];

  const platformData = [
    { platform: 'Facebook', comments: analyticsData?.platformBreakdown?.facebook },
    { platform: 'Instagram', comments: analyticsData?.platformBreakdown?.instagram },
    { platform: 'Twitter', comments: analyticsData?.platformBreakdown?.twitter },
    { platform: 'LinkedIn', comments: analyticsData?.platformBreakdown?.linkedin },
    { platform: 'TikTok', comments: analyticsData?.platformBreakdown?.tiktok },
    { platform: 'YouTube', comments: analyticsData?.platformBreakdown?.youtube }
  ];

  const engagementTrendData = analyticsData?.engagementTrend?.map(item => ({
    date: item?.date,
    comments: item?.comments,
    replies: item?.replies,
    likes: item?.likes
  }));

  const topKeywords = analyticsData?.topKeywords?.slice(0, 10);

  if (!isVisible) {
    return (
      <Button
        variant="ghost"
        onClick={onToggle}
        className="fixed right-6 top-1/2 -translate-y-1/2 z-1100 bg-card border border-border shadow-modal"
        iconName="BarChart3"
        iconSize={20}
      >
        <span className="sr-only">แสดงการวิเคราะห์</span>
      </Button>
    );
  }

  return (
    <div className="fixed right-0 top-16 bottom-0 w-80 bg-card border-l border-border z-1100 overflow-y-auto">
      <div className="p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <Icon name="BarChart3" size={20} className="text-primary" />
            <h2 className="font-semibold text-foreground">การวิเคราะห์ความคิดเห็น</h2>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
          >
            <Icon name="X" size={16} />
          </Button>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-muted/50 rounded-lg p-3">
            <div className="flex items-center space-x-2 mb-1">
              <Icon name="MessageSquare" size={16} className="text-primary" />
              <span className="text-sm text-muted-foreground">ทั้งหมด</span>
            </div>
            <p className="text-xl font-semibold text-foreground">
              {analyticsData?.totalComments?.toLocaleString()}
            </p>
          </div>

          <div className="bg-muted/50 rounded-lg p-3">
            <div className="flex items-center space-x-2 mb-1">
              <Icon name="Clock" size={16} className="text-warning" />
              <span className="text-sm text-muted-foreground">รอดำเนินการ</span>
            </div>
            <p className="text-xl font-semibold text-warning">
              {analyticsData?.pendingComments}
            </p>
          </div>

          <div className="bg-muted/50 rounded-lg p-3">
            <div className="flex items-center space-x-2 mb-1">
              <Icon name="TrendingUp" size={16} className="text-success" />
              <span className="text-sm text-muted-foreground">อัตราตอบสนอง</span>
            </div>
            <p className="text-xl font-semibold text-success">
              {analyticsData?.responseRate}%
            </p>
          </div>

          <div className="bg-muted/50 rounded-lg p-3">
            <div className="flex items-center space-x-2 mb-1">
              <Icon name="Zap" size={16} className="text-accent" />
              <span className="text-sm text-muted-foreground">เวลาตอบสนองเฉลี่ย</span>
            </div>
            <p className="text-xl font-semibold text-accent">
              {analyticsData?.avgResponseTime}น
            </p>
          </div>
        </div>

        {/* Sentiment Analysis */}
        <div className="mb-6">
          <h3 className="font-medium text-foreground mb-3 flex items-center space-x-2">
            <Icon name="Heart" size={16} />
            <span>การวิเคราะห์อารมณ์</span>
          </h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sentimentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {sentimentData?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry?.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, 'เปอร์เซ็นต์']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center space-x-4 mt-2">
            {sentimentData?.map((item, index) => (
              <div key={index} className="flex items-center space-x-1">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item?.color }}
                ></div>
                <span className="text-xs text-muted-foreground">
                  {item?.name} ({item?.value}%)
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Platform Breakdown */}
        <div className="mb-6">
          <h3 className="font-medium text-foreground mb-3 flex items-center space-x-2">
            <Icon name="Globe" size={16} />
            <span>แยกตามแพลตฟอร์ม</span>
          </h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={platformData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="platform" 
                  tick={{ fontSize: 12 }}
                  angle={-45}
                  textAnchor="end"
                  height={60}
                />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="comments" fill="var(--color-primary)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Engagement Trend */}
        <div className="mb-6">
          <h3 className="font-medium text-foreground mb-3 flex items-center space-x-2">
            <Icon name="TrendingUp" size={16} />
            <span>แนวโน้มการมีส่วนร่วม</span>
          </h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={engagementTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="date" 
                  tick={{ fontSize: 12 }}
                />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="comments" 
                  stroke="var(--color-primary)" 
                  strokeWidth={2}
                  name="ความคิดเห็น"
                />
                <Line 
                  type="monotone" 
                  dataKey="replies" 
                  stroke="var(--color-success)" 
                  strokeWidth={2}
                  name="ตอบกลับ"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Keywords */}
        <div className="mb-6">
          <h3 className="font-medium text-foreground mb-3 flex items-center space-x-2">
            <Icon name="Hash" size={16} />
            <span>คำสำคัญยอดนิยม</span>
          </h3>
          <div className="space-y-2">
            {topKeywords?.map((keyword, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm text-foreground">#{keyword?.word}</span>
                <div className="flex items-center space-x-2">
                  <div className="w-16 bg-muted rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full"
                      style={{ width: `${(keyword?.count / topKeywords?.[0]?.count) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-xs text-muted-foreground w-8 text-right">
                    {keyword?.count}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Export Options */}
        <div className="border-t border-border pt-4">
          <h3 className="font-medium text-foreground mb-3 flex items-center space-x-2">
            <Icon name="Download" size={16} />
            <span>ส่งออกรายงาน</span>
          </h3>
          <div className="space-y-2">
            <Button
              variant="outline"
              size="sm"
              fullWidth
              iconName="FileText"
              iconPosition="left"
              iconSize={14}
            >
              ส่งออก PDF
            </Button>
            <Button
              variant="outline"
              size="sm"
              fullWidth
              iconName="Table"
              iconPosition="left"
              iconSize={14}
            >
              ส่งออก Excel
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommentAnalytics;