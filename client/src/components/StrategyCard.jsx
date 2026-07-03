import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check } from 'lucide-react';
import { toast } from 'react-hot-toast';

const CARD_THEMES = {
  pricing:   { accent: '#2563EB', bg: '#EFF6FF', icon: '💰', label: 'Pricing Strategy' },
  offers:    { accent: '#F97316', bg: '#FFF7ED', icon: '🎁', label: 'Offer Ideas' },
  upsell:    { accent: '#7C3AED', bg: '#F5F3FF', icon: '📈', label: 'Upsell Ideas' },
  promotion: { accent: '#16A34A', bg: '#F0FDF4', icon: '📢', label: 'Promotion Tips' },
};

const StrategyCard = ({ type = 'pricing', title, items = [], accentColor }) => {
  const theme = CARD_THEMES[type] || CARD_THEMES.pricing;
  const color = accentColor || theme.accent;
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const text = items.map((item, i) => `${i + 1}. ${item}`).join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success(`${title || theme.label} copied!`);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, boxShadow: '0 16px 40px rgba(0,0,0,0.10)' }}
      style={{
        background: 'white',
        border: '1px solid #E2E8F0',
        borderLeft: `4px solid ${color}`,
        borderRadius: '0 16px 16px 0',
        padding: '20px 20px 20px 22px',
        transition: 'all 0.25s ease',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '36px', height: '36px', borderRadius: '10px',
            background: theme.bg, display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: '18px', flexShrink: 0,
          }}>
            {theme.icon}
          </div>
          <div>
            <div style={{ fontSize: '14px', fontWeight: 700, color: '#1E293B' }}>
              {title || theme.label}
            </div>
            <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '1px' }}>
              {items.length} recommendations
            </div>
          </div>
        </div>

        {/* Individual Copy Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleCopy}
          style={{
            display: 'flex', alignItems: 'center', gap: '5px',
            padding: '5px 12px', borderRadius: '8px', border: '1px solid #E2E8F0',
            cursor: 'pointer', fontWeight: 700, fontSize: '12px',
            background: copied ? '#F0FDF4' : '#F8FAFC',
            color: copied ? '#16A34A' : '#64748B',
            transition: 'all 0.2s',
          }}
        >
          {copied ? <Check size={12} /> : <Copy size={12} />}
          {copied ? 'Copied!' : '⎘ Copy'}
        </motion.button>
      </div>

      {/* Items */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {items.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}
          >
            <span style={{
              width: '20px', height: '20px', borderRadius: '6px',
              background: theme.bg, display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontSize: '10px', fontWeight: 800,
              color: color, flexShrink: 0, marginTop: '1px',
            }}>
              {i + 1}
            </span>
            <span style={{ fontSize: '13px', color: '#475569', lineHeight: 1.6 }}>{item}</span>
          </motion.div>
        ))}

        {items.length === 0 && (
          <p style={{ fontSize: '13px', color: '#CBD5E1', fontStyle: 'italic' }}>No data yet</p>
        )}
      </div>
    </motion.div>
  );
};

export default StrategyCard;
