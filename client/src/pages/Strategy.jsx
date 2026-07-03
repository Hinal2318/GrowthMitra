import { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Sparkles, Send, Check, Copy, Share2, RotateCcw, MessageSquare } from 'lucide-react';
import { generateStrategy, clearAiResults, setStrategyResult } from '../store/slices/aiSlice';
import StrategyCard from '../components/StrategyCard';
import { toast } from 'react-hot-toast';
import { useLocation } from 'react-router-dom';

const BUSINESS_TYPES = ['Retail', 'Food & Beverage', 'Clothing', 'Electronics', 'Jewellery', 'Service', 'Manufacturing', 'Other'];

const PRICE_PRESETS = [
  { label: 'Under ₹100', min: 0, max: 100 },
  { label: '₹100–₹500', min: 100, max: 500 },
  { label: '₹500–₹2,000', min: 500, max: 2000 },
  { label: '₹2,000–₹10,000', min: 2000, max: 10000 },
  { label: 'Above ₹10,000', min: 10000, max: 50000 },
];

const inputStyle = {
  width: '100%', padding: '10px 14px', borderRadius: '10px',
  border: '1.5px solid #E2E8F0', background: 'white',
  color: '#1E293B', fontSize: '13px', outline: 'none',
};

const labelStyle = { display: 'block', fontSize: '12px', fontWeight: 700, color: '#1E293B', marginBottom: '6px' };

