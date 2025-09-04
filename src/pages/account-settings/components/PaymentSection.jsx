import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const PaymentSection = ({ language = 'th' }) => {
  const [paymentMethods] = useState([
    {
      id: 1,
      type: 'visa',
      last4: '4242',
      expiryMonth: 12,
      expiryYear: 2027,
      isDefault: true
    },
    {
      id: 2,
      type: 'mastercard',
      last4: '8888',
      expiryMonth: 8,
      expiryYear: 2026,
      isDefault: false
    }
  ]);

  const [billingAddress, setBillingAddress] = useState({
    fullName: "สมชาย ใจดี",
    addressLine1: "123 ถนนสุขุมวิท",
    addressLine2: "แขวงคลองเตย",
    city: "กรุงเทพมหานคร",
    state: "กรุงเทพมหานคร",
    postalCode: "10110",
    country: "TH"
  });

  const [showAddCard, setShowAddCard] = useState(false);
  const [newCard, setNewCard] = useState({
    cardNumber: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: '',
    cardholderName: ''
  });

  const countryOptions = [
    { value: 'TH', label: language === 'th' ? 'ประเทศไทย' : 'Thailand' },
    { value: 'SG', label: language === 'th' ? 'สิงคโปร์' : 'Singapore' },
    { value: 'MY', label: language === 'th' ? 'มาเลเซีย' : 'Malaysia' },
    { value: 'US', label: language === 'th' ? 'สหรัฐอเมริกา' : 'United States' }
  ];

  const monthOptions = Array.from({ length: 12 }, (_, i) => ({
    value: String(i + 1)?.padStart(2, '0'),
    label: String(i + 1)?.padStart(2, '0')
  }));

  const yearOptions = Array.from({ length: 10 }, (_, i) => {
    const year = new Date()?.getFullYear() + i;
    return { value: String(year), label: String(year) };
  });

  const getCardIcon = (type) => {
    switch (type) {
      case 'visa':
        return 'CreditCard';
      case 'mastercard':
        return 'CreditCard';
      default:
        return 'CreditCard';
    }
  };

  const getCardName = (type) => {
    switch (type) {
      case 'visa':
        return 'Visa';
      case 'mastercard':
        return 'Mastercard';
      default:
        return 'Card';
    }
  };

  const handleAddressChange = (field, value) => {
    setBillingAddress(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNewCardChange = (field, value) => {
    setNewCard(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAddCard = () => {
    console.log('Adding new card:', newCard);
    setShowAddCard(false);
    setNewCard({
      cardNumber: '',
      expiryMonth: '',
      expiryYear: '',
      cvv: '',
      cardholderName: ''
    });
  };

  const handleSetDefault = (cardId) => {
    console.log('Setting default card:', cardId);
  };

  const handleRemoveCard = (cardId) => {
    console.log('Removing card:', cardId);
  };

  const text = {
    th: {
      title: "การชำระเงิน",
      paymentMethods: "วิธีการชำระเงิน",
      billingAddress: "ที่อยู่สำหรับเรียกเก็บเงิน",
      addPaymentMethod: "เพิ่มวิธีการชำระเงิน",
      default: "ค่าเริ่มต้น",
      setAsDefault: "ตั้งเป็นค่าเริ่มต้น",
      remove: "ลบ",
      cardNumber: "หมายเลขบัตร",
      expiryDate: "วันหมดอายุ",
      cvv: "CVV",
      cardholderName: "ชื่อผู้ถือบัตร",
      month: "เดือน",
      year: "ปี",
      fullName: "ชื่อ-นามสกุล",
      addressLine1: "ที่อยู่ บรรทัดที่ 1",
      addressLine2: "ที่อยู่ บรรทัดที่ 2",
      city: "เมือง",
      state: "จังหวัด/รัฐ",
      postalCode: "รหัสไปรษณีย์",
      country: "ประเทศ",
      save: "บันทึก",
      cancel: "ยกเลิก",
      addCard: "เพิ่มบัตร",
      endingIn: "ลงท้ายด้วย",
      expires: "หมดอายุ",
      cardNumberPlaceholder: "1234 5678 9012 3456",
      cardholderNamePlaceholder: "ชื่อตามบัตร",
      fullNamePlaceholder: "ชื่อ-นามสกุลเต็ม",
      addressLine1Placeholder: "เลขที่ ถนน",
      addressLine2Placeholder: "แขวง/ตำบล",
      cityPlaceholder: "เมือง",
      statePlaceholder: "จังหวัด",
      postalCodePlaceholder: "รหัสไปรษณีย์"
    },
    en: {
      title: "Payment Methods",
      paymentMethods: "Payment Methods",
      billingAddress: "Billing Address",
      addPaymentMethod: "Add Payment Method",
      default: "Default",
      setAsDefault: "Set as Default",
      remove: "Remove",
      cardNumber: "Card Number",
      expiryDate: "Expiry Date",
      cvv: "CVV",
      cardholderName: "Cardholder Name",
      month: "Month",
      year: "Year",
      fullName: "Full Name",
      addressLine1: "Address Line 1",
      addressLine2: "Address Line 2",
      city: "City",
      state: "State/Province",
      postalCode: "Postal Code",
      country: "Country",
      save: "Save Changes",
      cancel: "Cancel",
      addCard: "Add Card",
      endingIn: "ending in",
      expires: "expires",
      cardNumberPlaceholder: "1234 5678 9012 3456",
      cardholderNamePlaceholder: "Name on card",
      fullNamePlaceholder: "Full name",
      addressLine1Placeholder: "Street address",
      addressLine2Placeholder: "Apartment, suite, etc.",
      cityPlaceholder: "City",
      statePlaceholder: "State/Province",
      postalCodePlaceholder: "Postal code"
    }
  };

  const t = text?.[language] || text?.en;

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <Icon name="CreditCard" size={24} className="text-primary" />
        <h2 className="text-xl font-semibold text-foreground">{t?.title}</h2>
      </div>
      {/* Payment Methods */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">{t?.paymentMethods}</h3>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setShowAddCard(true)}
            iconName="Plus"
          >
            {t?.addPaymentMethod}
          </Button>
        </div>

        <div className="space-y-4">
          {paymentMethods?.map((method) => (
            <div key={method?.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-8 bg-muted rounded flex items-center justify-center">
                  <Icon name={getCardIcon(method?.type)} size={20} className="text-muted-foreground" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-foreground">
                      {getCardName(method?.type)} {t?.endingIn} {method?.last4}
                    </span>
                    {method?.isDefault && (
                      <span className="bg-primary text-primary-foreground px-2 py-1 rounded-full text-xs font-medium">
                        {t?.default}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {t?.expires} {method?.expiryMonth}/{method?.expiryYear}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                {!method?.isDefault && (
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => handleSetDefault(method?.id)}
                  >
                    {t?.setAsDefault}
                  </Button>
                )}
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => handleRemoveCard(method?.id)}
                  iconName="Trash2"
                  className="text-error hover:text-error"
                >
                  {t?.remove}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Add New Card Form */}
        {showAddCard && (
          <div className="mt-6 p-6 border border-border rounded-lg bg-muted">
            <h4 className="text-lg font-semibold text-foreground mb-4">{t?.addPaymentMethod}</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="md:col-span-2">
                <Input
                  label={t?.cardNumber}
                  type="text"
                  value={newCard?.cardNumber}
                  onChange={(e) => handleNewCardChange('cardNumber', e?.target?.value)}
                  placeholder={t?.cardNumberPlaceholder}
                  required
                />
              </div>
              
              <div className="md:col-span-2">
                <Input
                  label={t?.cardholderName}
                  type="text"
                  value={newCard?.cardholderName}
                  onChange={(e) => handleNewCardChange('cardholderName', e?.target?.value)}
                  placeholder={t?.cardholderNamePlaceholder}
                  required
                />
              </div>

              <Select
                label={t?.month}
                options={monthOptions}
                value={newCard?.expiryMonth}
                onChange={(value) => handleNewCardChange('expiryMonth', value)}
                placeholder="MM"
                required
              />

              <Select
                label={t?.year}
                options={yearOptions}
                value={newCard?.expiryYear}
                onChange={(value) => handleNewCardChange('expiryYear', value)}
                placeholder="YYYY"
                required
              />

              <Input
                label={t?.cvv}
                type="text"
                value={newCard?.cvv}
                onChange={(e) => handleNewCardChange('cvv', e?.target?.value)}
                placeholder="123"
                maxLength={4}
                required
              />
            </div>

            <div className="flex space-x-3">
              <Button onClick={handleAddCard} iconName="Plus">
                {t?.addCard}
              </Button>
              <Button 
                variant="outline" 
                onClick={() => setShowAddCard(false)}
              >
                {t?.cancel}
              </Button>
            </div>
          </div>
        )}
      </div>
      {/* Billing Address */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-6">{t?.billingAddress}</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <Input
              label={t?.fullName}
              type="text"
              value={billingAddress?.fullName}
              onChange={(e) => handleAddressChange('fullName', e?.target?.value)}
              placeholder={t?.fullNamePlaceholder}
              required
            />
          </div>

          <div className="md:col-span-2">
            <Input
              label={t?.addressLine1}
              type="text"
              value={billingAddress?.addressLine1}
              onChange={(e) => handleAddressChange('addressLine1', e?.target?.value)}
              placeholder={t?.addressLine1Placeholder}
              required
            />
          </div>

          <div className="md:col-span-2">
            <Input
              label={t?.addressLine2}
              type="text"
              value={billingAddress?.addressLine2}
              onChange={(e) => handleAddressChange('addressLine2', e?.target?.value)}
              placeholder={t?.addressLine2Placeholder}
            />
          </div>

          <Input
            label={t?.city}
            type="text"
            value={billingAddress?.city}
            onChange={(e) => handleAddressChange('city', e?.target?.value)}
            placeholder={t?.cityPlaceholder}
            required
          />

          <Input
            label={t?.state}
            type="text"
            value={billingAddress?.state}
            onChange={(e) => handleAddressChange('state', e?.target?.value)}
            placeholder={t?.statePlaceholder}
            required
          />

          <Input
            label={t?.postalCode}
            type="text"
            value={billingAddress?.postalCode}
            onChange={(e) => handleAddressChange('postalCode', e?.target?.value)}
            placeholder={t?.postalCodePlaceholder}
            required
          />

          <Select
            label={t?.country}
            options={countryOptions}
            value={billingAddress?.country}
            onChange={(value) => handleAddressChange('country', value)}
            required
          />
        </div>

        <div className="flex justify-end mt-6">
          <Button iconName="Save" iconPosition="left">
            {t?.save}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PaymentSection;