import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const ProfileSection = ({ language = 'th' }) => {
  const [profileData, setProfileData] = useState({
    firstName: "สมชาย",
    lastName: "ใจดี",
    email: "somchai@example.com",
    phone: "+66 81 234 5678",
    businessName: "บริษัท คอนเทนต์ โปร จำกัด",
    businessType: "marketing",
    timezone: "Asia/Bangkok",
    profileImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
  });

  const [isUploading, setIsUploading] = useState(false);

  const businessTypeOptions = [
    { value: 'marketing', label: language === 'th' ? 'การตลาดดิจิทัล' : 'Digital Marketing' },
    { value: 'ecommerce', label: language === 'th' ? 'อีคอมเมิร์ซ' : 'E-commerce' },
    { value: 'restaurant', label: language === 'th' ? 'ร้านอาหาร' : 'Restaurant' },
    { value: 'retail', label: language === 'th' ? 'ค้าปลีก' : 'Retail' },
    { value: 'services', label: language === 'th' ? 'บริการ' : 'Services' },
    { value: 'other', label: language === 'th' ? 'อื่นๆ' : 'Other' }
  ];

  const timezoneOptions = [
    { value: 'Asia/Bangkok', label: language === 'th' ? 'เวลาไทย (ICT)' : 'Thailand Time (ICT)' },
    { value: 'Asia/Singapore', label: language === 'th' ? 'เวลาสิงคโปร์' : 'Singapore Time' },
    { value: 'Asia/Tokyo', label: language === 'th' ? 'เวลาญี่ปุ่น' : 'Japan Time' },
    { value: 'UTC', label: 'UTC' }
  ];

  const handleInputChange = (field, value) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleImageUpload = async (event) => {
    const file = event?.target?.files?.[0];
    if (!file) return;

    setIsUploading(true);
    
    // Simulate upload process
    setTimeout(() => {
      const imageUrl = URL.createObjectURL(file);
      setProfileData(prev => ({
        ...prev,
        profileImage: imageUrl
      }));
      setIsUploading(false);
    }, 2000);
  };

  const handleSave = () => {
    // Simulate save process
    console.log('Saving profile data:', profileData);
  };

  const text = {
    th: {
      title: "ข้อมูลส่วนตัว",
      firstName: "ชื่อ",
      lastName: "นามสกุล",
      email: "อีเมล",
      phone: "เบอร์โทรศัพท์",
      businessName: "ชื่อธุรกิจ",
      businessType: "ประเภทธุรกิจ",
      timezone: "เขตเวลา",
      profilePhoto: "รูปโปรไฟล์",
      uploadPhoto: "อัปโหลดรูป",
      changePhoto: "เปลี่ยนรูป",
      save: "บันทึก",
      uploading: "กำลังอัปโหลด...",
      firstNamePlaceholder: "กรอกชื่อ",
      lastNamePlaceholder: "กรอกนามสกุล",
      emailPlaceholder: "กรอกอีเมล",
      phonePlaceholder: "กรอกเบอร์โทรศัพท์",
      businessNamePlaceholder: "กรอกชื่อธุรกิจ"
    },
    en: {
      title: "Profile Information",
      firstName: "First Name",
      lastName: "Last Name",
      email: "Email",
      phone: "Phone Number",
      businessName: "Business Name",
      businessType: "Business Type",
      timezone: "Timezone",
      profilePhoto: "Profile Photo",
      uploadPhoto: "Upload Photo",
      changePhoto: "Change Photo",
      save: "Save Changes",
      uploading: "Uploading...",
      firstNamePlaceholder: "Enter first name",
      lastNamePlaceholder: "Enter last name",
      emailPlaceholder: "Enter email address",
      phonePlaceholder: "Enter phone number",
      businessNamePlaceholder: "Enter business name"
    }
  };

  const t = text?.[language] || text?.en;

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <Icon name="User" size={24} className="text-primary" />
        <h2 className="text-xl font-semibold text-foreground">{t?.title}</h2>
      </div>
      {/* Profile Photo Section */}
      <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 p-6 bg-card border border-border rounded-lg">
        <div className="relative">
          <div className="w-24 h-24 rounded-full overflow-hidden bg-muted">
            <Image
              src={profileData?.profileImage}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          {isUploading && (
            <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center">
              <Icon name="Loader2" size={20} className="text-white animate-spin" />
            </div>
          )}
        </div>
        
        <div className="flex-1">
          <h3 className="font-medium text-foreground mb-2">{t?.profilePhoto}</h3>
          <p className="text-sm text-muted-foreground mb-4">
            {language === 'th' 
              ? "อัปโหลดรูปโปรไฟล์ของคุณ ขนาดที่แนะนำ 400x400 พิกเซล" :"Upload your profile picture. Recommended size: 400x400 pixels"
            }
          </p>
          <div className="flex space-x-3">
            <label htmlFor="profile-upload">
              <Button
                variant="outline"
                size="sm"
                loading={isUploading}
                className="cursor-pointer"
                asChild
              >
                <span>
                  <Icon name="Upload" size={16} />
                  {profileData?.profileImage ? t?.changePhoto : t?.uploadPhoto}
                </span>
              </Button>
            </label>
            <input
              id="profile-upload"
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </div>
        </div>
      </div>
      {/* Personal Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label={t?.firstName}
          type="text"
          value={profileData?.firstName}
          onChange={(e) => handleInputChange('firstName', e?.target?.value)}
          placeholder={t?.firstNamePlaceholder}
          required
        />

        <Input
          label={t?.lastName}
          type="text"
          value={profileData?.lastName}
          onChange={(e) => handleInputChange('lastName', e?.target?.value)}
          placeholder={t?.lastNamePlaceholder}
          required
        />

        <Input
          label={t?.email}
          type="email"
          value={profileData?.email}
          onChange={(e) => handleInputChange('email', e?.target?.value)}
          placeholder={t?.emailPlaceholder}
          required
        />

        <Input
          label={t?.phone}
          type="tel"
          value={profileData?.phone}
          onChange={(e) => handleInputChange('phone', e?.target?.value)}
          placeholder={t?.phonePlaceholder}
        />
      </div>
      {/* Business Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label={t?.businessName}
          type="text"
          value={profileData?.businessName}
          onChange={(e) => handleInputChange('businessName', e?.target?.value)}
          placeholder={t?.businessNamePlaceholder}
        />

        <Select
          label={t?.businessType}
          options={businessTypeOptions}
          value={profileData?.businessType}
          onChange={(value) => handleInputChange('businessType', value)}
        />
      </div>
      {/* Timezone */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Select
          label={t?.timezone}
          options={timezoneOptions}
          value={profileData?.timezone}
          onChange={(value) => handleInputChange('timezone', value)}
        />
      </div>
      {/* Save Button */}
      <div className="flex justify-end pt-4">
        <Button onClick={handleSave} iconName="Save" iconPosition="left">
          {t?.save}
        </Button>
      </div>
    </div>
  );
};

export default ProfileSection;