// Price Range Slider Component
const PriceRangeSlider = ({ value, onChange }) => {
  const MAX = 50000;
  const MIN = 0;
  const [dragging, setDragging] = useState(null);

  const formatPrice = (v) => {
    if (v >= 10000) return `₹${(v / 1000).toFixed(0)}k`;
    if (v >= 1000) return `₹${(v / 1000).toFixed(1)}k`;
    return `₹${v}`;
  };

  const toPercent = (v) => ((v - MIN) / (MAX - MIN)) * 100;

  const fromPercent = (pct) => {
    const raw = (pct / 100) * (MAX - MIN) + MIN;
    // Snap to nearest nice value
    const snaps = [0, 100, 500, 1000, 2000, 5000, 10000, 20000, 50000];
    return snaps.reduce((a, b) => Math.abs(b - raw) < Math.abs(a - raw) ? b : a);
  };

  const handleTrackClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    const v = fromPercent(pct);
    const distToMin = Math.abs(v - value.min);
    const distToMax = Math.abs(v - value.max);
    if (distToMin <= distToMax) {
      if (v <= value.max) onChange({ ...value, min: v });
    } else {
      if (v >= value.min) onChange({ ...value, max: v });
    }
  };

  const label = value.min === 0 && value.max >= 50000
    ? 'Any price'
    : value.max >= 50000
    ? `Above ${formatPrice(value.min)}`
    : `${formatPrice(value.min)} – ${formatPrice(value.max)}`;

  const leftPct = toPercent(value.min);
  const rightPct = toPercent(value.max);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <label style={labelStyle}>Price Range</label>
        <span style={{
          fontSize: '12px', fontWeight: 700, padding: '3px 10px', borderRadius: '8px',
          background: '#EFF6FF', color: '#2563EB'
        }}>{label}</span>
      </div>

      {/* Track */}
      <div style={{ position: 'relative', height: '6px', borderRadius: '3px', background: '#E2E8F0', cursor: 'pointer', margin: '12px 0' }}
        onClick={handleTrackClick}>
        {/* Filled range */}
        <div style={{
          position: 'absolute', height: '100%', borderRadius: '3px',
          background: 'linear-gradient(90deg, #2563EB, #7C3AED)',
          left: `${leftPct}%`, width: `${rightPct - leftPct}%`
        }} />

        {/* Min handle */}
        <input type="range" min={MIN} max={MAX} step={100}
          value={value.min}
          onChange={(e) => {
            const v = +e.target.value;
            if (v < value.max) onChange({ ...value, min: v });
          }}
          style={{
            position: 'absolute', top: '50%', left: 0, transform: 'translateY(-50%)',
            width: '100%', opacity: 0, cursor: 'pointer', zIndex: 5, height: '20px'
          }}
        />

        {/* Max handle */}
        <input type="range" min={MIN} max={MAX} step={100}
          value={value.max}
          onChange={(e) => {
            const v = +e.target.value;
            if (v > value.min) onChange({ ...value, max: v });
          }}
          style={{
            position: 'absolute', top: '50%', left: 0, transform: 'translateY(-50%)',
            width: '100%', opacity: 0, cursor: 'pointer', zIndex: 5, height: '20px'
          }}
        />

        {/* Min thumb visual */}
        <div style={{
          position: 'absolute', top: '50%', left: `${leftPct}%`,
          transform: 'translate(-50%, -50%)',
          width: '16px', height: '16px', borderRadius: '50%',
          background: 'white', border: '2px solid #2563EB',
          boxShadow: '0 2px 6px rgba(37,99,235,0.3)', zIndex: 4
        }} />

        {/* Max thumb visual */}
        <div style={{
          position: 'absolute', top: '50%', left: `${rightPct}%`,
          transform: 'translate(-50%, -50%)',
          width: '16px', height: '16px', borderRadius: '50%',
          background: 'white', border: '2px solid #7C3AED',
          boxShadow: '0 2px 6px rgba(124,58,237,0.3)', zIndex: 4
        }} />
      </div>

      {/* Quick preset pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginTop: '10px' }}>
        {PRICE_PRESETS.map(p => {
          const active = value.min === p.min && value.max === p.max;
          return (
            <button key={p.label} type="button"
              onClick={() => onChange({ min: p.min, max: p.max })}
              style={{
                padding: '3px 10px', borderRadius: '99px', fontSize: '11px', fontWeight: 600,
                border: `1.5px solid ${active ? '#2563EB' : '#E2E8F0'}`,
                background: active ? '#EFF6FF' : 'white',
                color: active ? '#2563EB' : '#64748B',
                cursor: 'pointer', transition: 'all 0.15s',
              }}
            >{p.label}</button>
          );
        })}
      </div>
    </div>
  );
};

const Strategy = () => {
  const dispatch = useDispatch();
  const { strategyResult, isLoading, error } = useSelector((state) => state.ai);
  const { user } = useSelector((state) => state.auth);

  const [form, setForm] = useState({
    businessType: user?.businessType || 'Retail',
    location: user?.location || '',
    product: '',
    targetCustomers: '',
    priceRange: '₹100 – ₹500',
  });

  const [priceSlider, setPriceSlider] = useState({ min: 100, max: 500 });
  const [copyAllDone, setCopyAllDone] = useState(false);

  const location = useLocation();

  useEffect(() => {
    if (error) toast.error(error);
  }, [error]);

  useEffect(() => {
    if (location.state?.historyItem) {
      try {
        const item = location.state.historyItem;
        dispatch(setStrategyResult(JSON.parse(item.output)));
        if (item.input) setForm(prev => ({ ...prev, ...item.input }));
      } catch (e) { console.error(e); }
    }
    return () => { dispatch(clearAiResults()); };
  }, [dispatch, location.state]);

  // Auto-show saved toast when strategy result arrives
  useEffect(() => {
    if (strategyResult && !location.state?.historyItem) {
      toast.success('Strategy saved to your history!', { icon: '📚' });
    }
  }, [strategyResult]);

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const getPriceLabel = () => {
    if (priceSlider.min === 0 && priceSlider.max >= 50000) return 'Any price range';
    if (priceSlider.max >= 50000) return `Above ₹${priceSlider.min.toLocaleString()}`;
    return `₹${priceSlider.min.toLocaleString()} – ₹${priceSlider.max.toLocaleString()}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.product.trim()) { toast.error('Please enter a product or service'); return; }
    const submittableForm = { ...form, priceRange: getPriceLabel() };
    dispatch(generateStrategy(submittableForm));
  };

  const handleRegenerate = () => {
    if (!form.product.trim()) { toast.error('Please enter a product or service'); return; }
    const submittableForm = { ...form, priceRange: getPriceLabel() };
    dispatch(generateStrategy(submittableForm));
  };

  const handleCopyAll = () => {
    if (!strategyResult) return;
    const text =
      `🎯 PRICING STRATEGY\n${(strategyResult.pricing_strategy || []).map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n` +
      `🎁 OFFER IDEAS\n${(strategyResult.offers || []).map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n` +
      `📈 UPSELL IDEAS\n${(strategyResult.upsell_ideas || []).map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n` +
      `🚀 PROMOTION TIPS\n${(strategyResult.promotion_tips || []).map((s, i) => `${i + 1}. ${s}`).join('\n')}`;
    navigator.clipboard.writeText(text);
    setCopyAllDone(true);
    toast.success('Full strategy copied to clipboard!');
    setTimeout(() => setCopyAllDone(false), 2500);
  };

  const handleShareWhatsApp = () => {
    if (!strategyResult) return;
    const text =
      `*GrowthMitra AI Strategy*\n\n` +
      `*💰 Pricing:*\n${(strategyResult.pricing_strategy || []).map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n` +
      `*🎁 Offers:*\n${(strategyResult.offers || []).map((s, i) => `${i + 1}. ${s}`).join('\n')}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  const CARDS = [
    { key: 'pricing_strategy', type: 'pricing', title: 'Pricing Strategy' },
    { key: 'offers', type: 'offers', title: 'Offer Ideas' },
    { key: 'upsell_ideas', type: 'upsell', title: 'Upsell & Cross-sell Ideas' },
    { key: 'promotion_tips', type: 'promotion', title: 'Promotion Tips' },
  ];

  return (
    <div className="page-pad" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>

      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <div style={{ fontSize: '26px', fontWeight: 700, color: '#1E293B' }}>AI Strategy Generator</div>
        <p style={{ fontSize: '15px', color: '#94A3B8', marginTop: '6px' }}>Get GrowthMitra-powered pricing, offers, upsell ideas and promotion tips</p>
      </motion.div>

      <div className="form-output-grid">

        {/* LEFT: Form */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
          style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', padding: '24px', position: 'sticky', top: '24px' }}>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Target size={22} style={{ color: '#2563EB' }} />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 700, color: '#1E293B' }}>Strategy Builder</div>
              <div style={{ fontSize: '13px', color: '#94A3B8' }}>Powered by GrowthMitra AI</div>
            </div>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

            {/* Business Type */}
            <div>
              <label style={labelStyle}>Business Type <span style={{ color: '#EF4444' }}>*</span></label>
              <select name="businessType" value={form.businessType} onChange={handleChange} style={inputStyle}>
                {BUSINESS_TYPES.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>

            {/* Product */}
            <div>
              <label style={labelStyle}>Product / Service <span style={{ color: '#EF4444' }}>*</span></label>
              <input name="product" value={form.product} onChange={handleChange}
                placeholder="e.g. Jewellery, Sarees, Diyas, Snacks"
                spellCheck="true"
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = '#2563EB'}
                onBlur={e => e.target.style.borderColor = '#E2E8F0'} />
            </div>

            {/* Location */}
            <div>
              <label style={labelStyle}>Location</label>
              <input name="location" value={form.location} onChange={handleChange}
                placeholder="e.g. Ahmedabad, Gujarat"
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = '#2563EB'}
                onBlur={e => e.target.style.borderColor = '#E2E8F0'} />
            </div>

            {/* Target Customers */}
            <div>
              <label style={labelStyle}>Target Customers</label>
              <input name="targetCustomers" value={form.targetCustomers} onChange={handleChange}
                placeholder="e.g. Young women, Office workers, Families"
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = '#2563EB'}
                onBlur={e => e.target.style.borderColor = '#E2E8F0'} />
            </div>

            {/* Price Range Slider */}
            <PriceRangeSlider value={priceSlider} onChange={setPriceSlider} />

            {/* Submit */}
            <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              disabled={isLoading}
              style={{
                width: '100%', padding: '12px', borderRadius: '12px', border: 'none', marginTop: '4px',
                cursor: isLoading ? 'not-allowed' : 'pointer',
                fontWeight: 700, fontSize: '14px', color: 'white',
                background: isLoading ? '#94A3B8' : 'linear-gradient(135deg, #2563EB, #1E293B)',
                boxShadow: isLoading ? 'none' : '0 4px 15px rgba(37,99,235,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              }}>
              {isLoading ? (
                <><svg style={{ animation: 'spin 1s linear infinite', width: '16px', height: '16px' }} fill="none" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="3" strokeDasharray="31.4" strokeDashoffset="10" />
                </svg> GrowthMitra is generating...</>
              ) : (
                <><Sparkles size={15} /> Get AI Strategy</>
              )}
            </motion.button>
          </form>
        </motion.div>

        {/* RIGHT: Output */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>

          {/* Empty / Loading */}
          {!strategyResult && (
            <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', padding: '60px 24px', textAlign: 'center' }}>
              {isLoading ? (
                <div>
                  <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                    <Sparkles size={24} style={{ color: '#2563EB' }} className="animate-pulse" />
                  </div>
                  <div style={{ fontSize: '18px', fontWeight: 700, color: '#1E293B', marginBottom: '8px' }}>GrowthMitra is crafting your strategy...</div>
                  <p style={{ fontSize: '15px', color: '#94A3B8', marginBottom: '24px' }}>Building pricing, offers, upsell ideas and promotion tips</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '400px', margin: '0 auto' }}>
                    {[95, 80, 90, 70].map((w, i) => (
                      <div key={i} style={{ height: '14px', borderRadius: '7px', background: '#F1F5F9', width: `${w}%`, margin: '0 auto' }} />
                    ))}
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ background: '#EFF6FF', borderRadius: '20px', padding: '20px', marginBottom: '20px', display: 'inline-flex' }}>
                    <Target size={40} style={{ color: '#2563EB' }} />
                  </div>
                  <div style={{ fontSize: '20px', fontWeight: 700, color: '#1E293B', marginBottom: '8px' }}>Your strategy will appear here</div>
                  <p style={{ fontSize: '15px', color: '#94A3B8' }}>Fill in the form and click "Get AI Strategy"</p>
                </div>
              )}
            </div>
          )}

          {/* Strategy Cards Grid */}
          <AnimatePresence>
            {strategyResult && !isLoading && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>

                {/* Output Header with action buttons */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Sparkles size={18} style={{ color: '#16A34A' }} />
                    <div style={{ fontSize: '18px', fontWeight: 700, color: '#1E293B' }}>Your AI Strategy is ready</div>
                    <span style={{ fontSize: '13px', padding: '4px 12px', borderRadius: '99px', background: '#F0FDF4', color: '#16A34A', fontWeight: 700 }}>✓ GrowthMitra AI</span>
                  </div>

                  {/* Header action buttons */}
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                      onClick={handleCopyAll}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '6px',
                        padding: '8px 16px', borderRadius: '10px', border: '1.5px solid #E2E8F0',
                        cursor: 'pointer', fontWeight: 700, fontSize: '13px',
                        background: copyAllDone ? '#F0FDF4' : 'white',
                        color: copyAllDone ? '#16A34A' : '#475569',
                        transition: 'all 0.2s',
                        boxShadow: '0 2px 6px rgba(0,0,0,0.04)'
                      }}>
                      {copyAllDone ? <Check size={14} /> : <Copy size={14} />}
                      {copyAllDone ? 'Copied!' : '⎘ Copy All'}
                    </motion.button>

                    <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                      onClick={handleShareWhatsApp}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '6px',
                        padding: '8px 16px', borderRadius: '10px', border: 'none',
                        cursor: 'pointer', fontWeight: 700, fontSize: '13px',
                        background: '#25D366', color: 'white',
                        boxShadow: '0 2px 8px rgba(37,211,102,0.25)'
                      }}>
                      <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                      </svg>
                      Share
                    </motion.button>
                  </div>
                </div>

                <div className="strategy-cards-grid">
                  {CARDS.map(({ key, type, title }) => (
                    <StrategyCard
                      key={key}
                      type={type}
                      title={title}
                      items={strategyResult[key] || []}
                    />
                  ))}
                </div>

                {/* Bottom action row */}
                <div className="strategy-action-row">
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                    onClick={handleRegenerate}
                    disabled={isLoading}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '8px',
                      padding: '12px 24px', borderRadius: '12px', border: 'none', cursor: 'pointer',
                      fontWeight: 700, fontSize: '14px', color: '#2563EB',
                      background: '#EFF6FF', flex: 1, justifyContent: 'center'
                    }}>
                    <RotateCcw size={15} /> Regenerate
                  </motion.button>

                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                    onClick={handleCopyAll}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '8px',
                      padding: '12px 24px', borderRadius: '12px', border: '1px solid #E2E8F0', cursor: 'pointer',
                      fontWeight: 700, fontSize: '14px', color: '#64748B',
                      background: 'white', flex: 1, justifyContent: 'center'
                    }}>
                    <Copy size={15} /> Copy All
                  </motion.button>

                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                    onClick={handleShareWhatsApp}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '8px',
                      padding: '12px 24px', borderRadius: '12px', border: 'none', cursor: 'pointer',
                      fontWeight: 700, fontSize: '14px', color: 'white',
                      background: '#25D366', flex: 1, justifyContent: 'center',
                      boxShadow: '0 4px 15px rgba(37,211,102,0.25)'
                    }}>
                    <MessageSquare size={15} /> WhatsApp
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default Strategy;
