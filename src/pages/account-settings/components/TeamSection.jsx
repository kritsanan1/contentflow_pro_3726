import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const TeamSection = ({ language = 'th' }) => {
  const [teamMembers] = useState([
    {
      id: 1,
      name: "สมชาย ใจดี",
      email: "somchai@example.com",
      role: "owner",
      status: "active",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      joinedDate: "2025-01-15",
      lastActive: "2025-09-04T13:11:45"
    },
    {
      id: 2,
      name: "สุดา มีสุข",
      email: "suda@example.com",
      role: "admin",
      status: "active",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      joinedDate: "2025-02-20",
      lastActive: "2025-09-04T10:30:22"
    },
    {
      id: 3,
      name: "วิชัย รักงาน",
      email: "wichai@example.com",
      role: "editor",
      status: "active",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      joinedDate: "2025-03-10",
      lastActive: "2025-09-03T18:45:10"
    },
    {
      id: 4,
      name: "มาลี สวยงาม",
      email: "malee@example.com",
      role: "viewer",
      status: "pending",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      joinedDate: "2025-09-01",
      lastActive: null
    }
  ]);

  const [showInviteForm, setShowInviteForm] = useState(false);
  const [inviteData, setInviteData] = useState({
    email: '',
    role: 'viewer',
    message: ''
  });

  const roleOptions = [
    { 
      value: 'owner', 
      label: language === 'th' ? 'เจ้าของ' : 'Owner',
      description: language === 'th' ? 'สิทธิ์เต็มในการจัดการทุกอย่าง' : 'Full access to everything'
    },
    { 
      value: 'admin', 
      label: language === 'th' ? 'ผู้ดูแลระบบ' : 'Admin',
      description: language === 'th' ? 'จัดการสมาชิกและการตั้งค่า' : 'Manage members and settings'
    },
    { 
      value: 'editor', 
      label: language === 'th' ? 'บรรณาธิการ' : 'Editor',
      description: language === 'th' ? 'สร้างและแก้ไขเนื้อหา' : 'Create and edit content'
    },
    { 
      value: 'viewer', 
      label: language === 'th' ? 'ผู้ดู' : 'Viewer',
      description: language === 'th' ? 'ดูเนื้อหาเท่านั้น' : 'View content only'
    }
  ];

  const handleInviteChange = (field, value) => {
    setInviteData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSendInvite = () => {
    console.log('Sending invite:', inviteData);
    setShowInviteForm(false);
    setInviteData({
      email: '',
      role: 'viewer',
      message: ''
    });
  };

  const handleRoleChange = (memberId, newRole) => {
    console.log('Changing role for member:', memberId, 'to:', newRole);
  };

  const handleRemoveMember = (memberId) => {
    console.log('Removing member:', memberId);
  };

  const handleResendInvite = (memberId) => {
    console.log('Resending invite to member:', memberId);
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'owner':
        return 'bg-primary text-primary-foreground';
      case 'admin':
        return 'bg-accent text-accent-foreground';
      case 'editor':
        return 'bg-success text-success-foreground';
      case 'viewer':
        return 'bg-muted text-muted-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-success text-success-foreground';
      case 'pending':
        return 'bg-warning text-warning-foreground';
      case 'inactive':
        return 'bg-muted text-muted-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return language === 'th' ? date?.toLocaleDateString('th-TH')
      : date?.toLocaleDateString('en-GB');
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return language === 'th' ? date?.toLocaleString('th-TH')
      : date?.toLocaleString('en-GB');
  };

  const text = {
    th: {
      title: "การจัดการทีม",
      teamMembers: "สมาชิกในทีม",
      inviteMembers: "เชิญสมาชิกใหม่",
      name: "ชื่อ",
      email: "อีเมล",
      role: "บทบาท",
      status: "สถานะ",
      joinedDate: "วันที่เข้าร่วม",
      lastActive: "ใช้งานล่าสุด",
      actions: "การดำเนินการ",
      active: "ใช้งานอยู่",
      pending: "รอดำเนินการ",
      inactive: "ไม่ใช้งาน",
      changeRole: "เปลี่ยนบทบาท",
      remove: "ลบ",
      resendInvite: "ส่งคำเชิญอีกครั้ง",
      inviteEmail: "อีเมลผู้ที่จะเชิญ",
      inviteRole: "บทบาทที่จะมอบหมาย",
      inviteMessage: "ข้อความเชิญ (ไม่บังคับ)",
      sendInvite: "ส่งคำเชิญ",
      cancel: "ยกเลิก",
      owner: "เจ้าของ",
      admin: "ผู้ดูแลระบบ",
      editor: "บรรณาธิการ",
      viewer: "ผู้ดู",
      permissions: "สิทธิ์การใช้งาน",
      ownerDesc: "สิทธิ์เต็มในการจัดการทุกอย่าง รวมถึงการลบบัญชี",
      adminDesc: "จัดการสมาชิกในทีม การตั้งค่า และการเรียกเก็บเงิน",
      editorDesc: "สร้าง แก้ไข และเผยแพร่เนื้อหา",
      viewerDesc: "ดูเนื้อหาและรายงานเท่านั้น ไม่สามารถแก้ไขได้",
      inviteEmailPlaceholder: "กรอกอีเมลของผู้ที่จะเชิญ",
      inviteMessagePlaceholder: "เขียนข้อความเชิญ (ไม่บังคับ)",
      teamLimit: "ขีดจำกัดทีม",
      currentMembers: "สมาชิกปัจจุบัน",
      maxMembers: "สมาชิกสูงสุด"
    },
    en: {
      title: "Team Management",
      teamMembers: "Team Members",
      inviteMembers: "Invite New Members",
      name: "Name",
      email: "Email",
      role: "Role",
      status: "Status",
      joinedDate: "Joined Date",
      lastActive: "Last Active",
      actions: "Actions",
      active: "Active",
      pending: "Pending",
      inactive: "Inactive",
      changeRole: "Change Role",
      remove: "Remove",
      resendInvite: "Resend Invite",
      inviteEmail: "Email to invite",
      inviteRole: "Role to assign",
      inviteMessage: "Invitation message (optional)",
      sendInvite: "Send Invite",
      cancel: "Cancel",
      owner: "Owner",
      admin: "Admin",
      editor: "Editor",
      viewer: "Viewer",
      permissions: "Permissions",
      ownerDesc: "Full access to everything including account deletion",
      adminDesc: "Manage team members, settings, and billing",
      editorDesc: "Create, edit, and publish content",
      viewerDesc: "View content and reports only, cannot edit",
      inviteEmailPlaceholder: "Enter email address to invite",
      inviteMessagePlaceholder: "Write invitation message (optional)",
      teamLimit: "Team Limit",
      currentMembers: "Current Members",
      maxMembers: "Max Members"
    }
  };

  const t = text?.[language] || text?.en;

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <Icon name="Users" size={24} className="text-primary" />
        <h2 className="text-xl font-semibold text-foreground">{t?.title}</h2>
      </div>
      {/* Team Limit Info */}
      <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-medium text-foreground">{t?.teamLimit}</h3>
            <p className="text-sm text-muted-foreground">
              {t?.currentMembers}: {teamMembers?.length} / {t?.maxMembers}: 5
            </p>
          </div>
          <div className="w-24 h-2 bg-background rounded-full">
            <div 
              className="bg-primary h-2 rounded-full" 
              style={{ width: `${(teamMembers?.length / 5) * 100}%` }}
            />
          </div>
        </div>
      </div>
      {/* Team Members */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">{t?.teamMembers}</h3>
          <Button 
            onClick={() => setShowInviteForm(true)}
            iconName="UserPlus"
            disabled={teamMembers?.length >= 5}
          >
            {t?.inviteMembers}
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 text-sm font-medium text-muted-foreground">{t?.name}</th>
                <th className="text-left py-3 text-sm font-medium text-muted-foreground">{t?.role}</th>
                <th className="text-left py-3 text-sm font-medium text-muted-foreground">{t?.status}</th>
                <th className="text-left py-3 text-sm font-medium text-muted-foreground">{t?.joinedDate}</th>
                <th className="text-left py-3 text-sm font-medium text-muted-foreground">{t?.lastActive}</th>
                <th className="text-right py-3 text-sm font-medium text-muted-foreground">{t?.actions}</th>
              </tr>
            </thead>
            <tbody>
              {teamMembers?.map((member) => (
                <tr key={member?.id} className="border-b border-border">
                  <td className="py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden bg-muted">
                        <Image
                          src={member?.avatar}
                          alt={member?.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <div className="font-medium text-foreground">{member?.name}</div>
                        <div className="text-sm text-muted-foreground">{member?.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(member?.role)}`}>
                      {t?.[member?.role]}
                    </span>
                  </td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(member?.status)}`}>
                      {t?.[member?.status]}
                    </span>
                  </td>
                  <td className="py-4 text-sm text-foreground">{formatDate(member?.joinedDate)}</td>
                  <td className="py-4 text-sm text-foreground">{formatDateTime(member?.lastActive)}</td>
                  <td className="py-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      {member?.status === 'pending' ? (
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleResendInvite(member?.id)}
                          iconName="Mail"
                        >
                          {t?.resendInvite}
                        </Button>
                      ) : member?.role !== 'owner' && (
                        <>
                          <Select
                            options={roleOptions?.filter(opt => opt?.value !== 'owner')}
                            value={member?.role}
                            onChange={(value) => handleRoleChange(member?.id, value)}
                            className="w-32"
                          />
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleRemoveMember(member?.id)}
                            iconName="Trash2"
                            className="text-error hover:text-error"
                          >
                            {t?.remove}
                          </Button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {/* Invite Form */}
      {showInviteForm && (
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">{t?.inviteMembers}</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="md:col-span-2">
              <Input
                label={t?.inviteEmail}
                type="email"
                value={inviteData?.email}
                onChange={(e) => handleInviteChange('email', e?.target?.value)}
                placeholder={t?.inviteEmailPlaceholder}
                required
              />
            </div>

            <Select
              label={t?.inviteRole}
              options={roleOptions?.filter(opt => opt?.value !== 'owner')}
              value={inviteData?.role}
              onChange={(value) => handleInviteChange('role', value)}
            />

            <div className="md:col-span-2">
              <Input
                label={t?.inviteMessage}
                type="text"
                value={inviteData?.message}
                onChange={(e) => handleInviteChange('message', e?.target?.value)}
                placeholder={t?.inviteMessagePlaceholder}
              />
            </div>
          </div>

          <div className="flex space-x-3">
            <Button onClick={handleSendInvite} iconName="Send">
              {t?.sendInvite}
            </Button>
            <Button variant="outline" onClick={() => setShowInviteForm(false)}>
              {t?.cancel}
            </Button>
          </div>
        </div>
      )}
      {/* Role Permissions */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">{t?.permissions}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {roleOptions?.map((role) => (
            <div key={role?.value} className="p-4 border border-border rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(role?.value)}`}>
                  {role?.label}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">{t?.[`${role?.value}Desc`]}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamSection;