import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, Hash, Lightbulb, Tag, Sparkles, Image, Zap } from 'lucide-react';
import { fetchFestivals } from '../store/slices/festivalSlice';
import { generateMarketing, clearAiResults, setMarketingResult } from '../store/slices/aiSlice';
import MarketingForm from '../components/MarketingForm';
import PosterPreview from '../components/PosterPreview';
import { toast } from 'react-hot-toast';
import { useLocation } from 'react-router-dom';
import api from '../services/api';

const CopyButton = ({ text }) => {
  const [copied, setCopied] = useState(false);
  const handle = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast.success('Copied!');
  };
  return (
    <motion.button whileHover={{ scale: 1.05 }} onClick={handle}
      style={{
        display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px', fontWeight: 700,
        padding: '4px 12px', borderRadius: '8px', border: 'none', cursor: 'pointer',
        background: '#F1F5F9', color: '#64748B',
      }}>
      {copied ? <Check size={11} style={{ color: '#16A34A' }} /> : <Copy size={11} />}
      {copied ? 'Copied!' : 'Copy'}
    </motion.button>
  );
};

const MarketingTools = () => {
  const dispatch = useDispatch();
  const { marketingResult, isLoading, error } = useSelector((state) => state.ai);
  const { user } = useSelector((state) => state.auth);
  const [lastForm, setLastForm] = useState(null);
  const [posterSize, setPosterSize] = useState('instagram');
  const [history, setHistory] = useState([]);

  const location = useLocation();

  useEffect(() => {
    dispatch(fetchFestivals());
    api.get('/api/ai/history').then(res => setHistory(res.data)).catch(() => {});
    if (location.state?.historyItem) {
      try {
        const item = location.state.historyItem;
        dispatch(setMarketingResult(JSON.parse(item.output)));
        if (item.input) setLastForm(item.input);
      } catch (e) { console.error(e); }
    }
    return () => { dispatch(clearAiResults()); };
  }, [dispatch, location.state]);

  useEffect(() => {
    if (error) toast.error(error);
  }, [error]);

  const handleSubmit = (formData) => {
    setLastForm(formData);
    dispatch(generateMarketing(formData));
  };

  return (
    <div className="page-pad" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>

      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <div style={{ fontSize: '26px', fontWeight: 700, color: '#1E293B' }}>Marketing Tools</div>
        <p style={{ fontSize: '15px', color: '#94A3B8', marginTop: '6px' }}>Generate AI-powered captions, hashtags, tips & posters for your business</p>
      </motion.div>

      {/* Main 2-col layout */}
      <div className="form-output-grid-wide">

        {/* LEFT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Form Panel */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
            style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Zap size={22} style={{ color: '#2563EB' }} />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 700, color: '#1E293B' }}>Content Generator</div>
              <div style={{ fontSize: '13px', color: '#94A3B8' }}>Powered by GrowthMitra AI</div>
            </div>
          </div>
          <MarketingForm onSubmit={handleSubmit} isLoading={isLoading} />
        </motion.div>

        {/* Saved Captions History */}
        {history.filter(h => h.type === 'marketing').length > 0 && (
          <details style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', padding: '24px', cursor: 'pointer' }}>
            <summary style={{ fontSize: '16px', fontWeight: 700, color: '#1E293B', outline: 'none', listStyle: 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
               <span>Recent generations</span>
               <span style={{ fontSize: '13px', color: '#2563EB', fontWeight: 600 }}>View all ▼</span>
            </summary>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px', cursor: 'default' }}>
              {history.filter(h => h.type === 'marketing').slice(0, 3).map((item, i) => {
                const parsed = JSON.parse(item.output);
                
                const diffMs = new Date() - new Date(item.createdAt);
                const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));
                let timeAgo = 'Just now';
                if (diffHrs > 24) timeAgo = 'Yesterday';
                else if (diffHrs > 0) timeAgo = `${diffHrs}h ago`;
                else if (diffMs > 60000) timeAgo = `${Math.floor(diffMs / 60000)}m ago`;

                const title = [item.input?.product, item.input?.festival, item.input?.targetAudience, item.input?.language].filter(Boolean).join(' · ');

                return (
                  <div key={i} style={{ background: '#F8FAFC', padding: '16px', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <div style={{ fontSize: '13px', color: '#1E293B', fontWeight: 600 }}>
                        {title}
                      </div>
                      <div style={{ fontSize: '12px', color: '#94A3B8' }}>{timeAgo}</div>
                    </div>
                    <div style={{ fontSize: '12px', color: '#64748B', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', marginBottom: '12px' }}>
                      {parsed.caption}
                    </div>
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        dispatch(setMarketingResult(parsed));
                        setLastForm(item.input);
                        toast.success('Loaded saved caption!');
                      }}
                      style={{
                        padding: '6px 12px', borderRadius: '8px', border: 'none', cursor: 'pointer',
                        background: '#EFF6FF', color: '#2563EB', fontSize: '12px', fontWeight: 700
                      }}>
                      Use again
                    </motion.button>
                  </div>
                );
              })}
            </div>
          </details>
        )}
      </div>

      {/* RIGHT: Output Panel */}
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
        style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

          {/* Empty / Loading State */}
          {!marketingResult && (
            <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', padding: '60px 24px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '340px' }}>
              {isLoading ? (
                <div>
                  <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                    <Sparkles size={24} style={{ color: '#2563EB', animation: 'pulse 1.5s infinite' }} />
                  </div>
                  <div style={{ fontSize: '18px', fontWeight: 700, color: '#1E293B', marginBottom: '8px' }}>GrowthMitra is creating your content...</div>
                  <p style={{ fontSize: '15px', color: '#94A3B8' }}>Crafting personalized caption, hashtags, tips & offer</p>
                  <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {[95, 80, 90, 70].map((w, i) => (
                      <div key={i} style={{ height: '14px', borderRadius: '7px', background: '#F1F5F9', animation: 'pulse 1.5s infinite', width: `${w}%`, margin: '0 auto' }} />
                    ))}
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ background: '#EFF6FF', borderRadius: '20px', padding: '20px', marginBottom: '20px', display: 'inline-flex' }}>
                    <Sparkles size={40} style={{ color: '#2563EB' }} />
                  </div>
                  <div style={{ fontSize: '20px', fontWeight: 700, color: '#1E293B', marginBottom: '8px' }}>Fill the form and hit Generate</div>
                  <p style={{ fontSize: '15px', color: '#94A3B8' }}>Your AI-generated caption, hashtags, marketing tips, and poster will appear here</p>
                </div>
              )}
            </div>
          )}

          {/* Result Cards */}
          <AnimatePresence>
            {marketingResult && !isLoading && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

                {/* Success badge */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#F0FDF4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Sparkles size={16} style={{ color: '#16A34A' }} />
                  </div>
                  <div style={{ fontSize: '16px', fontWeight: 700, color: '#1E293B' }}>Content Generated</div>
                  <span style={{ fontSize: '13px', padding: '4px 12px', borderRadius: '99px', background: '#F0FDF4', color: '#16A34A', fontWeight: 700 }}>✓ GrowthMitra AI</span>
                </div>

                {/* Caption */}
                <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Zap size={18} style={{ color: '#7C3AED' }} />
                      <div style={{ fontSize: '15px', fontWeight: 700, color: '#1E293B' }}>Caption</div>
                    </div>
                    <CopyButton text={marketingResult.caption} />
                  </div>
                  <div style={{ fontSize: '16px', color: '#334155', lineHeight: '1.7', background: '#F8FAFC', borderRadius: '12px', padding: '16px' }}>
                    {marketingResult.caption}
                  </div>
                </div>

                {/* Hashtags + Discount Row */}
                <div className="marketing-2col">
                  {/* Hashtags */}
                  <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Hash size={18} style={{ color: '#2563EB' }} />
                        <div style={{ fontSize: '15px', fontWeight: 700, color: '#1E293B' }}>Hashtags</div>
                      </div>
                      <CopyButton text={marketingResult.hashtags?.join(' ')} />
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {(marketingResult.hashtags || []).map((h, i) => (
                        <motion.span key={i} whileHover={{ scale: 1.05 }} onClick={() => { navigator.clipboard.writeText(h); toast.success(`Copied ${h}`); }} style={{ cursor: 'pointer', fontSize: '14px', padding: '6px 14px', borderRadius: '99px', background: '#EFF6FF', color: '#2563EB', fontWeight: 600 }}>{h} ⎘</motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Discount */}
                  <div style={{ background: 'linear-gradient(135deg, #FFF7ED, #FFFBF5)', border: '1.5px solid #FED7AA', borderRadius: '16px', padding: '24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                      <Tag size={18} style={{ color: '#F97316' }} />
                      <div style={{ fontSize: '15px', fontWeight: 700, color: '#1E293B' }}>AI Offer Suggestion</div>
                    </div>
                    <div style={{ fontSize: '16px', fontWeight: 700, color: '#F97316', lineHeight: 1.4 }}>
                      {marketingResult.discount_suggestion || '—'}
                    </div>
                  </div>
                </div>

                {/* Tips */}
                <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                    <Lightbulb size={18} style={{ color: '#F97316' }} />
                    <div style={{ fontSize: '15px', fontWeight: 700, color: '#1E293B' }}>Marketing Tips</div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {(marketingResult.tips || []).map((tip, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                        <span style={{ width: '26px', height: '26px', borderRadius: '6px', background: '#F0FDF4', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: 700, color: '#16A34A', flexShrink: 0, marginTop: '2px' }}>
                          {i + 1}
                        </span>
                        <span style={{ fontSize: '15px', color: '#475569', lineHeight: '1.6' }}>{tip}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Poster Preview */}
                <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Image size={16} style={{ color: '#2563EB' }} />
                      <div style={{ fontSize: '14px', fontWeight: 700, color: '#1E293B' }}>Marketing Poster</div>
                    </div>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      {[
                        { key: 'instagram', label: '1:1 Instagram' },
                        { key: 'story',     label: '9:16 Story' },
                        { key: 'feed',      label: '4:5 Feed' },
                      ].map(({ key, label }) => (
                        <button key={key} onClick={() => setPosterSize(key)}
                          style={{
                            padding: '4px 12px', borderRadius: '8px', fontSize: '11px', fontWeight: 700,
                            border: 'none', cursor: 'pointer', transition: 'all 0.15s',
                            background: posterSize === key ? '#1E293B' : '#F1F5F9',
                            color: posterSize === key ? 'white' : '#64748B',
                          }}>
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <PosterPreview
                    caption={marketingResult.caption}
                    festivalName={lastForm?.festival}
                    product={lastForm?.product}
                    offer={lastForm?.offer}
                    discount_suggestion={marketingResult.discount_suggestion}
                    size={posterSize}
                    shopName={user?.shopName}
                    whatsappNumber={user?.whatsappNumber}
                  />
                </div>

              </motion.div>
            )}
          </AnimatePresence>

        </motion.div>
      </div>
    </div>
  );
};

export default MarketingTools;
