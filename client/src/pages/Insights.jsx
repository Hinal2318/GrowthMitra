import { useState, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Bell, Sparkles, Zap, TrendingUp, Target, Megaphone, Calendar as CalendarIcon, Star, PenTool, LayoutTemplate, ArrowRight } from 'lucide-react';
import api from '../services/api';
import { fetchFestivals } from '../store/slices/festivalSlice';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid } from 'recharts';

const Insights = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { festivals } = useSelector((state) => state.festivals);
  const [insights, setInsights] = useState({
    actionsByType: { strategies: 0, marketing: 0, festivals: 0 },
    festivalsCovered: [],
    recentActivity: [],
    todayCount: 0
  });

  useEffect(() => {
    dispatch(fetchFestivals());
    api.get('/api/ai/insights')
      .then(res => setInsights(res.data))
      .catch(err => console.error('Failed to fetch insights:', err));
  }, [dispatch]);

  const chartData = [
    { name: 'Strategy', value: insights.actionsByType.strategies, color: '#4A7BFF' },
    { name: 'Marketing', value: insights.actionsByType.marketing, color: '#7A4DFF' },
    { name: 'Festival', value: insights.actionsByType.festivals, color: '#FF7A1A' },
  ];

  const heatmapData = useMemo(() => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthData = new Array(12).fill(null).map(() => ({ count: 0, festivals: [] }));
    festivals.forEach(f => {
      if (f.date) {
        const m = new Date(f.date).getMonth();
        if (!isNaN(m)) {
          monthData[m].count++;
          monthData[m].festivals.push(f);
        }
      }
    });
    return months.map((m, i) => ({ month: m, count: monthData[i].count, festivals: monthData[i].festivals, index: i }));
  }, [festivals]);

  const [selectedMonth, setSelectedMonth] = useState(null);

  const maxDensity = Math.max(...heatmapData.map(d => d.count), 1);
  const nearestFestival = festivals?.[0];
  const recommendations = [];
  if (nearestFestival) {
    recommendations.push({
      text: `Start ${nearestFestival.name} prep — ${nearestFestival.daysLeft} days away. Generate a festival strategy now to get ahead of competitors.`,
      btn: "Go to Festivals", icon: Star, color: "#FBBF24", path: "/festivals"
    });
  }
  if (!insights.hasStrategyThisWeek) {
    recommendations.push({
      text: "No sales strategy this week. Vendors who plan weekly see better conversion during festivals.",
      btn: "Build Strategy", icon: Target, color: "#3B82F6", path: "/strategy"
    });
  }
  if (!insights.hasMarketingThisWeek) {
    recommendations.push({
      text: "Marketing generation is low this week. Try creating a quick offer poster for your top products.",
      btn: "Create Poster", icon: LayoutTemplate, color: "#8B5CF6", path: "/marketing-tools"
    });
  }
  if (recommendations.length === 0) {
    recommendations.push({
      text: "Great job! Your activity is high this week. Keep up the consistent planning.",
      btn: "View Analytics", icon: TrendingUp, color: "#10B981", path: "#"
    });
  }

  const statCards = [
    { label: 'Total AI Actions', value: insights.actionsByType.strategies + insights.actionsByType.marketing + insights.actionsByType.festivals, icon: Zap, color: '#3B82F6', bg: '#EFF6FF' },
    { label: 'Strategies Built', value: insights.actionsByType.strategies, icon: Target, color: '#8B5CF6', bg: '#F5F3FF' },
    { label: 'Marketing Posts', value: insights.actionsByType.marketing, icon: Megaphone, color: '#F97316', bg: '#FFF7ED' },
    { label: 'Festival Plans', value: insights.actionsByType.festivals, icon: CalendarIcon, color: '#10B981', bg: '#F0FDF4' },
  ];

  const typeColors = {
    marketing: { color: '#4A7BFF', bg: '#EFF6FF', label: 'Marketing', icon: LayoutTemplate },
    strategy: { color: '#7A4DFF', bg: '#F5F3FF', label: 'Sales strategy', icon: Target },
    festival: { color: '#FF7A1A', bg: '#FFF7ED', label: 'Festival plan', icon: Star }
  };

  const timeAgo = (dateStr) => {
    const diff = Math.floor((new Date() - new Date(dateStr)) / 1000);
    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  return (
    <div className="page-pad" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <div style={{ fontSize: '26px', fontWeight: 700, color: '#1E293B' }}>Business Insights</div>
        <p style={{ fontSize: '15px', color: '#94A3B8', marginTop: '6px' }}>Analytics, festival opportunities, and AI-generated growth strategies</p>
      </motion.div>

      {/* 4 Stat Cards */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="insights-stat-grid">
        {statCards.map((stat, i) => (
          <div key={i} style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', padding: '24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: stat.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <stat.icon size={24} style={{ color: stat.color }} />
            </div>
            <div>
              <div style={{ fontSize: '24px', fontWeight: 800, color: '#1E293B', lineHeight: 1.2 }}>{stat.value}</div>
              <div style={{ fontSize: '13px', fontWeight: 600, color: '#64748B' }}>{stat.label}</div>
            </div>
          </div>
        ))}
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
        className="insights-main-grid" style={{ alignItems: 'start' }}>

        {/* LEFT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

          <div className="insights-chart-grid">
            {/* Actions by Type Chart */}
            <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', padding: '24px' }}>
              <div style={{ fontSize: '16px', fontWeight: 700, color: '#1E293B', marginBottom: '24px' }}>AI Actions by Type</div>
              <div style={{ height: '220px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                    <Tooltip
                      cursor={{ fill: '#F8FAFC' }}
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', fontSize: '13px', fontWeight: 600, color: '#1E293B' }}
                      formatter={(value, name) => [`${value} ${name.toLowerCase()} actions`, '']}
                      labelStyle={{ display: 'none' }}
                    />
                    <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Festivals Covered */}
            <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', padding: '24px' }}>
              <div style={{ fontSize: '16px', fontWeight: 700, color: '#1E293B', marginBottom: '16px' }}>Festivals Covered</div>
              {insights.festivalsCovered.length > 0 ? (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  {insights.festivalsCovered.map((f, i) => {
                    const maxFCount = Math.max(...insights.festivalsCovered.map(fc => fc.count), 1);
                    const widthPct = (f.count / maxFCount) * 100;
                    return (
                      <div key={i} style={{ border: '1px solid #E2E8F0', borderRadius: '12px', padding: '12px', background: '#F8FAFC' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '13px', fontWeight: 700 }}>
                          <span style={{ color: '#1E293B' }}>{f.name}</span>
                          <span style={{ color: '#64748B' }}>{f.count} actions</span>
                        </div>
                        <div style={{ height: '4px', background: '#E2E8F0', borderRadius: '99px', overflow: 'hidden' }}>
                          <div style={{ width: `${widthPct}%`, height: '100%', background: '#16A34A', borderRadius: '99px' }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p style={{ color: '#94A3B8', fontSize: '14px', lineHeight: 1.6 }}>No festivals planned yet. Start generating strategies to cover upcoming events!</p>
              )}
            </div>
          </div>

          {/* Calendar Heatmap */}
          <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', padding: '24px' }}>
            <div style={{ fontSize: '16px', fontWeight: 700, color: '#1E293B', marginBottom: '8px' }}>Festival Calendar Heatmap</div>
            <p style={{ fontSize: '13px', color: '#64748B', marginBottom: '24px' }}>Density of upcoming festivals by month</p>

            <div className="heatmap-scroll">
              <div className="heatmap-grid" style={{ marginBottom: '16px' }}>
                {heatmapData.map((d, i) => {
                  const intensity = d.count === 0 ? 0.06 : 0.15 + (d.count / maxDensity) * 0.85;
                  const bg = `rgba(255, 122, 26, ${intensity})`;
                  const color = d.count === 0 ? '#94A3B8' : intensity > 0.5 ? 'white' : '#9A3412';
                  const isCurrentMonth = i === new Date().getMonth();
                  const isSelected = selectedMonth === i;

                  return (
                    <button key={i} onClick={() => setSelectedMonth(isSelected ? null : i)} style={{
                      height: '54px', borderRadius: '6px', background: bg,
                      border: isCurrentMonth ? '2px solid #4A7BFF' : (isSelected ? '2px solid #1E293B' : 'none'),
                      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                      cursor: 'pointer', transition: 'all 0.15s', padding: 0
                    }}
                      onMouseOver={e => !isSelected && !isCurrentMonth && (e.currentTarget.style.transform = 'scale(1.05)')}
                      onMouseOut={e => !isSelected && !isCurrentMonth && (e.currentTarget.style.transform = 'scale(1)')}
                    >
                      <span style={{ fontSize: '11px', fontWeight: 700, color, opacity: d.count === 0 ? 0.7 : 0.9 }}>{d.month}</span>
                      {d.count > 0 && <span style={{ fontSize: '13px', fontWeight: 800, color }}>{d.count}</span>}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Legend */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '8px', marginBottom: selectedMonth !== null ? '16px' : '0' }}>
              <span style={{ fontSize: '11px', color: '#64748B', fontWeight: 600 }}>Low</span>
              <div style={{ display: 'flex', gap: '2px' }}>
                {[0.06, 0.3, 0.5, 0.75, 1].map((op, i) => (
                  <div key={i} style={{ width: '12px', height: '12px', borderRadius: '3px', background: `rgba(255, 122, 26, ${op})` }} />
                ))}
              </div>
              <span style={{ fontSize: '11px', color: '#64748B', fontWeight: 600 }}>High</span>
            </div>

            {selectedMonth !== null && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} style={{ overflow: 'hidden' }}>
                <div style={{ background: '#FFF7ED', border: '1px solid #FFEDD5', borderRadius: '12px', padding: '16px', marginTop: '8px' }}>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: '#9A3412', marginBottom: '12px' }}>Festivals in {heatmapData[selectedMonth].month}</div>
                  {heatmapData[selectedMonth].festivals.length > 0 ? (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {heatmapData[selectedMonth].festivals.map((f, i) => (
                        <span key={i} style={{ padding: '6px 12px', borderRadius: '99px', background: 'white', color: '#C2410C', fontSize: '12px', fontWeight: 600, border: '1px solid #FFEDD5' }}>{f.name}</span>
                      ))}
                    </div>
                  ) : (
                    <span style={{ fontSize: '13px', color: '#FB923C', fontWeight: 500 }}>No major festivals cataloged for this month.</span>
                  )}
                </div>
              </motion.div>
            )}
          </div>

          {/* Recent Activity Feed — in left column to fill space */}
          <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', padding: '24px' }}>
            <div style={{ fontSize: '16px', fontWeight: 700, color: '#1E293B', marginBottom: '16px' }}>Recent AI Activity</div>
            {insights.recentActivity.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {insights.recentActivity.slice(0, 6).map((item, i) => {
                  const colors = typeColors[item.type] || { color: '#64748B', bg: '#F1F5F9', label: 'Activity', icon: Zap };

                  let titleDetail = '';
                  if (item.type === 'festival') titleDetail = item.input?.festivalName || 'General';
                  else if (item.type === 'strategy') titleDetail = item.input?.product || 'General';
                  else if (item.type === 'marketing') titleDetail = item.input?.product || 'General';

                  const handleView = () => {
                    if (item.type === 'strategy') navigate('/strategy', { state: { historyItem: item } });
                    else if (item.type === 'marketing') navigate('/marketing-tools', { state: { historyItem: item } });
                    else if (item.type === 'festival') navigate('/festivals', { state: { historyItem: item } });
                  };

                  return (
                    <div key={i} style={{
                      display: 'flex', gap: '12px', alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '10px 0',
                      borderBottom: i < insights.recentActivity.slice(0, 6).length - 1 ? '1px solid #F1F5F9' : 'none'
                    }}>
                      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                        <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: colors.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <colors.icon size={16} style={{ color: colors.color }} />
                        </div>
                        <div>
                          <div style={{ fontSize: '13px', fontWeight: 700, color: '#1E293B' }}>{colors.label} — {titleDetail}</div>
                          <div style={{ fontSize: '12px', color: '#64748B', marginTop: '2px', fontWeight: 500 }}>{timeAgo(item.createdAt)}</div>
                        </div>
                      </div>
                      <button onClick={handleView}
                        style={{ padding: '6px 14px', borderRadius: '8px', border: '1px solid #E2E8F0', background: 'white', color: '#475569', fontWeight: 600, fontSize: '12px', cursor: 'pointer', transition: 'all 0.15s' }}
                        onMouseOver={e => { e.currentTarget.style.borderColor = '#94A3B8'; e.currentTarget.style.color = '#0F172A'; }}
                        onMouseOut={e => { e.currentTarget.style.borderColor = '#E2E8F0'; e.currentTarget.style.color = '#475569'; }}>
                        View
                      </button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p style={{ color: '#94A3B8', fontSize: '14px' }}>No activity yet.</p>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN — AI Recommendations only */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', alignSelf: 'flex-start' }}>
          <div style={{ background: 'linear-gradient(135deg, #1E293B, #0F172A)', borderRadius: '20px', padding: '24px', color: 'white' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
              <Bell size={18} style={{ color: '#F97316' }} />
              <div style={{ fontSize: '16px', fontWeight: 700 }}>AI Recommendations</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {recommendations.map((rec, i) => (
                <div key={i} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '16px', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <rec.icon size={18} style={{ color: rec.color, flexShrink: 0, marginTop: '2px' }} />
                    <span style={{ fontSize: '14px', lineHeight: 1.5, color: '#E2E8F0' }}>{rec.text}</span>
                  </div>
                  <button onClick={() => navigate(rec.path)}
                    style={{
                      alignSelf: 'flex-start', marginLeft: '30px', padding: '8px 16px', borderRadius: '8px', border: 'none',
                      background: 'rgba(255,255,255,0.1)', color: 'white', fontWeight: 600, fontSize: '13px', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', gap: '6px', transition: 'all 0.2s'
                    }}
                    onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
                    onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                  >
                    {rec.btn} <ArrowRight size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

      </motion.div>
    </div>
  );
};

export default Insights;
