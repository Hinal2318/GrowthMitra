import { Sparkles, Globe, MessageCircle, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const NavLink = ({ to, children }) => (
  <Link to={to} style={{ color: '#64748B', textDecoration: 'none', fontSize: '13px', fontWeight: 500, display: 'block', transition: 'color 0.2s' }}
    onMouseOver={e => e.currentTarget.style.color = '#4A7BFF'}
    onMouseOut={e => e.currentTarget.style.color = '#64748B'}>
    {children}
  </Link>
);

const Footer = () => {
  return (
    <footer style={{ borderTop: '1px solid #E2E8F0', background: 'white' }}
      className="pt-16 pb-8 px-8 lg:px-16 flex-shrink-0">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Section */}
          <div className="lg:col-span-2 pr-8">
            <div className="flex items-center gap-2 font-bold mb-4">
              <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                <Sparkles size={18} className="text-blue-600" />
              </div>
              <span className="text-slate-900 text-xl tracking-tight">GrowthMitra AI</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-6 max-w-sm">
              The ultimate AI marketing suite for modern businesses. Plan festivals, generate strategies, and automate your sales growth effortlessly.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-blue-500 hover:border-blue-200 hover:bg-blue-50 transition-all">
                <Globe size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-pink-600 hover:border-pink-200 hover:bg-pink-50 transition-all">
                <MessageCircle size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-blue-700 hover:border-blue-200 hover:bg-blue-50 transition-all">
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 style={{ color: '#0F172A', fontWeight: 700, marginBottom: '24px', fontSize: '13px' }}>Navigate</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <NavLink to="/dashboard">Dashboard</NavLink>
              <NavLink to="/festivals">Festival Calendar</NavLink>
              <NavLink to="/strategy">AI Strategy</NavLink>
              <NavLink to="/marketing">Marketing Tools</NavLink>
            </div>
          </div>

          <div>
            <h4 style={{ color: '#0F172A', fontWeight: 700, marginBottom: '24px', fontSize: '13px' }}>Analytics</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <NavLink to="/insights">Business Insights</NavLink>
              <NavLink to="/settings">Settings</NavLink>
              <NavLink to="/settings">AI Preferences</NavLink>
              <NavLink to="/settings">Account</NavLink>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm font-medium">
            © {new Date().getFullYear()} GrowthMitra AI. All rights reserved.
          </p>
          <div className="flex items-center gap-3 px-4 py-2 bg-slate-50 rounded-full border border-slate-100">
            <motion.div 
              animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }} 
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]"
            />
            <span className="text-xs font-semibold text-slate-600">All systems operational</span>
            <span className="text-slate-300 mx-1">•</span>
            <span className="text-xs font-semibold text-slate-500">v2.0 Beta</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
