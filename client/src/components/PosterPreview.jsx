import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';

/* ─────────────────────────────────────────────
   THEME CONFIGS
───────────────────────────────────────────── */
const THEMES = {
  diwali: {
    bg: 'linear-gradient(145deg, #1a0533 0%, #2D1B69 40%, #3b1f7a 100%)',
    accent: '#FBBF24', badgeBg: 'rgba(251,191,36,0.18)', badgeText: '#FBBF24',
    badgeLabel: '✦ DIWALI SPECIAL', offerBg: '#FBBF24', offerText: '#1a0533',
    ctaBg: 'rgba(255,255,255,0.12)', decorations: 'diwali',
  },
  holi: {
    bg: 'linear-gradient(145deg, #6b21a8 0%, #9333ea 45%, #db2777 100%)',
    accent: '#FCD34D', badgeBg: 'rgba(252,211,77,0.18)', badgeText: '#FCD34D',
    badgeLabel: '🌈 HOLI SPECIAL', offerBg: '#FCD34D', offerText: '#6b21a8',
    ctaBg: 'rgba(255,255,255,0.12)', decorations: 'holi',
  },
  onam: {
    bg: 'linear-gradient(145deg, #064e3b 0%, #065f46 50%, #047857 100%)',
    accent: '#FCD34D', badgeBg: 'rgba(252,211,77,0.18)', badgeText: '#FCD34D',
    badgeLabel: '🌸 ONAM SPECIAL', offerBg: '#FCD34D', offerText: '#064e3b',
    ctaBg: 'rgba(255,255,255,0.12)', decorations: 'onam',
  },
  navratri: {
    bg: 'linear-gradient(145deg, #7c2d12 0%, #c2410c 50%, #ea580c 100%)',
    accent: '#FBBF24', badgeBg: 'rgba(251,191,36,0.18)', badgeText: '#FBBF24',
    badgeLabel: '💃 NAVRATRI SPECIAL', offerBg: '#FBBF24', offerText: '#7c2d12',
    ctaBg: 'rgba(255,255,255,0.12)', decorations: 'navratri',
  },
  eid: {
    bg: 'linear-gradient(145deg, #064e3b 0%, #065f46 50%, #10b981 100%)',
    accent: '#6EE7B7', badgeBg: 'rgba(110,231,183,0.18)', badgeText: '#6EE7B7',
    badgeLabel: '☪ EID MUBARAK', offerBg: '#6EE7B7', offerText: '#064e3b',
    ctaBg: 'rgba(255,255,255,0.12)', decorations: 'default',
  },
  christmas: {
    bg: 'linear-gradient(145deg, #14532d 0%, #15803d 50%, #dc2626 100%)',
    accent: '#FCD34D', badgeBg: 'rgba(252,211,77,0.18)', badgeText: '#FCD34D',
    badgeLabel: '🎄 CHRISTMAS SPECIAL', offerBg: '#FCD34D', offerText: '#14532d',
    ctaBg: 'rgba(255,255,255,0.12)', decorations: 'default',
  },
  default: {
    bg: 'linear-gradient(145deg, #0f172a 0%, #1e293b 60%, #0f172a 100%)',
    accent: '#60A5FA', badgeBg: 'rgba(96,165,250,0.18)', badgeText: '#60A5FA',
    badgeLabel: '⚡ SPECIAL OFFER', offerBg: '#60A5FA', offerText: '#0f172a',
    ctaBg: 'rgba(255,255,255,0.12)', decorations: 'default',
  },
};

const getTheme = (festivalName) => {
  if (!festivalName) return THEMES.default;
  const n = festivalName.toLowerCase();
  if (n.includes('diwali') || n.includes('deepawali')) return THEMES.diwali;
  if (n.includes('holi')) return THEMES.holi;
  if (n.includes('onam')) return THEMES.onam;
  if (n.includes('navratri') || n.includes('navaratri')) return THEMES.navratri;
  if (n.includes('eid') || n.includes('ramadan')) return THEMES.eid;
  if (n.includes('christmas') || n.includes('xmas')) return THEMES.christmas;
  return THEMES.default;
};

