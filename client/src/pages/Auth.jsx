import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { loginUser, registerUser, reset } from '../store/slices/authSlice';
import { Shield, Mail, Lock, User, MapPin, Briefcase, Eye, EyeOff, TrendingUp, Zap, BarChart2 } from 'lucide-react';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    businessType: 'Retail',
    location: '',
  });

  const { name, email, password, businessType, location } = formData;
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user, isLoading, isError, isSuccess, message } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isError) toast.error(message);
    if (isSuccess || user) navigate('/dashboard');
    dispatch(reset());
  }, [user, isError, isSuccess, message, navigate, dispatch]);

  const onChange = (e) => setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      dispatch(loginUser({ email, password }));
    } else {
      if (!name || !email || !password || !businessType || !location) {
        toast.error('Please fill in all fields');
        return;
      }
      dispatch(registerUser({ name, email, password, businessType, location }));
    }
  };

  const features = [
    { icon: <Zap size={20} />, text: 'AI-powered marketing strategies' },
    { icon: <BarChart2 size={20} />, text: 'Festival-based growth insights' },
    { icon: <TrendingUp size={20} />, text: 'Real-time sales analytics' },
  ];

  return (
    <div className="flex h-full w-full overflow-y-auto" style={{ background: 'var(--bg)' }}>
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #3b82f6 100%)' }}>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
            className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] rounded-full opacity-20"
            style={{ background: 'radial-gradient(circle, #60a5fa 0%, transparent 70%)', filter: 'blur(40px)' }} />
          <motion.div animate={{ rotate: -360 }} transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] rounded-full opacity-20"
            style={{ background: 'radial-gradient(circle, #f97316 0%, transparent 70%)', filter: 'blur(40px)' }} />
          
          {[...Array(6)].map((_, i) => (
            <motion.div key={i} animate={{ y: [0, -20, 0], opacity: [0.1, 0.3, 0.1] }} transition={{ duration: 3 + i, repeat: Infinity }}
              className="absolute rounded-full backdrop-blur-3xl"
              style={{
                width: `${80 + i * 60}px`, height: `${80 + i * 60}px`,
                top: `${10 + i * 12}%`, left: `${-20 + i * 15}%`,
                background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)'
              }} />
          ))}
        </div>

        <div className="relative z-10">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-3 mb-16">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center backdrop-blur-md shadow-lg" style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)' }}>
              <Shield size={24} color="white" />
            </div>
            <div>
              <p className="text-white font-extrabold text-xl tracking-tight">GrowthMitra</p>
              <p className="text-white/70 text-xs font-medium uppercase tracking-wider">AI growth partner</p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <h1 className="text-5xl font-black text-white leading-tight mb-6">
              Grow Your Business<br />
              <span style={{ background: 'linear-gradient(to right, #fb923c, #f97316)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>With AI Power</span>
            </h1>
            <p className="text-white/80 text-lg mb-12 font-medium max-w-md leading-relaxed">
              The smart platform built for Indian small businesses to thrive during every festival season.
            </p>

            <div className="space-y-4">
              {features.map((f, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                  whileHover={{ x: 5, background: 'rgba(255,255,255,0.15)' }}
                  transition={{ delay: 0.4 + i * 0.15 }}
                  className="flex items-center gap-4 p-4 rounded-2xl backdrop-blur-md cursor-default transition-colors" 
                  style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-inner" style={{ background: 'linear-gradient(135deg, rgba(37,99,235,0.8), rgba(29,78,216,0.8))' }}>
                    <span className="text-white">{f.icon}</span>
                  </div>
                  <p className="text-white/95 font-semibold text-sm">{f.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <p className="text-white/40 text-sm font-medium relative z-10">© 2025 GrowthMitra. All rights reserved.</p>
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 relative">
        <div className="absolute inset-0 bg-slate-50/50 backdrop-blur-xl z-0" />
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, type: 'spring', bounce: 0.4 }} className="w-full max-w-md relative z-10 bg-white p-8 rounded-[2rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-slate-100">

          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: '#1E293B' }}>
              <Shield size={18} color="white" />
            </div>
            <p className="font-bold text-xl" style={{ color: '#1E293B' }}>GrowthMitra</p>
          </div>

          <h2 className="text-2xl font-bold mb-1" style={{ color: '#1E293B' }}>
            {isLogin ? 'Welcome back 👋' : 'Create your account'}
          </h2>
          <p className="text-sm mb-8" style={{ color: '#64748B' }}>
            {isLogin ? 'Sign in to access your dashboard' : 'Join thousands of growing businesses'}
          </p>

          {/* Tab toggle */}
          <div className="flex mb-8 p-1 rounded-xl" style={{ background: '#F1F5F9' }}>
            {['Login', 'Sign Up'].map((tab, i) => (
              <button key={tab} onClick={() => setIsLogin(i === 0)}
                className="flex-1 py-2 rounded-lg text-sm font-semibold transition-all duration-200"
                style={{
                  background: (i === 0) === isLogin ? '#1E293B' : 'transparent',
                  color: (i === 0) === isLogin ? 'white' : '#64748B',
                  boxShadow: (i === 0) === isLogin ? '0 1px 4px rgba(0,0,0,0.2)' : 'none',
                }}>
                {tab}
              </button>
            ))}
          </div>

          <div>
            <form className="space-y-4" onSubmit={onSubmit}>

              {!isLogin && (
                <div>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: '#1E293B' }}>Full Name</label>
                  <div className="relative">
                    <User size={16} style={{ color: '#94A3B8', position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                    <input type="text" name="name" value={name} onChange={onChange} placeholder="Ramesh Kumar"
                      className="w-full pl-10 pr-4 py-3 rounded-xl text-sm border outline-none transition-all"
                      style={{ border: '1.5px solid #E2E8F0', background: 'white', color: '#1E293B' }}
                      onFocus={e => e.target.style.borderColor = '#2563EB'} onBlur={e => e.target.style.borderColor = '#E2E8F0'} />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: '#1E293B' }}>Email Address</label>
                <div className="relative">
                  <Mail size={16} style={{ color: '#94A3B8', position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                  <input type="email" name="email" value={email} onChange={onChange} placeholder="you@business.com"
                    className="w-full pl-10 pr-4 py-3 rounded-xl text-sm border outline-none transition-all"
                    style={{ border: '1.5px solid #E2E8F0', background: 'white', color: '#1E293B' }}
                    onFocus={e => e.target.style.borderColor = '#2563EB'} onBlur={e => e.target.style.borderColor = '#E2E8F0'} />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: '#1E293B' }}>Password</label>
                <div className="relative">
                  <Lock size={16} style={{ color: '#94A3B8', position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                  <input type={showPassword ? 'text' : 'password'} name="password" value={password} onChange={onChange} placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-3 rounded-xl text-sm border outline-none transition-all"
                    style={{ border: '1.5px solid #E2E8F0', background: 'white', color: '#1E293B' }}
                    onFocus={e => e.target.style.borderColor = '#2563EB'} onBlur={e => e.target.style.borderColor = '#E2E8F0'} />
                  <button type="button" onClick={() => setShowPassword(!showPassword)}
                    style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }}>
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {!isLogin && (
                <>
                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: '#1E293B' }}>Business Type</label>
                    <div className="relative">
                      <Briefcase size={16} style={{ color: '#94A3B8', position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                      <select name="businessType" value={businessType} onChange={onChange}
                        className="w-full pl-10 pr-4 py-3 rounded-xl text-sm border outline-none appearance-none"
                        style={{ border: '1.5px solid #E2E8F0', background: 'white', color: '#1E293B' }}>
                        <option value="Retail">Retail</option>
                        <option value="Service">Service</option>
                        <option value="Manufacturing">Manufacturing</option>
                        <option value="Food & Beverage">Food &amp; Beverage</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: '#1E293B' }}>Location</label>
                    <div className="relative">
                      <MapPin size={16} style={{ color: '#94A3B8', position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
                      <input type="text" name="location" value={location} onChange={onChange} placeholder="Mumbai, Maharashtra"
                        className="w-full pl-10 pr-4 py-3 rounded-xl text-sm border outline-none transition-all"
                        style={{ border: '1.5px solid #E2E8F0', background: 'white', color: '#1E293B' }}
                        onFocus={e => e.target.style.borderColor = '#2563EB'} onBlur={e => e.target.style.borderColor = '#E2E8F0'} />
                    </div>
                  </div>
                </>
              )}

              <motion.button type="submit" disabled={isLoading}
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                className="w-full py-3 rounded-xl font-semibold text-sm text-white transition-all mt-2"
                style={{
                  background: 'linear-gradient(135deg, #2563EB, #1E293B)',
                  boxShadow: '0 4px 15px rgba(37,99,235,0.35)',
                  opacity: isLoading ? 0.7 : 1,
                }}>
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    {isLogin ? 'Signing in...' : 'Creating account...'}
                  </span>
                ) : (isLogin ? 'Sign In →' : 'Create Account →')}
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Auth;
