import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Zap, Clock, Flame, Palette, Moon, TreePine, Sparkles, Target, Crown, Gift, Flower2, Wheat, PartyPopper, CheckCircle2 } from 'lucide-react';

const getBadgeStyle = (daysLeft) => {
  if (daysLeft <= 7)  return { bg: 'linear-gradient(135deg, #FEF2F2, #FEE2E2)', color: '#DC2626', border: '1px solid #FECACA', icon: '#EF4444', label: 'Urgent!', barColor: '#EF4444' };
  if (daysLeft <= 30) return { bg: 'linear-gradient(135deg, #FFF7ED, #FFEDD5)', color: '#EA580C', border: '1px solid #FED7AA', icon: '#F97316', label: 'Plan now', barColor: '#F97316' };
  return { bg: 'linear-gradient(135deg, #F0FDF4, #DCFCE7)', color: '#16A34A', border: '1px solid #BBF7D0', icon: '#22C55E', label: 'Upcoming', barColor: '#22C55E' };
};

const FESTIVAL_ICONS = {
  'Diwali': Flame, 'Holi': Palette, 'Eid': Moon, 'Christmas': TreePine,
  'Navratri': Sparkles, 'Dussehra': Target, 'Ganesh Chaturthi': Crown,
  'Raksha Bandhan': Gift, 'Onam': Flower2, 'Pongal': Wheat,
};

// Progress bar shows actual percentage of 365 days
const getProgress = (daysLeft) => Math.min((daysLeft / 365) * 100, 100);