/* ─────────────────────────────────────────────
   DECORATIVE SVG LAYERS
───────────────────────────────────────────── */
const DecoLayer = ({ type, accent: a }) => {
  if (type === 'diwali') return (
    <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} viewBox="0 0 360 360" preserveAspectRatio="xMidYMid slice">
      <circle cx="320" cy="40" r="90" fill="none" stroke={a} strokeWidth="0.8" opacity="0.25" />
      <circle cx="320" cy="40" r="70" fill="none" stroke={a} strokeWidth="0.5" opacity="0.18" />
      <circle cx="320" cy="40" r="50" fill="none" stroke={a} strokeWidth="0.4" opacity="0.12" />
      <circle cx="320" cy="30" r="60" fill={a} opacity="0.07" />
      <circle cx="-20" cy="340" r="100" fill="none" stroke={a} strokeWidth="0.8" opacity="0.2" />
      <circle cx="-20" cy="340" r="70" fill={a} opacity="0.06" />
      {[[60,30],[290,120],[40,200],[310,270],[180,15],[130,340]].map(([x,y],i) => (
        <polygon key={i} points={`${x},${y-6} ${x+1.5},${y-1.5} ${x+6},${y-1.5} ${x+2.5},${y+2} ${x+4},${y+7} ${x},${y+3.5} ${x-4},${y+7} ${x-2.5},${y+2} ${x-6},${y-1.5} ${x-1.5},${y-1.5}`} fill={a} opacity="0.55" />
      ))}
      {[[20,100],[340,160],[170,345],[55,280]].map(([x,y],i) => <circle key={i} cx={x} cy={y} r="3" fill={a} opacity="0.35" />)}
    </svg>
  );
  if (type === 'holi') return (
    <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} viewBox="0 0 360 360" preserveAspectRatio="xMidYMid slice">
      <circle cx="310" cy="50" r="80" fill="#f472b6" opacity="0.15" />
      <circle cx="50" cy="310" r="100" fill="#34d399" opacity="0.12" />
      <circle cx="180" cy="20" r="50" fill="#fbbf24" opacity="0.1" />
      <circle cx="300" cy="300" r="60" fill="#60a5fa" opacity="0.12" />
      <circle cx="50" cy="60" r="40" fill="#a78bfa" opacity="0.18" />
      {[[90,40,8],[200,60,5],[320,140,6],[30,200,4],[260,320,7],[120,300,5]].map(([x,y,r],i) => <circle key={i} cx={x} cy={y} r={r} fill="white" opacity="0.18" />)}
    </svg>
  );
  if (type === 'onam') return (
    <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} viewBox="0 0 360 360" preserveAspectRatio="xMidYMid slice">
      {[0,45,90,135,180,225,270,315].map((angle,i) => {
        const rad = (angle * Math.PI) / 180;
        const cx = 310 + Math.cos(rad) * 45, cy = 50 + Math.sin(rad) * 45;
        return <ellipse key={i} cx={cx} cy={cy} rx="18" ry="10" fill={a} opacity="0.18" transform={`rotate(${angle} ${cx} ${cy})`} />;
      })}
      <circle cx="310" cy="50" r="20" fill={a} opacity="0.22" />
      {[310,325,340].map((y,i) => <path key={i} d={`M0 ${y} Q90 ${y-12} 180 ${y} T360 ${y}`} fill="none" stroke={a} strokeWidth="1" opacity={0.12-i*0.03} />)}
      {[[30,30],[60,300],[180,340],[320,200]].map(([x,y],i) => <circle key={i} cx={x} cy={y} r="4" fill={a} opacity="0.3" />)}
    </svg>
  );
  if (type === 'navratri') return (
    <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} viewBox="0 0 360 360" preserveAspectRatio="xMidYMid slice">
      {[[320,40],[40,40],[310,300],[50,310],[180,15]].map(([x,y],i) => <polygon key={i} points={`${x},${y-18} ${x+12},${y} ${x},${y+18} ${x-12},${y}`} fill="none" stroke={a} strokeWidth="1.2" opacity="0.35" />)}
      <circle cx="310" cy="50" r="80" fill="none" stroke={a} strokeWidth="0.7" strokeDasharray="6 4" opacity="0.25" />
      <circle cx="50" cy="310" r="60" fill="none" stroke={a} strokeWidth="0.7" strokeDasharray="4 4" opacity="0.2" />
      {[[30,150],[330,180],[180,345]].map(([x,y],i) => <circle key={i} cx={x} cy={y} r="3.5" fill={a} opacity="0.4" />)}
    </svg>
  );
  return (
    <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} viewBox="0 0 360 360" preserveAspectRatio="xMidYMid slice">
      <circle cx="320" cy="40" r="100" fill="none" stroke={a} strokeWidth="1" opacity="0.15" />
      <circle cx="320" cy="40" r="70" fill={a} opacity="0.06" />
      <circle cx="-10" cy="360" r="120" fill={a} opacity="0.07" />
      <circle cx="-10" cy="360" r="80" fill="none" stroke={a} strokeWidth="0.8" opacity="0.12" />
      {[[30,60],[300,180],[160,340]].map(([x,y],i) => <circle key={i} cx={x} cy={y} r="3" fill={a} opacity="0.3" />)}
    </svg>
  );
};

