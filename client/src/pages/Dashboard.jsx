import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchFestivals } from '../store/slices/festivalSlice';
import api from '../services/api';
import { motion } from 'framer-motion';
import { Calendar, Target, Edit3, TrendingUp, ArrowRight, Sparkles, Clock, ChevronRight, Lightbulb, PartyPopper, Gift, Flame, Plus, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } }
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }
};

const StatCard = ({ icon, iconBg, iconColor, title, value, sub, subColor }) => (
  <motion.div variants={itemVariants}
    whileHover={{ y: -4, boxShadow: '0 12px 30px rgba(0,0,0,0.09)' }}
    className="p-6 rounded-2xl transition-all duration-300 cursor-default"
    style={{ background: 'white', border: '1px solid #E2E8F0' }}>
    <div className="flex items-center justify-between mb-4">
      <p className="text-sm font-medium" style={{ color: '#64748B' }}>{title}</p>
      <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: iconBg }}>
        <span style={{ color: iconColor }}>{icon}</span>
      </div>
    </div>
    <p className="text-3xl font-bold mb-1" style={{ color: '#1E293B' }}>{value}</p>
    {sub && <p className="text-xs font-medium flex items-center gap-1" style={{ color: subColor || '#64748B' }}>{sub}</p>}
  </motion.div>
);

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { festivals, isLoading } = useSelector((state) => state.festivals);
  const { user } = useSelector((state) => state.auth);
  const [history, setHistory] = useState([]);
  const [counts, setCounts] = useState({ strategies: 0, marketing: 0, festivals: 0 });
  const [uniqueFestivals, setUniqueFestivals] = useState(0);
  const [isHistoryLoading, setIsHistoryLoading] = useState(true);

  useEffect(() => {
    dispatch(fetchFestivals());
    api.get('/api/ai/insights')
      .then(res => {
        setHistory(res.data.recentActivity || []);
        setCounts(res.data.actionsByType || { strategies: 0, marketing: 0, festivals: 0 });
        setUniqueFestivals(res.data.festivalsCovered?.length || 0);
      })
      .catch(() => {})
      .finally(() => setIsHistoryLoading(false));
  }, [dispatch]);

  const nearestFestival = festivals?.[0] || null;

  const TYPE_COLORS = {
    strategy:  { bg: '#EFF6FF', color: '#2563EB' },
    marketing: { bg: '#FFF7ED', color: '#F97316' },
    festival:  { bg: '#F0FDF4', color: '#16A34A' },
    poster:    { bg: '#FFF7ED', color: '#F97316' }, // legacy
  };

  const profileComplete = user?.shopName && user?.whatsappNumber ? 15 : 0;
  const score = ((counts.strategies || 0) * 8) + ((counts.marketing || 0) * 6) + (uniqueFestivals * 5) + profileComplete;
  const growthScore = Math.min(score, 100);

  const handleHistoryClick = (item) => {
    if (item.type === 'strategy') {
      navigate('/strategy', { state: { historyItem: item } });
    } else if (item.type === 'marketing' || item.type === 'poster') {
      navigate('/marketing', { state: { historyItem: item } });
    } else if (item.type === 'festival') {
      navigate('/festivals', { state: { historyItem: item } });
    }
  };

  return (
    <div className="p-4 sm:p-8 w-full space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <div style={{ fontSize: '26px', fontWeight: 700, color: '#1E293B' }}>Overview</div>
        <p style={{ fontSize: '15px', color: '#94A3B8', marginTop: '6px' }}>Here is what is happening with your store today.</p>
      </motion.div>

      {/* Stat Cards */}
      <motion.div variants={containerVariants} initial="hidden" animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {isLoading ? (
          [...Array(4)].map((_, i) => (
            <div key={i} className="h-36 rounded-2xl animate-pulse" style={{ background: '#F1F5F9' }} />
          ))
        ) : (<>
          <StatCard icon={<Calendar size={18} />} iconBg="#FFF7ED" iconColor="#F97316"
            title="Upcoming Festival" value={nearestFestival?.name || '—'}
            sub={nearestFestival ? `In ${nearestFestival.daysLeft} days` : 'No upcoming'} subColor="#F97316" />
          <StatCard icon={<Target size={18} />} iconBg="#EFF6FF" iconColor="#2563EB"
            title="AI Strategies" value={counts.strategies} sub="Generated so far" />
          <StatCard icon={<Edit3 size={18} />} iconBg="#F0FDF4" iconColor="#16A34A"
            title="Marketing Posts" value={counts.marketing} sub="Created via AI" />
          <StatCard icon={<TrendingUp size={18} />} iconBg="#F5F3FF" iconColor="#7C3AED"
            title="Growth Score" value={`${growthScore}/100`} sub={growthScore > 45 ? "↑ Growing steadily" : "Ready to grow"} subColor="#16A34A" />
        </>)}
      </motion.div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* AI Opportunity Panel */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
          className="lg:col-span-2 rounded-2xl overflow-hidden relative shadow-[0_8px_30px_rgb(0,0,0,0.12)]"
          style={{ background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)', border: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-30"
            style={{ background: '#8B5CF6', filter: 'blur(70px)', transform: 'translate(30%, -30%)' }} />
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-20"
            style={{ background: '#3B82F6', filter: 'blur(60px)', transform: 'translate(-20%, 20%)' }} />

          <div className="relative z-10 p-7">
            {isLoading ? (
              <div className="space-y-3">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="h-4 rounded-lg animate-pulse" style={{ background: 'rgba(255,255,255,0.1)', width: `${80 - i * 10}%` }} />
                ))}
              </div>
            ) : nearestFestival ? (<>
              <div className="absolute top-6 right-6 flex flex-col items-center justify-center w-16 h-16 rounded-full shadow-[0_4px_15px_rgba(74,123,255,0.2)]" 
                style={{ border: '3px solid rgba(74,123,255,0.5)', background: 'rgba(74,123,255,0.15)', backdropFilter: 'blur(8px)' }}>
                <span style={{ fontSize: '20px', fontWeight: 800, color: 'white', lineHeight: 1, marginTop: '2px' }}>{nearestFestival.daysLeft}</span>
                <span style={{ fontSize: '9px', fontWeight: 700, color: '#A5B4FC', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Days</span>
              </div>

              <div className="flex items-center gap-2 mb-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold shadow-sm"
                  style={{ background: 'linear-gradient(135deg, #8B5CF6, #3B82F6)', color: 'white' }}>
                  <Sparkles size={12} /> AI Opportunity
                </span>
              </div>
              <h3 className="ai-oppr-heading text-white font-extrabold mb-3 tracking-tight">Prepare for {nearestFestival.name}</h3>
              <p className="text-[15px] mb-8 leading-relaxed max-w-[90%]" style={{ color: '#C7D2FE' }}>
                Festival season is approaching. Use AI to generate targeted marketing materials and boost your sales.
              </p>

              <div className="mb-8">
                <span style={{fontSize:'10px', textTransform:'uppercase', color:'rgba(255,255,255,0.35)', letterSpacing:'.07em', display: 'block', marginBottom: '12px'}}>
                  Suggested products
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {nearestFestival.suggestedProducts?.slice(0, 4).map((prod, i) => (
                    <span key={i} onClick={() => navigate(`/marketing?festival=${nearestFestival.name}&product=${prod}`)}
                      className="px-3.5 py-1.5 rounded-lg text-sm font-semibold backdrop-blur-md transition-all cursor-pointer"
                      style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }}
                      onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
                      onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}>
                      {prod}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl mb-8 shadow-[0_4px_20px_rgb(0,0,0,0.1)]"
                style={{ background: 'rgba(255,122,26,0.10)', border: '1px solid rgba(255,122,26,0.20)', backdropFilter: 'blur(10px)' }}>
                <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,122,26,0.2)' }}>
                  <Lightbulb size={20} color="#F97316" />
                </div>
                <p className="text-[14px] font-medium leading-relaxed" style={{ color: '#E0E7FF' }}>
                  Run a <strong style={{ color: '#F97316', fontWeight: 800 }}>15% festive discount</strong> on these products to maximize conversions.
                </p>
              </div>

              <div className="dash-cta-row">
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  onClick={() => navigate('/strategy')}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-[14px] font-bold text-white shadow-[0_4px_15px_rgba(37,99,235,0.3)] transition-all"
                  style={{ background: '#2563EB' }}>
                  Generate Strategy <Star size={16} fill="currentColor" />
                </motion.button>
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  onClick={() => navigate('/marketing')}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-[14px] font-bold transition-all hover:bg-white/10"
                  style={{ background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }}>
                  Create Poster <Plus size={16} />
                </motion.button>
              </div>
            </>) : (
              <div className="text-center py-8">
                <p className="text-white text-lg font-semibold">No upcoming festivals</p>
                <p className="text-sm mt-2" style={{ color: 'rgba(255,255,255,0.5)' }}>Check back later for festival opportunities</p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Upcoming Festivals Panel */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
          className="rounded-2xl overflow-hidden" style={{ background: 'white', border: '1px solid #E2E8F0' }}>
          <div className="px-5 py-4" style={{ borderBottom: '1px solid #F1F5F9' }}>
            <div style={{ fontSize: '15px', fontWeight: 700, color: '#1E293B' }}>Upcoming Festivals</div>
            <p style={{ fontSize: '12px', color: '#94A3B8', marginTop: '2px' }}>Plan ahead for growth</p>
          </div>
          <div className="p-3">
            {isLoading ? (
              [...Array(4)].map((_, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl animate-pulse">
                  <div className="w-10 h-10 rounded-xl flex-shrink-0" style={{ background: '#F1F5F9' }} />
                  <div className="flex-1">
                    <div className="h-3.5 rounded mb-1.5" style={{ background: '#F1F5F9', width: '60%' }} />
                    <div className="h-3 rounded" style={{ background: '#F1F5F9', width: '40%' }} />
                  </div>
                </div>
              ))
            ) : festivals.slice(0, 5).map((f, i) => (
              <motion.div key={f._id || i} whileHover={{ backgroundColor: '#F8FAFC' }}
                className="flex items-center gap-3 p-3 rounded-xl transition-colors">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: '#FFF7ED', color: '#F97316' }}>
                  {i === 0 ? <PartyPopper size={18} /> : i === 1 ? <Gift size={18} /> : <Flame size={18} />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold truncate" style={{ color: '#1E293B' }}>{f.name}</p>
                  <p className="text-[11px]" style={{ color: '#94A3B8' }}>{f.daysLeft} days away</p>
                </div>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full flex-shrink-0"
                  style={{ 
                    background: f.daysLeft <= 7 ? '#FEF2F2' : f.daysLeft <= 30 ? '#FFF7ED' : '#F0FDF4', 
                    color: f.daysLeft <= 7 ? '#EF4444' : f.daysLeft <= 30 ? '#F97316' : '#16A34A' 
                  }}>
                  {f.daysLeft}d
                </span>
              </motion.div>
            ))}
            {festivals.length === 0 && !isLoading && (
              <p className="text-center py-8 text-sm" style={{ color: '#94A3B8' }}>No upcoming festivals</p>
            )}
          </div>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}
        className="rounded-2xl" style={{ background: 'white', border: '1px solid #E2E8F0' }}>
        <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: '1px solid #F1F5F9' }}>
          <div>
            <div style={{ fontSize: '15px', fontWeight: 700, color: '#1E293B' }}>Recent AI Activity</div>
            <p style={{ fontSize: '12px', color: '#94A3B8', marginTop: '2px' }}>Your last 5 generated items</p>
          </div>
          {history.length > 0 && (
            <button onClick={() => navigate('/marketing')}
              className="text-xs font-semibold flex items-center gap-1 hover:underline" style={{ color: '#2563EB' }}>
              View all <ChevronRight size={12} />
            </button>
          )}
        </div>

        {isHistoryLoading ? (
          <div className="p-6 space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center gap-4 animate-pulse">
                <div className="w-10 h-10 rounded-xl flex-shrink-0" style={{ background: '#F1F5F9' }} />
                <div className="flex-1"><div className="h-3.5 rounded mb-2" style={{ background: '#F1F5F9', width: '45%' }} />
                  <div className="h-3 rounded" style={{ background: '#F1F5F9', width: '30%' }} /></div>
              </div>
            ))}
          </div>
        ) : history.length > 0 ? (
          <div className="divide-y" style={{ borderColor: '#F8FAFC' }}>
            {history.slice(0, 5).map((item) => {
              const c = TYPE_COLORS[item.type] || TYPE_COLORS.strategy;
              
              let titleDetail = '';
              if (item.type === 'festival') titleDetail = `Festival plan — ${item.input?.festivalName || 'General'}`;
              else if (item.type === 'strategy') titleDetail = `Strategy — ${item.input?.product || 'General'}`;
              else if (item.type === 'marketing' || item.type === 'poster') titleDetail = `Marketing — ${item.input?.product || 'General'}`;

              const timeAgo = (dateStr) => {
                const diff = Date.now() - new Date(dateStr).getTime();
                if (diff < 3600000) return `${Math.max(1, Math.floor(diff / 60000))}m ago`;
                if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
                if (diff < 172800000) return 'Yesterday';
                return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
              };

              return (
                <motion.div key={item._id} whileHover={{ backgroundColor: '#FAFAFA' }}
                  onClick={() => handleHistoryClick(item)}
                  className="flex items-center justify-between px-6 py-4 transition-colors cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: c.bg }}>
                      <span style={{ color: c.color }}>
                        {item.type === 'strategy' ? <Target size={18} /> : (item.type === 'marketing' || item.type === 'poster') ? <Edit3 size={18} /> : <Calendar size={18} />}
                      </span>
                    </div>
                    <div>
                      <p className="text-[13px] font-semibold" style={{ color: '#1E293B' }}>
                        {titleDetail}
                      </p>
                      <p className="text-xs mt-0.5 font-medium" style={{ color: '#64748B' }}>
                        {timeAgo(item.createdAt)}
                      </p>
                    </div>
                  </div>
                  <button onClick={(e) => { e.stopPropagation(); handleHistoryClick(item); }}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
                    style={{ border: '1px solid #E2E8F0', background: 'white', color: '#475569' }}
                    onMouseOver={e => { e.currentTarget.style.borderColor = '#94A3B8'; e.currentTarget.style.color = '#0F172A'; }}
                    onMouseOut={e => { e.currentTarget.style.borderColor = '#E2E8F0'; e.currentTarget.style.color = '#475569'; }}>
                    View
                  </button>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="py-16 text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4" style={{ background: '#F1F5F9' }}>
              <Sparkles size={24} style={{ color: '#CBD5E1' }} />
            </div>
            <p className="font-semibold mb-1" style={{ color: '#1E293B' }}>No AI history yet</p>
            <p className="text-sm mb-5" style={{ color: '#94A3B8' }}>Start by generating your first marketing strategy</p>
            <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/strategy')}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
              style={{ background: 'linear-gradient(135deg, #2563EB, #1E293B)' }}>
              Generate Strategy <ArrowRight size={15} />
            </motion.button>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Dashboard;