const FestivalCard = ({ name, daysLeft, category, suggestedProducts = [], isSelected, onClick, isPlanned, onTogglePlanned }) => {
  const badge = getBadgeStyle(daysLeft);
  const IconComponent = FESTIVAL_ICONS[name] || PartyPopper;
  const progress = getProgress(daysLeft);
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={onClick}
      style={{
        background: isSelected ? '#1F2A44' : 'rgba(255, 255, 255, 0.95)',
        border: isSelected ? '2px solid #4A7BFF' : '1px solid rgba(226, 232, 240, 0.8)',
        boxShadow: isSelected ? '0 12px 30px rgba(74, 123, 255, 0.2)' : '0 8px 24px rgba(0,0,0,0.04)',
        borderRadius: '24px',
        padding: '24px',
        cursor: 'pointer',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        backdropFilter: 'blur(10px)',
        userSelect: 'none',
      }}
    >

      {/* Planned checkmark badge */}
      {isPlanned && (
        <div style={{ position: 'absolute', top: '16px', right: '16px', zIndex: 15 }}
          onClick={(e) => { e.stopPropagation(); onTogglePlanned?.(); }}>
          <motion.div whileHover={{ scale: 1.05 }}
            style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: '99px', padding: '4px 10px', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', fontWeight: 700, color: '#16A34A', boxShadow: '0 2px 8px rgba(22,163,74,0.1)' }}>
            <CheckCircle2 size={14} color="#16A34A" /> Plan ready
          </motion.div>
        </div>
      )}

      {/* Top row: icon + badge */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px', position: 'relative', zIndex: 10 }}>
        <div style={{
          width: '52px', height: '52px', borderRadius: '16px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: isSelected ? 'rgba(74, 123, 255, 0.15)' : 'white',
          border: isSelected ? '1px solid rgba(74, 123, 255, 0.3)' : '1px solid #F1F5F9',
          boxShadow: isSelected ? 'none' : '0 4px 10px rgba(0,0,0,0.02)',
        }}>
          <IconComponent size={26} color={isSelected ? '#4A7BFF' : '#3B82F6'} />
        </div>
        {!isPlanned && (
          <div style={{
            fontSize: '12px', fontWeight: 800, padding: '4px 12px', borderRadius: '99px',
            background: isSelected ? 'rgba(255,255,255,0.15)' : badge.bg,
            color: isSelected ? '#E0E7FF' : badge.color,
            border: isSelected ? '1px solid rgba(255,255,255,0.3)' : badge.border,
            display: 'flex', alignItems: 'center', gap: '5px',
          }}>
            <Clock size={11} color={isSelected ? '#E0E7FF' : badge.icon} /> {daysLeft}d
          </div>
        )}
      </div>

      {/* Name & category */}
      <div style={{ marginBottom: '12px', position: 'relative', zIndex: 10 }}>
        <h3 style={{ fontSize: '20px', fontWeight: 800, letterSpacing: '-0.4px', color: isSelected ? 'white' : '#0F172A', marginBottom: '4px', lineHeight: 1.2 }}>
          {name}
        </h3>
        {category && (
          <div style={{ fontSize: '12px', fontWeight: 600, color: isSelected ? '#A5B4FC' : '#64748B', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'currentColor', flexShrink: 0 }} /> {category}
          </div>
        )}
      </div>

      {/* Fix 3: Prep time progress bar */}
      <div style={{ marginBottom: '16px', position: 'relative', zIndex: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
          <span style={{ fontSize: '12px', fontWeight: 600, textTransform: 'none', color: isSelected ? '#94A3B8' : '#64748B' }}>
            Prep time
          </span>
          <span style={{ fontSize: '11px', fontWeight: 700, color: isSelected ? '#E0E7FF' : badge.color }}>
            {daysLeft <= 7 ? 'Start now!' : daysLeft <= 30 ? 'Plan soon' : 'Start early'}
          </span>
        </div>
        <div style={{ height: '5px', borderRadius: '99px', background: isSelected ? 'rgba(255,255,255,0.1)' : '#F1F5F9', overflow: 'hidden' }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            style={{
              height: '100%', borderRadius: '99px',
              background: isSelected
                ? 'linear-gradient(90deg, #4A7BFF, #8BAFFF)'
                : `linear-gradient(90deg, ${badge.barColor}, ${badge.barColor}aa)`,
            }} />
        </div>
        <div style={{ fontSize: '11px', color: isSelected ? 'rgba(255,255,255,0.5)' : '#94A3B8', marginTop: '4px', fontWeight: 500 }}>
          {daysLeft} days left
        </div>
      </div>

      {/* Suggested products */}
      {suggestedProducts.length > 0 && (
        <div style={{ marginBottom: '18px', position: 'relative', zIndex: 10, flex: 1 }}>
          <div style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px',
            color: isSelected ? '#818CF8' : '#94A3B8', marginBottom: '8px',
            display: 'flex', alignItems: 'center', gap: '5px' }}>
            <ShoppingBag size={12} /> Top Products
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {suggestedProducts.slice(0, 3).map((p, i) => (
              <span key={i} style={{
                fontSize: '11px', padding: '5px 10px', borderRadius: '8px', fontWeight: 600,
                background: isSelected ? 'rgba(255,255,255,0.1)' : 'white',
                color: isSelected ? 'white' : '#475569',
                border: isSelected ? '1px solid rgba(255,255,255,0.2)' : '1px solid #E2E8F0',
              }}>{p}</span>
            ))}
          </div>
        </div>
      )}

      {/* CTA Button */}
      <motion.div
        whileHover={isSelected ? {} : { background: 'linear-gradient(135deg, #EFF6FF, #DBEAFE)' }}
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
          padding: '11px 0', borderRadius: '13px', fontSize: '13px', fontWeight: 700,
          background: isSelected ? '#4A7BFF' : '#F8FAFC',
          color: isSelected ? 'white' : '#2563EB',
          marginTop: 'auto', position: 'relative', zIndex: 10,
          border: isSelected ? 'none' : '1px solid #E2E8F0',
          boxShadow: isSelected ? '0 8px 20px rgba(74,123,255,0.4)' : 'none',
          transition: 'all 0.2s', overflow: 'hidden'
        }}
      >
        <Zap size={14} style={isSelected ? { fill: 'white' } : {}} />
        {isSelected ? 'Selected — Generate AI Plan' : 'Generate AI Plan'}
      </motion.div>
    </motion.div>
  );
};

export default FestivalCard;