/* ─────────────────────────────────────────────
   POSTER CANVAS SIZES  (fixed px — for export)
   DISPLAY SIZES        (what fits in the UI)
───────────────────────────────────────────── */
const SIZES = {
  instagram: { w: 400, h: 400, label: '1:1 Instagram', displayH: 285 },
  story:     { w: 400, h: 711, label: '9:16 Story',    displayH: 360 },
  feed:      { w: 400, h: 500, label: '4:5 Feed',      displayH: 310 },
};

const WA_PATH = "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z";

/* ─────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────── */
const PosterPreview = ({
  caption, festivalName, product, offer,
  discount_suggestion, size: sizeProp = 'instagram',
  shopName, whatsappNumber,
}) => {
  const posterRef = useRef(null);

  const theme = getTheme(festivalName);
  const sz = SIZES[sizeProp] || SIZES.instagram;
  const displayOffer = offer || discount_suggestion;
  const phone = whatsappNumber || '';

  // Scale factor so the poster fits nicely in the UI panel
  const scale = sz.displayH / sz.h;
  const displayW = sz.w * scale;

  // Font correction: 1:1 is the baseline. Other formats are scaled smaller,
  // so we compensate by making canvas font/padding values proportionally larger,
  // so they appear the same visual size in every format.
  const BASE_SCALE = SIZES.instagram.displayH / SIZES.instagram.h; // 285/400 = 0.7125
  const fontMult = BASE_SCALE / scale; // >1 for story/feed, =1 for instagram
  const px = (n) => `${Math.round(n * fontMult)}px`;    // font/spacing helper
  const num = (n) => Math.round(n * fontMult);          // numeric helper (for gap etc.)


  const downloadPoster = async () => {
    const { default: html2canvas } = await import('html2canvas');
    const canvas = await html2canvas(posterRef.current, {
      scale: 3, useCORS: true, backgroundColor: null, logging: false,
    });
    const link = document.createElement('a');
    link.download = `${festivalName || 'poster'}-growthmitra.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const sendWhatsApp = () => {
    const msg = `${festivalName ? festivalName + ' Special' : 'Special Offer'}!\n\n${product ? '🛍 ' + product + '\n' : ''}${displayOffer ? '🎁 ' + displayOffer + '\n' : ''}\n${caption || ''}\n\n_Powered by GrowthMitra AI_`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

      {/* ══════════════ SCALED POSTER WRAPPER ══════════════ */}
      {/*
        3-layer approach:
          1. motion.div  → fade-in animation only (NO scale animate, avoids transform conflict)
          2. outer div   → clips to displayW×displayH with overflow:hidden
          3. inner div   → actual poster canvas, CSS-scaled via transform
      */}
      <motion.div
        key={sizeProp + (festivalName || '')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        style={{ width: `${displayW}px` }}
      >
        <div style={{
          width: `${displayW}px`,
          height: `${sz.displayH}px`,
          position: 'relative',
          overflow: 'hidden',
          borderRadius: '20px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.35)',
        }}>
          {/* Real poster canvas — fixed size, CSS-scaled to fit display area */}
          <div
            ref={posterRef}
            style={{
              width: `${sz.w}px`,
              height: `${sz.h}px`,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
              background: theme.bg,
              borderRadius: '20px',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              padding: `${px(20)} ${px(20)} ${px(14)}`,
              boxSizing: 'border-box',
              fontFamily: "'Poppins', 'Inter', sans-serif",
            }}
          >
          {/* Decorative background SVG */}
          <DecoLayer type={theme.decorations} accent={theme.accent} />

          {/* ── SECTION 1: shop name + badge + product ── */}
          <div style={{ position: 'relative', zIndex: 2, flexShrink: 0 }}>
            <div style={{
              fontSize: px(12), fontWeight: 800, letterSpacing: '2.5px',
              textTransform: 'uppercase', color: 'rgba(255,255,255,0.65)', marginBottom: px(7),
            }}>
              {shopName || 'YOUR SHOP'}
            </div>

            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: px(7),
              background: theme.badgeBg, border: `1px solid ${theme.accent}55`,
              borderRadius: '999px', padding: `${px(4)} ${px(12)}`, marginBottom: px(10),
            }}>
              <div style={{ width: px(7), height: px(7), borderRadius: '50%', background: theme.accent, boxShadow: `0 0 8px ${theme.accent}` }} />
              <span style={{ fontSize: px(11), fontWeight: 800, color: theme.badgeText, letterSpacing: '0.8px' }}>
                {theme.badgeLabel}
              </span>
            </div>

            {product && (
              <div style={{
                fontSize: px(26),
                fontWeight: 800, color: 'white', lineHeight: 1.15,
                textShadow: '0 2px 16px rgba(0,0,0,0.35)', marginBottom: px(2),
              }}>
                {product}
              </div>
            )}
          </div>

          {/* ── SECTION 2 (flex:1): caption ── */}
          <div style={{
            position: 'relative', zIndex: 2,
            flex: 1, minHeight: 0,
            overflow: 'hidden',
            marginTop: px(8),
          }}>
            <div style={{
              fontSize: px(12),
              color: 'rgba(255,255,255,0.80)',
              lineHeight: 1.6,
              height: '100%',
              overflow: 'hidden',
            }}>
              {caption || ''}
            </div>
            {/* Fade-out gradient */}
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              height: px(40),
              background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.6))',
              pointerEvents: 'none',
            }} />
          </div>

          {/* ── SECTION 3: offer + CTA + footer ── */}
          <div style={{
            position: 'relative', zIndex: 2,
            flexShrink: 0,
            display: 'flex', flexDirection: 'column', gap: px(7),
            marginTop: px(10),
          }}>
            {/* Offer pill */}
            {displayOffer && (
              <div style={{
                display: 'flex', alignItems: 'center', gap: px(8),
                background: theme.offerBg, borderRadius: px(10), padding: `${px(8)} ${px(14)}`,
              }}>
                <span style={{ fontSize: px(13) }}>🏷</span>
                <span style={{ fontSize: px(13), fontWeight: 800, color: theme.offerText, letterSpacing: '0.3px' }}>
                  {displayOffer}
                </span>
              </div>
            )}

            {/* WhatsApp CTA */}
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: px(8),
              background: theme.ctaBg, border: '1px solid rgba(255,255,255,0.18)',
              borderRadius: px(10), padding: `${px(8)} ${px(14)}`, backdropFilter: 'blur(6px)',
            }}>
              <svg viewBox="0 0 24 24" width={num(17)} height={num(17)} fill="#25D366">
                <path d={WA_PATH} />
              </svg>
              <span style={{ fontSize: px(13), fontWeight: 700, color: 'white' }}>Order on WhatsApp</span>
            </div>

            {/* Footer */}
            <div style={{ fontSize: px(10), color: 'rgba(255,255,255,0.35)', textAlign: 'center', letterSpacing: '0.4px' }}>
              Powered by GrowthMitra AI{phone ? ` · ${phone}` : ''}
            </div>
          </div>   {/* ← end section 3 */}

          </div>   {/* ← end poster canvas (inner div) */}
        </div>     {/* ← end clipper div */}
      </motion.div> {/* ← end animation wrapper */}


      {/* ══════════════ ACTION BUTTONS (row below poster) ══════════════ */}
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
        <motion.button
          whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
          onClick={downloadPoster}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
            padding: '11px 18px', borderRadius: '12px', border: 'none', cursor: 'pointer',
            fontWeight: 700, fontSize: '13px', background: '#1E293B', color: 'white',
            boxShadow: '0 4px 16px rgba(30,41,59,0.3)', flex: '1 1 140px',
          }}
        >
          <Download size={15} /> Download PNG
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
          onClick={sendWhatsApp}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
            padding: '11px 18px', borderRadius: '12px', border: 'none', cursor: 'pointer',
            fontWeight: 700, fontSize: '13px', background: '#25D366', color: 'white',
            boxShadow: '0 4px 16px rgba(37,211,102,0.3)', flex: '1 1 140px',
          }}
        >
          <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
            <path d={WA_PATH} />
          </svg>
          Send via WhatsApp
        </motion.button>

        <div style={{ fontSize: '11px', color: '#94A3B8', lineHeight: 1.5, whiteSpace: 'nowrap' }}>
          High-res export · Instagram &amp; WhatsApp
        </div>
      </div>
    </div>
  );
};

export default PosterPreview;
