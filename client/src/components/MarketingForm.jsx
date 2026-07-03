import { useState } from 'react';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Sparkles, AlertCircle } from 'lucide-react';

const AUDIENCE_OPTIONS = [
  'Young Adults (18-30)', 'Families', 'Women', 'Men', 'Senior Citizens',
  'Students', 'Office Workers', 'General Public',
];

const inputStyle = {
  width: '100%', padding: '10px 14px', borderRadius: '10px',
  border: '1.5px solid #E2E8F0', background: 'white',
  color: '#1E293B', fontSize: '13px', outline: 'none',
  transition: 'border-color 0.2s',
};

const labelStyle = {
  display: 'block', fontSize: '12px', fontWeight: 700,
  color: '#1E293B', marginBottom: '6px',
};

const errorStyle = {
  fontSize: '11px', color: '#EF4444', marginTop: '4px',
  display: 'flex', alignItems: 'center', gap: '4px',
};

const MarketingForm = ({ onSubmit, isLoading }) => {
  const { festivals } = useSelector((state) => state.festivals);

  const [form, setForm] = useState({
    product: '',
    festival: '',
    offer: '',
    targetAudience: 'General Public',
    language: 'Hinglish',
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!form.product.trim()) newErrors.product = 'Product name is required';
    if (!form.festival.trim()) newErrors.festival = 'Please select or enter a festival';
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>

      {/* Product */}
      <div>
        <label style={labelStyle}>Product / What to Promote <span style={{ color: '#EF4444' }}>*</span></label>
        <input
          name="product"
          value={form.product}
          onChange={handleChange}
          placeholder="e.g. Jewellery, Sarees, Sweets..."
          spellCheck="true"
          style={{ ...inputStyle, borderColor: errors.product ? '#EF4444' : '#E2E8F0' }}
          onFocus={e => { if (!errors.product) e.target.style.borderColor = '#2563EB'; }}
          onBlur={e => { if (!errors.product) e.target.style.borderColor = '#E2E8F0'; }}
        />
        {errors.product && (
          <div style={errorStyle}>
            <AlertCircle size={11} /> {errors.product}
          </div>
        )}
      </div>

      {/* Festival Dropdown */}
      <div>
        <label style={labelStyle}>Festival / Occasion <span style={{ color: '#EF4444' }}>*</span></label>
        <select
          name="festival"
          value={form.festival}
          onChange={handleChange}
          style={{ ...inputStyle, borderColor: errors.festival ? '#EF4444' : '#E2E8F0', cursor: 'pointer' }}
        >
          <option value="">— Select a festival —</option>
          {festivals.map((f) => (
            <option key={f._id || f.name} value={f.name}>{f.name} ({f.daysLeft}d away)</option>
          ))}
          <option value="General">General (No festival)</option>
          <option value="Weekend Sale">Weekend Sale</option>
          <option value="Season Sale">Season Sale</option>
        </select>
        {errors.festival && (
          <div style={errorStyle}>
            <AlertCircle size={11} /> {errors.festival}
          </div>
        )}
      </div>

      {/* Offer */}
      <div>
        <label style={labelStyle}>Your Current Offer / Discount</label>
        <input
          name="offer"
          value={form.offer}
          onChange={handleChange}
          placeholder="e.g. 20% off, Buy 2 Get 1 Free, Free gift wrap..."
          style={inputStyle}
          onFocus={e => e.target.style.borderColor = '#2563EB'}
          onBlur={e => e.target.style.borderColor = '#E2E8F0'}
        />
      </div>

      {/* Target Audience */}
      <div>
        <label style={labelStyle}>Target Audience</label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {AUDIENCE_OPTIONS.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setForm((prev) => ({ ...prev, targetAudience: opt }))}
              style={{
                padding: '5px 12px', borderRadius: '99px', fontSize: '12px', fontWeight: 600,
                border: `1.5px solid ${form.targetAudience === opt ? '#2563EB' : '#E2E8F0'}`,
                background: form.targetAudience === opt ? '#EFF6FF' : 'white',
                color: form.targetAudience === opt ? '#2563EB' : '#64748B',
                cursor: 'pointer', transition: 'all 0.15s',
              }}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {/* Language Toggle */}
      <div>
        <label style={labelStyle}>Caption Language</label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {['English', 'Hinglish', 'Hindi'].map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setForm((prev) => ({ ...prev, language: opt }))}
              style={{
                padding: '5px 12px', borderRadius: '99px', fontSize: '12px', fontWeight: 600,
                border: `1.5px solid ${form.language === opt ? '#2563EB' : '#E2E8F0'}`,
                background: form.language === opt ? '#EFF6FF' : 'white',
                color: form.language === opt ? '#2563EB' : '#64748B',
                cursor: 'pointer', transition: 'all 0.15s',
              }}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {/* Submit Button */}
      <motion.button
        type="submit"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        disabled={isLoading}
        style={{
          width: '100%', padding: '12px', borderRadius: '12px', border: 'none',
          cursor: isLoading ? 'not-allowed' : 'pointer',
          fontWeight: 700, fontSize: '14px', color: 'white',
          background: isLoading ? '#94A3B8' : 'linear-gradient(135deg, #2563EB, #1E293B)',
          boxShadow: isLoading ? 'none' : '0 4px 15px rgba(37,99,235,0.3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
        }}
      >
        {isLoading ? (
          <>
            <svg style={{ animation: 'spin 1s linear infinite', width: '16px', height: '16px' }} fill="none" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="3" strokeDasharray="31.4" strokeDashoffset="10" />
            </svg>
            GrowthMitra is generating...
          </>
        ) : (
          <><Sparkles size={16} /> Generate Marketing Content</>
        )}
      </motion.button>
    </form>
  );
};

export default MarketingForm;
