import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';


const SecuritySection = ({ language = 'th' }) => {
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [showQRCode, setShowQRCode] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');

  const [activeSessions] = useState([
    {
      id: 1,
      device: 'Chrome on Windows',
      location: 'Bangkok, Thailand',
      ipAddress: '203.154.xxx.xxx',
      lastActive: '2025-09-04T13:11:45',
      current: true
    },
    {
      id: 2,
      device: 'Safari on iPhone',
      location: 'Bangkok, Thailand',
      ipAddress: '203.154.xxx.xxx',
      lastActive: '2025-09-04T10:30:22',
      current: false
    },
    {
      id: 3,
      device: 'Chrome on Android',
      location: 'Chiang Mai, Thailand',
      ipAddress: '202.129.xxx.xxx',
      lastActive: '2025-09-03T18:45:10',
      current: false
    }
  ]);

  const [loginHistory] = useState([
    {
      id: 1,
      timestamp: '2025-09-04T13:11:45',
      device: 'Chrome on Windows',
      location: 'Bangkok, Thailand',
      status: 'success'
    },
    {
      id: 2,
      timestamp: '2025-09-04T10:30:22',
      device: 'Safari on iPhone',
      location: 'Bangkok, Thailand',
      status: 'success'
    },
    {
      id: 3,
      timestamp: '2025-09-03T18:45:10',
      device: 'Chrome on Android',
      location: 'Chiang Mai, Thailand',
      status: 'success'
    },
    {
      id: 4,
      timestamp: '2025-09-02T09:15:33',
      device: 'Unknown Device',
      location: 'Unknown Location',
      status: 'failed'
    }
  ]);

  const handlePasswordChange = (field, value) => {
    setPasswordData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleChangePassword = () => {
    if (passwordData?.newPassword !== passwordData?.confirmPassword) {
      alert(language === 'th' ? 'รหัสผ่านใหม่ไม่ตรงกัน' : 'New passwords do not match');
      return;
    }
    console.log('Changing password...');
    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
  };

  const handleEnable2FA = () => {
    setShowQRCode(true);
  };

  const handleVerify2FA = () => {
    if (verificationCode?.length === 6) {
      setTwoFactorEnabled(true);
      setShowQRCode(false);
      setVerificationCode('');
    }
  };

  const handleDisable2FA = () => {
    setTwoFactorEnabled(false);
  };

  const handleTerminateSession = (sessionId) => {
    console.log('Terminating session:', sessionId);
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return language === 'th' ? date?.toLocaleString('th-TH')
      : date?.toLocaleString('en-GB');
  };

  const text = {
    th: {
      title: "ความปลอดภัย",
      changePassword: "เปลี่ยนรหัสผ่าน",
      currentPassword: "รหัสผ่านปัจจุบัน",
      newPassword: "รหัสผ่านใหม่",
      confirmPassword: "ยืนยันรหัสผ่านใหม่",
      updatePassword: "อัปเดตรหัสผ่าน",
      twoFactorAuth: "การยืนยันตัวตนแบบสองขั้นตอน",
      twoFactorDesc: "เพิ่มความปลอดภัยให้กับบัญชีของคุณด้วยการยืนยันตัวตนแบบสองขั้นตอน",
      enable2FA: "เปิดใช้งาน 2FA",
      disable2FA: "ปิดใช้งาน 2FA",
      qrCodeTitle: "สแกน QR Code ด้วยแอป Authenticator",
      qrCodeDesc: "ใช้แอป Google Authenticator หรือแอปที่รองรับ TOTP อื่นๆ เพื่อสแกน QR Code นี้",
      verificationCode: "รหัสยืนยัน 6 หลัก",
      verify: "ยืนยัน",
      activeSessions: "เซสชันที่ใช้งานอยู่",
      device: "อุปกรณ์",
      location: "ตำแหน่ง",
      lastActive: "ใช้งานล่าสุด",
      current: "ปัจจุบัน",
      terminate: "ยกเลิก",
      loginHistory: "ประวัติการเข้าสู่ระบบ",
      timestamp: "เวลา",
      status: "สถานะ",
      success: "สำเร็จ",
      failed: "ล้มเหลว",
      currentPasswordPlaceholder: "กรอกรหัสผ่านปัจจุบัน",
      newPasswordPlaceholder: "กรอกรหัสผ่านใหม่",
      confirmPasswordPlaceholder: "ยืนยันรหัสผ่านใหม่",
      verificationCodePlaceholder: "กรอกรหัส 6 หลัก"
    },
    en: {
      title: "Security",
      changePassword: "Change Password",
      currentPassword: "Current Password",
      newPassword: "New Password",
      confirmPassword: "Confirm New Password",
      updatePassword: "Update Password",
      twoFactorAuth: "Two-Factor Authentication",
      twoFactorDesc: "Add an extra layer of security to your account with two-factor authentication",
      enable2FA: "Enable 2FA",
      disable2FA: "Disable 2FA",
      qrCodeTitle: "Scan QR Code with Authenticator App",
      qrCodeDesc: "Use Google Authenticator or any TOTP-compatible app to scan this QR code",
      verificationCode: "6-digit Verification Code",
      verify: "Verify",
      activeSessions: "Active Sessions",
      device: "Device",
      location: "Location",
      lastActive: "Last Active",
      current: "Current",
      terminate: "Terminate",
      loginHistory: "Login History",
      timestamp: "Timestamp",
      status: "Status",
      success: "Success",
      failed: "Failed",
      currentPasswordPlaceholder: "Enter current password",
      newPasswordPlaceholder: "Enter new password",
      confirmPasswordPlaceholder: "Confirm new password",
      verificationCodePlaceholder: "Enter 6-digit code"
    }
  };

  const t = text?.[language] || text?.en;

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <Icon name="Shield" size={24} className="text-primary" />
        <h2 className="text-xl font-semibold text-foreground">{t?.title}</h2>
      </div>
      {/* Change Password */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">{t?.changePassword}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="md:col-span-2">
            <Input
              label={t?.currentPassword}
              type="password"
              value={passwordData?.currentPassword}
              onChange={(e) => handlePasswordChange('currentPassword', e?.target?.value)}
              placeholder={t?.currentPasswordPlaceholder}
              required
            />
          </div>
          
          <Input
            label={t?.newPassword}
            type="password"
            value={passwordData?.newPassword}
            onChange={(e) => handlePasswordChange('newPassword', e?.target?.value)}
            placeholder={t?.newPasswordPlaceholder}
            required
          />

          <Input
            label={t?.confirmPassword}
            type="password"
            value={passwordData?.confirmPassword}
            onChange={(e) => handlePasswordChange('confirmPassword', e?.target?.value)}
            placeholder={t?.confirmPasswordPlaceholder}
            required
          />
        </div>

        <Button onClick={handleChangePassword} iconName="Lock">
          {t?.updatePassword}
        </Button>
      </div>
      {/* Two-Factor Authentication */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">{t?.twoFactorAuth}</h3>
            <p className="text-sm text-muted-foreground mt-1">{t?.twoFactorDesc}</p>
          </div>
          <div className="flex items-center space-x-2">
            {twoFactorEnabled ? (
              <span className="bg-success text-success-foreground px-3 py-1 rounded-full text-sm font-medium">
                {language === 'th' ? 'เปิดใช้งาน' : 'Enabled'}
              </span>
            ) : (
              <span className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm font-medium">
                {language === 'th' ? 'ปิดใช้งาน' : 'Disabled'}
              </span>
            )}
          </div>
        </div>

        {!twoFactorEnabled && !showQRCode && (
          <Button onClick={handleEnable2FA} iconName="Shield">
            {t?.enable2FA}
          </Button>
        )}

        {showQRCode && (
          <div className="space-y-4">
            <div className="text-center">
              <h4 className="font-medium text-foreground mb-2">{t?.qrCodeTitle}</h4>
              <p className="text-sm text-muted-foreground mb-4">{t?.qrCodeDesc}</p>
              <div className="inline-block p-4 bg-white rounded-lg border">
                <div className="w-48 h-48 bg-muted flex items-center justify-center">
                  <Icon name="QrCode" size={64} className="text-muted-foreground" />
                </div>
              </div>
            </div>
            
            <div className="max-w-md mx-auto">
              <Input
                label={t?.verificationCode}
                type="text"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e?.target?.value)}
                placeholder={t?.verificationCodePlaceholder}
                maxLength={6}
              />
              <div className="flex space-x-3 mt-4">
                <Button onClick={handleVerify2FA} disabled={verificationCode?.length !== 6}>
                  {t?.verify}
                </Button>
                <Button variant="outline" onClick={() => setShowQRCode(false)}>
                  {language === 'th' ? 'ยกเลิก' : 'Cancel'}
                </Button>
              </div>
            </div>
          </div>
        )}

        {twoFactorEnabled && (
          <Button variant="destructive" onClick={handleDisable2FA} iconName="ShieldOff">
            {t?.disable2FA}
          </Button>
        )}
      </div>
      {/* Active Sessions */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">{t?.activeSessions}</h3>
        <div className="space-y-4">
          {activeSessions?.map((session) => (
            <div key={session?.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                  <Icon name="Monitor" size={20} className="text-muted-foreground" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-foreground">{session?.device}</span>
                    {session?.current && (
                      <span className="bg-primary text-primary-foreground px-2 py-1 rounded-full text-xs font-medium">
                        {t?.current}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{session?.location}</p>
                  <p className="text-xs text-muted-foreground">
                    {t?.lastActive}: {formatDateTime(session?.lastActive)}
                  </p>
                </div>
              </div>
              
              {!session?.current && (
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleTerminateSession(session?.id)}
                  iconName="X"
                >
                  {t?.terminate}
                </Button>
              )}
            </div>
          ))}
        </div>
      </div>
      {/* Login History */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">{t?.loginHistory}</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 text-sm font-medium text-muted-foreground">{t?.timestamp}</th>
                <th className="text-left py-3 text-sm font-medium text-muted-foreground">{t?.device}</th>
                <th className="text-left py-3 text-sm font-medium text-muted-foreground">{t?.location}</th>
                <th className="text-left py-3 text-sm font-medium text-muted-foreground">{t?.status}</th>
              </tr>
            </thead>
            <tbody>
              {loginHistory?.map((record) => (
                <tr key={record?.id} className="border-b border-border">
                  <td className="py-4 text-sm text-foreground">{formatDateTime(record?.timestamp)}</td>
                  <td className="py-4 text-sm text-foreground">{record?.device}</td>
                  <td className="py-4 text-sm text-foreground">{record?.location}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      record?.status === 'success' ?'bg-success text-success-foreground' :'bg-error text-error-foreground'
                    }`}>
                      {t?.[record?.status]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SecuritySection;