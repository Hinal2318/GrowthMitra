import { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutGrid, Target, Edit3, BarChart2, Settings, LogOut, Shield, Zap, Menu, X, Sparkles } from 'lucide-react';
import { logoutUser } from '../store/slices/authSlice';
import api from '../services/api';

const NAV_MAIN = [
  { to: '/dashboard',  label: 'Dashboard',        icon: <LayoutGrid size={18} /> },
  { to: '/festivals',  label: 'Festivals',        icon: <Sparkles size={18} />, badge: 'AI' },
  { to: '/strategy',   label: 'Strategy',         icon: <Target size={18} />, badge: 'AI' },
  { to: '/marketing',  label: 'Marketing Tools',  icon: <Edit3 size={18} />, badge: 'AI' },
  { to: '/insights',   label: 'Insights',         icon: <BarChart2 size={18} /> },
  { to: '/settings',   label: 'Settings',         icon: <Settings size={18} /> },
];

const Sidebar = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [todayCount, setTodayCount] = useState(0);

  useEffect(() => {
    api.get('/api/ai/counts')
      .then(res => setTodayCount(res.data.todayCount || 0))
      .catch(() => {});
  }, []);

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate('/auth');
  };
  const getInitials = (name) => name ? name.charAt(0).toUpperCase() : '?';

  const SidebarContent = () => (
    <div className="flex flex-col h-full border-r border-gray-200" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
      {/* Header */}
      <div className="p-6 flex items-center justify-between cursor-pointer" onClick={() => { navigate('/'); setMobileOpen(false); }}>
        <div className="flex items-center gap-3">
          <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, var(--primary), var(--blue-soft))', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Shield size={20} color="white" />
          </div>
          <div>
            <div style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.3px', lineHeight: 1.1 }}>GrowthMitra</div>
            <div style={{ fontSize: '10px', color: '#F97316', fontWeight: 600, letterSpacing: '0.5px' }}>AI PARTNER</div>
          </div>
        </div>
        <button onClick={(e) => { e.stopPropagation(); setMobileOpen(false); }} className="lg:hidden w-8 h-8 flex items-center justify-center rounded-lg" style={{ background: '#F1F5F9', color: 'var(--text-secondary)', border: 'none' }}>
          <X size={16} />
        </button>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 px-4 overflow-y-auto space-y-2 mt-2">
        {NAV_MAIN.map((item) => (
          <NavLink key={item.to} to={item.to} onClick={() => setMobileOpen(false)} style={{ textDecoration: 'none', display: 'block' }}>
            {({ isActive }) => (
              <motion.div whileHover={{ x: 4 }} whileTap={{ scale: 0.97 }}
                style={{
                  display: 'flex', alignItems: 'center', justifyItems: 'space-between',
                  padding: '12px 16px', borderRadius: '12px',
                  cursor: 'pointer', transition: 'background 0.2s, color 0.2s',
                  background: isActive ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                  color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
                  fontWeight: isActive ? 700 : 500,
                  fontSize: '14px'
                }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span style={{ fontSize: '10px', fontWeight: 800, padding: '2px 8px', borderRadius: '99px', background: '#FFEDD5', color: '#F97316', letterSpacing: '0.5px' }}>
                    {item.badge}
                  </span>
                )}
              </motion.div>
            )}
          </NavLink>
        ))}
      </div>

      {/* Quick Stats Widget */}
      <div className="px-6 mb-4 mt-6">
        <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: '14px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '12px' }}>
              <Sparkles size={14} /> Today's Actions
            </div>
            <div style={{ background: '#EFF6FF', color: '#2563EB', fontSize: '11px', fontWeight: 800, padding: '2px 8px', borderRadius: '99px' }}>
              {todayCount}
            </div>
          </div>
          <div style={{ width: '100%', height: '4px', background: '#F1F5F9', borderRadius: '2px', overflow: 'hidden' }}>
            <div style={{ width: `${Math.min(100, todayCount * 10)}%`, height: '100%', background: 'linear-gradient(90deg, #3B82F6, #8B5CF6)', borderRadius: '2px', transition: 'width 0.5s ease-out' }} />
          </div>
        </div>
      </div>

      {/* User Footer */}
      <div className="p-4 border-t border-gray-200" style={{ borderColor: 'var(--border)' }}>
        <div className="flex items-center justify-between mb-4 px-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-sm flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, var(--primary), var(--blue-soft))' }}>
              {getInitials(user?.name)}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{user?.name || 'User'}</p>
              <p className="text-xs truncate" style={{ color: 'var(--text-secondary)' }}>{user?.businessType || 'Free plan'}</p>
            </div>
          </div>
        </div>
        <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-colors cursor-pointer hover:bg-red-50"
          style={{ background: '#FEF2F2', color: '#EF4444', border: '1px solid #FEE2E2' }}>
          <LogOut size={16} /> Logout
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-72 flex-shrink-0 h-full z-40 relative shadow-sm">
        <SidebarContent />
      </div>

      {/* Mobile Top Bar */}
      <div className="lg:hidden fixed top-0 left-0 w-full h-16 flex items-center justify-between px-4 z-40 backdrop-blur-md shadow-sm"
        style={{ background: 'rgba(255,255,255,0.85)', borderBottom: '1px solid var(--border)' }}>
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
          <div style={{ width: '30px', height: '30px', borderRadius: '8px', background: 'linear-gradient(135deg, var(--primary), var(--blue-soft))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Shield size={16} color="white" />
          </div>
          <div style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.3px' }}>GrowthMitra</div>
        </div>
        <button onClick={() => setMobileOpen(true)} className="w-10 h-10 flex items-center justify-center rounded-lg" style={{ background: '#F1F5F9', color: 'var(--text-primary)', border: 'none' }}>
          <Menu size={20} />
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="lg:hidden fixed inset-0 z-40" style={{ background: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(4px)' }} />
            <motion.div initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="lg:hidden fixed inset-y-0 left-0 w-[280px] z-50 shadow-2xl">
              <SidebarContent />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;
