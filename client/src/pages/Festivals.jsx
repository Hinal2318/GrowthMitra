import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ShoppingCart, Tag, Hash, Zap, Check, Copy, Lightbulb, PartyPopper, Calendar, Send, RotateCcw, MessageSquare } from 'lucide-react';
import { fetchFestivals } from '../store/slices/festivalSlice';
import { generateFestivalStrategy, setSelectedFestival, clearAiResults, setFestivalResult } from '../store/slices/aiSlice';
import FestivalCard from '../components/FestivalCard';
import { toast } from 'react-hot-toast';
import api from '../services/api';

const Festivals = () => {
  const dispatch = useDispatch();
  const { festivals, isLoading: festivalsLoading } = useSelector((state) => state.festivals);
  const { festivalResult, selectedFestival, isLoading: aiLoading, error: aiError } = useSelector((state) => state.ai);
  const [copied, setCopied] = useState(false);
  const [copiedHash, setCopiedHash] = useState(null);
  const [history, setHistory] = useState([]);
  const [isPlanned, setIsPlanned] = useState(false);
  const [isPlanning, setIsPlanning] = useState(false);
  const [plannedFestivals, setPlannedFestivals] = useState(new Set());

  useEffect(() => {
    dispatch(fetchFestivals());
    api.get('/api/ai/history').then(res => {
      setHistory(res.data);
      const planned = new Set(
        res.data.filter(h => h.type === 'festival' && h.input?.isPlanned).map(h => h.input?.festivalName)
      );
      setPlannedFestivals(planned);
    }).catch(console.error);
    return () => { dispatch(clearAiResults()); };
  }, [dispatch]);

  useEffect(() => { if (aiError) toast.error(aiError); }, [aiError]);

  const handleFestivalClick = (festival) => {
    if (selectedFestival?.name === festival.name) {
      dispatch(setSelectedFestival(null));
    } else {
      dispatch(setSelectedFestival(festival));
      const existing = history.find(h => h.type === 'festival' && h.input?.festivalName === festival.name);
      if (existing) {
        try {
          const parsed = JSON.parse(existing.output);
          dispatch(setFestivalResult({ festival: festival.name, _id: existing._id, ...parsed }));
          toast.success('Loaded saved strategy from history', { icon: '⚡' });
        } catch (e) { console.error(e); }
      }
    }
  };

  useEffect(() => {
    if (festivalResult) setIsPlanned(festivalResult.isPlanned || false);
  }, [festivalResult]);

  const handleGenerate = () => {
    if (!selectedFestival) return;
    dispatch(generateFestivalStrategy({ festivalName: selectedFestival.name }));
  };

  const handleCopyCaption = () => {
    navigator.clipboard.writeText(festivalResult.caption);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast.success('Caption copied!');
  };

  const handleCopyHash = (h) => {
    navigator.clipboard.writeText(h);
    setCopiedHash(h);
    setTimeout(() => setCopiedHash(null), 1500);
    toast.success(`Copied ${h}`);
  };

  const handleCopyAll = () => {
    if (!festivalResult) return;
    const text =
      `🛍 Products:\n${(festivalResult.products || []).map((p, i) => `${i+1}. ${p}`).join('\n')}\n\n` +
      `🎁 Offer: ${festivalResult.offer}\n\n` +
      `📝 Caption:\n${festivalResult.caption}\n\n` +
      `#️⃣ Hashtags: ${(festivalResult.hashtags || []).join(' ')}\n\n` +
      `💡 Tips:\n${(festivalResult.tips || []).map((t, i) => `${i+1}. ${t}`).join('\n')}`;
    navigator.clipboard.writeText(text);
    toast.success('Full strategy copied!');
  };

  const handleShareWhatsApp = () => {
    if (!festivalResult) return;
    const text = `*${festivalResult.festival} Strategy*\n\n*Offer:* ${festivalResult.offer}\n\n*Caption:*\n${festivalResult.caption}\n\n${(festivalResult.hashtags || []).join(' ')}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handlePlanFestival = async () => {
    if (!festivalResult?._id) return;
    try {
      setIsPlanning(true);
      await api.put(`/api/ai/plan-festival/${festivalResult._id}`);
      setIsPlanned(true);
      setPlannedFestivals(prev => new Set([...prev, festivalResult.festival]));
      toast.success('Festival saved to your Calendar Heatmap!');
    } catch (err) {
      toast.error('Failed to save to calendar');
    } finally {
      setIsPlanning(false);
    }
  };

  return (
    <div className="page-pad" style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>

      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <div style={{ fontSize: '26px', fontWeight: 700, color: '#1E293B' }}>Festival Opportunities</div>
        <p style={{ fontSize: '14px', color: '#94A3B8', marginTop: '4px' }}>Click a festival card to generate an AI marketing plan</p>
      </motion.div>

      {/* Fix 1: Cards first, always above the fold */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div style={{ fontSize: '17px', fontWeight: 700, color: '#1E293B' }}>Upcoming Festivals</div>
          {selectedFestival && (
            <span style={{ fontSize: '12px', padding: '5px 14px', borderRadius: '99px', background: '#EFF6FF', color: '#2563EB', fontWeight: 700 }}>
              ✓ Selected: {selectedFestival.name}
            </span>
          )}
        </div>

        {festivalsLoading ? (
          <div className="festival-cards-grid">
            {[...Array(4)].map((_, i) => (
              <div key={i} style={{ height: '280px', borderRadius: '24px', background: '#F1F5F9', animation: 'pulse 1.5s infinite' }} />
            ))}
          </div>
        ) : festivals.length > 0 ? (
          <div className="festival-cards-grid">
            {festivals.map((f, i) => (
              <FestivalCard
                key={f._id || i}
                name={f.name}
                daysLeft={f.daysLeft}
                category={f.category || f.region}
                suggestedProducts={f.suggestedProducts || []}
                isSelected={selectedFestival?.name === f.name}
                isPlanned={plannedFestivals.has(f.name)}
                onClick={() => handleFestivalClick(f)}
              />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '40px', background: 'white', borderRadius: '20px', border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ background: '#EFF6FF', borderRadius: '50%', padding: '16px', marginBottom: '16px' }}>
              <PartyPopper size={32} color="#2563EB" />
            </div>
            <div style={{ fontSize: '18px', fontWeight: 600, color: '#1E293B', marginBottom: '8px' }}>No festivals found</div>
            <p style={{ color: '#64748B' }}>No upcoming festivals found. Run the seed script to add festivals.</p>
          </div>
        )}
      </motion.div>

      {/* Generate banner — appears after card grid */}
      <AnimatePresence>
        {selectedFestival && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            <div className="festival-generate-banner">
              <div>
                <div style={{ fontSize: '18px', fontWeight: 700, color: 'white', marginBottom: '4px' }}>
                  Generate AI Strategy for {selectedFestival.name}
                </div>
                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)' }}>
                  GrowthMitra-powered product recs, captions, hashtags & offers
                </p>
              </div>
              <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                onClick={handleGenerate} disabled={aiLoading}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  padding: '11px 22px', borderRadius: '12px', border: 'none', cursor: aiLoading ? 'not-allowed' : 'pointer',
                  fontWeight: 700, fontSize: '14px', color: 'white',
                  background: aiLoading ? 'rgba(255,255,255,0.2)' : 'linear-gradient(135deg, #2563EB, #7C3AED)',
                  boxShadow: '0 4px 15px rgba(37,99,235,0.4)',
                }}>
                {aiLoading ? (
                  <><svg style={{ animation: 'spin 1s linear infinite', width: '16px', height: '16px' }} fill="none" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="3" strokeDasharray="31.4" strokeDashoffset="10" />
                  </svg> GrowthMitra is generating...</>
                ) : (
                  <><Sparkles size={15} /> Generate Strategy</>
                )}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* AI Strategy Result */}
      <AnimatePresence>
        {festivalResult && !aiLoading && (
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>

            {/* Fix 4: Output header with Copy + Share + Save buttons */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '12px', background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Sparkles size={18} style={{ color: '#2563EB' }} />
                </div>
                <div style={{ fontSize: '18px', fontWeight: 700, color: '#1E293B' }}>
                  AI Strategy — {festivalResult.festival}
                </div>
                <span style={{ fontSize: '12px', padding: '3px 10px', borderRadius: '99px', background: '#F0FDF4', color: '#16A34A', fontWeight: 700 }}>
                  ✓ Generated by GrowthMitra
                </span>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                {/* Copy All */}
                <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                  onClick={handleCopyAll}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '6px',
                    padding: '8px 14px', borderRadius: '10px', border: '1.5px solid #E2E8F0',
                    cursor: 'pointer', fontWeight: 700, fontSize: '12px', background: 'white', color: '#475569'
                  }}>
                  <Copy size={13} /> ⎘ Copy All
                </motion.button>

                {/* WhatsApp Share */}
                <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                  onClick={handleShareWhatsApp}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '6px',
                    padding: '8px 14px', borderRadius: '10px', border: 'none',
                    cursor: 'pointer', fontWeight: 700, fontSize: '12px',
                    background: '#25D366', color: 'white', boxShadow: '0 2px 8px rgba(37,211,102,0.25)'
                  }}>
                  <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                  </svg>
                  Share
                </motion.button>
              </div>
            </div>

            <div className="festival-result-grid">

              {/* Products */}
              <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                  <ShoppingCart size={16} style={{ color: '#F97316' }} />
                  <div style={{ fontSize: '14px', fontWeight: 700, color: '#1E293B' }}>Recommended Products</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {(festivalResult.products || []).map((p, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 14px', borderRadius: '10px', background: '#F8FAFC' }}>
                      <span style={{ width: '22px', height: '22px', borderRadius: '6px', background: '#FFF7ED', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700, color: '#F97316', flexShrink: 0 }}>{i + 1}</span>
                      <span style={{ fontSize: '13px', color: '#1E293B', fontWeight: 500 }}>{p}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Offer + Hashtags — click-to-copy hashtags */}
              <div style={{ background: 'linear-gradient(135deg, #FFF7ED, #FFFBF5)', border: '1.5px solid #FED7AA', borderRadius: '16px', padding: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                  <Tag size={16} style={{ color: '#F97316' }} />
                  <div style={{ fontSize: '14px', fontWeight: 700, color: '#1E293B' }}>Recommended Offer</div>
                </div>
                <div style={{ fontSize: '17px', fontWeight: 700, color: '#F97316', marginBottom: '16px', lineHeight: 1.3 }}>
                  {festivalResult.offer || '—'}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                  <Hash size={14} style={{ color: '#2563EB' }} />
                  <div style={{ fontSize: '12px', fontWeight: 700, color: '#1E293B' }}>Hashtags — click any to copy</div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {(festivalResult.hashtags || []).map((h, i) => (
                    <motion.span key={i} whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }}
                      onClick={() => handleCopyHash(h)}
                      style={{
                        cursor: 'pointer', fontSize: '12px', padding: '4px 11px', borderRadius: '99px',
                        background: copiedHash === h ? '#F0FDF4' : '#EFF6FF',
                        color: copiedHash === h ? '#16A34A' : '#2563EB',
                        border: `1px solid ${copiedHash === h ? '#BBF7D0' : '#DBEAFE'}`,
                        fontWeight: 600, transition: 'all 0.15s',
                        display: 'flex', alignItems: 'center', gap: '4px'
                      }}>
                      {copiedHash === h ? <Check size={10} /> : <Copy size={10} />}
                      {h}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Caption */}
              <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Zap size={16} style={{ color: '#7C3AED' }} />
                    <div style={{ fontSize: '14px', fontWeight: 700, color: '#1E293B' }}>Social Media Caption</div>
                  </div>
                  <motion.button whileHover={{ scale: 1.05 }} onClick={handleCopyCaption}
                    style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', fontWeight: 600, padding: '5px 12px', borderRadius: '8px', border: 'none', cursor: 'pointer',
                      background: copied ? '#F0FDF4' : '#F1F5F9', color: copied ? '#16A34A' : '#64748B' }}>
                    {copied ? <Check size={11} style={{ color: '#16A34A' }} /> : <Copy size={11} />}
                    {copied ? 'Copied!' : 'Copy'}
                  </motion.button>
                </div>
                <div style={{ fontSize: '14px', color: '#334155', lineHeight: '1.7', padding: '12px', borderRadius: '10px', background: '#F8FAFC' }}>
                  {festivalResult.caption || '—'}
                </div>
              </div>

              {/* Tips */}
              <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                  <Lightbulb size={16} style={{ color: '#F97316' }} />
                  <div style={{ fontSize: '14px', fontWeight: 700, color: '#1E293B' }}>Strategy Tips</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {(festivalResult.tips || []).map((tip, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                      <span style={{ width: '22px', height: '22px', borderRadius: '6px', background: '#F0FDF4', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700, color: '#16A34A', flexShrink: 0, marginTop: '1px' }}>{i + 1}</span>
                      <span style={{ fontSize: '13px', color: '#475569', lineHeight: '1.5' }}>{tip}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Fix 4: Action buttons row — Regenerate + Save + WhatsApp */}
            <div className="festival-action-row">
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                onClick={handleGenerate}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 24px', borderRadius: '12px', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: '14px', color: '#2563EB', background: '#EFF6FF', flex: 1, justifyContent: 'center' }}>
                <RotateCcw size={15} /> Regenerate Plan
              </motion.button>

              <motion.button whileHover={!isPlanned ? { scale: 1.02 } : {}} whileTap={!isPlanned ? { scale: 0.97 } : {}}
                onClick={handlePlanFestival}
                disabled={isPlanned || isPlanning || !festivalResult?._id}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 24px', borderRadius: '12px', border: 'none',
                  cursor: (isPlanned || isPlanning || !festivalResult?._id) ? 'default' : 'pointer',
                  fontWeight: 700, fontSize: '14px', color: isPlanned ? '#16A34A' : 'white',
                  background: isPlanned ? '#F0FDF4' : 'linear-gradient(135deg, #10B981, #059669)',
                  boxShadow: isPlanned ? 'none' : '0 4px 15px rgba(16,185,129,0.3)',
                  flex: 1, justifyContent: 'center', transition: 'all 0.2s'
                }}>
                {isPlanning ? (
                  <><svg style={{ animation: 'spin 1s linear infinite', width: '15px', height: '15px' }} fill="none" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="3" strokeDasharray="31.4" strokeDashoffset="10" />
                  </svg> Saving...</>
                ) : isPlanned ? (
                  <><Check size={15} /> Saved to Calendar</>
                ) : (
                  <><Calendar size={15} /> Save to Calendar</>
                )}
              </motion.button>

              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                onClick={handleShareWhatsApp}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 24px', borderRadius: '12px', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: '14px', color: 'white', background: '#25D366', flex: 1, justifyContent: 'center', boxShadow: '0 4px 15px rgba(37,211,102,0.25)' }}>
                <MessageSquare size={15} /> Send WhatsApp
              </motion.button>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Festivals;
