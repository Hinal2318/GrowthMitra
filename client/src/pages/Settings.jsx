import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Store, Sparkles, Link as LinkIcon, Bell, User as UserIcon, AlertTriangle, Save, CheckCircle2, ChevronDown, MessageSquare, Camera, ShieldAlert, Trash2 } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { updateUser, reset, logoutUser } from '../store/slices/authSlice';
import { clearAiResults } from '../store/slices/aiSlice';
import { toast } from 'react-hot-toast';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

const inputStyle = { width: '100%', padding: '12px 16px', background: '#F8FAFC', borderRadius: '12px', fontSize: '14px', color: '#0F172A', border: '1.5px solid #E2E8F0', outline: 'none', transition: 'all 0.2s', fontWeight: 500 };
const labelStyle = { display: 'block', fontSize: '13px', color: '#475569', marginBottom: '6px', fontWeight: 600 };
const sectionCardStyle = { background: 'white', border: '1px solid #E2E8F0', borderRadius: '24px', padding: '32px', position: 'relative', overflow: 'hidden' };

const Settings = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isLoading, isError, isSuccess, message } = useSelector((state) => state.auth);

  const [activeTab, setActiveTab] = useState('profile');
  const [formData, setFormData] = useState({
    name: '', email: '', businessType: 'Retail', location: '', city: '', shopName: '', tagline: '', whatsappNumber: '', instagramHandle: '',
    preferences: { defaultLanguage: 'Hinglish', defaultAudience: 'General Public', defaultPriceRange: '₹100 – ₹500', toneStyle: 'Friendly', includeEmojis: true, includeShopName: true, locationHashtags: true },
    notifications: { festivalReminders: true, weeklySummary: false, whatsappReport: false },
    currentPassword: '', newPassword: ''
  });

  const [isDeletingHistory, setIsDeletingHistory] = useState(false);
  const [isDeletingAccount, setIsDeletingAccount] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.name || '', email: user.email || '', businessType: user.businessType || 'Retail', location: user.location || '', city: user.city || '', shopName: user.shopName || '', tagline: user.tagline || '', whatsappNumber: user.whatsappNumber || '', instagramHandle: user.instagramHandle || '',
        preferences: { ...prev.preferences, ...(user.preferences || {}) },
        notifications: { ...prev.notifications, ...(user.notifications || {}) },
      }));
    }
  }, [user]);

  useEffect(() => {
    if (isError) { toast.error(message || 'Update failed'); dispatch(reset()); }
    if (isSuccess && !isLoading) { toast.success('Settings saved'); dispatch(reset()); setFormData(prev => ({ ...prev, currentPassword: '', newPassword: '' })); }
  }, [isError, isSuccess, message, isLoading, dispatch]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name.includes('.')) {
      const [group, field] = name.split('.');
      setFormData(prev => ({ ...prev, [group]: { ...prev[group], [field]: type === 'checkbox' ? checked : value } }));
    } else {
      setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const dataToSubmit = { ...formData };
    if (!dataToSubmit.currentPassword) { delete dataToSubmit.currentPassword; delete dataToSubmit.newPassword; }
    dispatch(updateUser(dataToSubmit));
  };

  const handleClearHistory = async () => {
    if (window.confirm('Are you sure you want to clear all AI generation history? This cannot be undone.')) {
      try {
        setIsDeletingHistory(true);
        await api.delete('/api/ai/history/all');
        dispatch(clearAiResults());
        toast.success('All history cleared');
      } catch (e) { toast.error('Failed to clear history'); } finally { setIsDeletingHistory(false); }
    }
  };

  const handleDeleteAccount = async () => {
    if (window.confirm('WARNING: Are you absolutely sure you want to delete your account? All your data will be permanently erased.')) {
      try {
        setIsDeletingAccount(true);
        await api.delete('/api/auth/account');
        dispatch(logoutUser());
        navigate('/login');
        toast.success('Account deleted');
      } catch (e) { toast.error('Failed to delete account'); setIsDeletingAccount(false); }
    }
  };

  // Profile Completion logic
  const profileFields = ['name', 'shopName', 'city', 'businessType', 'whatsappNumber', 'instagramHandle', 'tagline'];
  const filledFields = profileFields.filter(f => formData[f]?.trim()?.length > 0).length;
  const completionPercent = Math.round((filledFields / profileFields.length) * 100);

  const TABS = [
    { id: 'profile', icon: Store, label: 'Store Profile' },
    { id: 'ai', icon: Sparkles, label: 'AI Preferences' },
    { id: 'integrations', icon: LinkIcon, label: 'Integrations' },
    { id: 'notifications', icon: Bell, label: 'Notifications' },
    { id: 'account', icon: UserIcon, label: 'Account' },
    { id: 'danger', icon: AlertTriangle, label: 'Danger Zone', color: '#EF4444' },
  ];

  return (
    <div className="page-pad" style={{ display: 'flex', flexDirection: 'column', gap: '32px', maxWidth: '1000px', margin: '0 auto' }}>
      
      <div className="settings-header">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ fontSize: '26px', fontWeight: 800, color: '#0F172A', letterSpacing: '-0.5px' }}>Settings</div>
          <p style={{ fontSize: '14px', color: '#64748B', marginTop: '4px' }}>Manage your store profile, AI preferences, and integrations</p>
        </motion.div>
        
        {/* Profile Completion Bar */}
        <div className="settings-completion-bar" style={{ background: 'white', padding: '12px 20px', borderRadius: '16px', border: '1px solid #E2E8F0', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '13px', fontWeight: 700 }}>
            <span style={{ color: '#1E293B' }}>Profile Completion</span>
            <span style={{ color: completionPercent === 100 ? '#16A34A' : '#2563EB' }}>{completionPercent}%</span>
          </div>
          <div style={{ height: '6px', borderRadius: '99px', background: '#F1F5F9', overflow: 'hidden' }}>
            <motion.div initial={{ width: 0 }} animate={{ width: `${completionPercent}%` }} style={{ height: '100%', background: completionPercent === 100 ? '#16A34A' : 'linear-gradient(90deg, #3B82F6, #60A5FA)', borderRadius: '99px' }} />
          </div>
        </div>
      </div>

      <div className="settings-grid">
        
        {/* Sidebar Nav */}
        <div className="settings-tab-nav">
          {TABS.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 14px', borderRadius: '12px',
                background: activeTab === tab.id ? (tab.color ? '#FEF2F2' : '#EFF6FF') : 'transparent',
                color: activeTab === tab.id ? (tab.color || '#2563EB') : '#64748B',
                border: 'none', cursor: 'pointer', textAlign: 'left', fontWeight: activeTab === tab.id ? 700 : 600,
                fontSize: '13px', transition: 'all 0.2s', whiteSpace: 'nowrap', flexShrink: 0,
              }}>
              <tab.icon size={16} /> {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div style={{ position: 'relative' }}>
          
          <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

            {/* 1. Store Profile */}
            {activeTab === 'profile' && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} style={sectionCardStyle}>
                <div style={{ marginBottom: '24px' }}>
                  <div style={{ fontSize: '18px', fontWeight: 700, color: '#1E293B' }}>Store Profile</div>
                  <p style={{ fontSize: '13px', color: '#64748B' }}>These details feed into GrowthMitra AI to personalize your content.</p>
                </div>
              <div className="settings-form-2col">
                  <div><label style={labelStyle}>Shop / Brand Name</label><input type="text" name="shopName" value={formData.shopName} onChange={handleChange} placeholder="e.g. Shyam Sweets" style={inputStyle} /></div>
                  <div><label style={labelStyle}>City</label><input type="text" name="city" value={formData.city} onChange={handleChange} placeholder="e.g. Ahmedabad" style={inputStyle} /></div>
                  <div><label style={labelStyle}>Tagline</label><input type="text" name="tagline" value={formData.tagline} onChange={handleChange} placeholder="e.g. Taste of Tradition" style={inputStyle} /></div>
                  <div>
                    <label style={labelStyle}>Business Type</label>
                    <div style={{ position: 'relative' }}>
                      <select name="businessType" value={formData.businessType} onChange={handleChange} style={{ ...inputStyle, appearance: 'none' }}>
                        <option>Retail</option><option>Food & Beverage</option><option>Clothing</option><option>Jewellery</option><option>Service</option><option>Other</option>
                      </select>
                      <ChevronDown size={16} style={{ position: 'absolute', right: '16px', top: '14px', color: '#94A3B8', pointerEvents: 'none' }} />
                    </div>
                  </div>
                  <div><label style={labelStyle}>WhatsApp Number</label><input type="tel" name="whatsappNumber" value={formData.whatsappNumber} onChange={handleChange} placeholder="9876543210" style={inputStyle} /></div>
                  <div><label style={labelStyle}>Instagram Handle</label><input type="text" name="instagramHandle" value={formData.instagramHandle} onChange={handleChange} placeholder="@shyamsweets" style={inputStyle} /></div>
                </div>
              </motion.div>
            )}

            {/* 2. AI Preferences */}
            {activeTab === 'ai' && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} style={sectionCardStyle}>
                 <div style={{ marginBottom: '24px' }}>
                  <div style={{ fontSize: '18px', fontWeight: 700, color: '#1E293B' }}>AI Generation Preferences</div>
                  <p style={{ fontSize: '13px', color: '#64748B' }}>Customize how GrowthMitra writes your captions and strategies.</p>
                </div>
                
                <div className="settings-form-2col" style={{ marginBottom: '24px' }}>
                  <div>
                    <label style={labelStyle}>Default Language</label>
                    <select name="preferences.defaultLanguage" value={formData.preferences.defaultLanguage} onChange={handleChange} style={inputStyle}>
                      <option>English</option><option>Hinglish</option><option>Hindi</option><option>Gujarati</option>
                    </select>
                  </div>
                  <div>
                    <label style={labelStyle}>Target Audience</label>
                    <select name="preferences.defaultAudience" value={formData.preferences.defaultAudience} onChange={handleChange} style={inputStyle}>
                      <option>General Public</option><option>Young Adults</option><option>Women</option><option>Families</option>
                    </select>
                  </div>
                  <div>
                    <label style={labelStyle}>Brand Tone</label>
                    <select name="preferences.toneStyle" value={formData.preferences.toneStyle} onChange={handleChange} style={inputStyle}>
                      <option>Friendly & Casual</option><option>Professional</option><option>Exciting & Urgent</option><option>Luxury & Premium</option>
                    </select>
                  </div>
                </div>

                <div style={{ background: '#F8FAFC', borderRadius: '16px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', border: '1px solid #E2E8F0' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                    <input type="checkbox" name="preferences.includeShopName" checked={formData.preferences.includeShopName} onChange={handleChange} style={{ width: '18px', height: '18px', accentColor: '#2563EB' }} />
                    <span style={{ fontSize: '14px', fontWeight: 600, color: '#334155' }}>Always inject Shop Name in captions</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                    <input type="checkbox" name="preferences.includeEmojis" checked={formData.preferences.includeEmojis} onChange={handleChange} style={{ width: '18px', height: '18px', accentColor: '#2563EB' }} />
                    <span style={{ fontSize: '14px', fontWeight: 600, color: '#334155' }}>Use Emojis in generated content</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                    <input type="checkbox" name="preferences.locationHashtags" checked={formData.preferences.locationHashtags} onChange={handleChange} style={{ width: '18px', height: '18px', accentColor: '#2563EB' }} />
                    <span style={{ fontSize: '14px', fontWeight: 600, color: '#334155' }}>Generate city-specific hashtags (e.g. #DiwaliInAhmedabad)</span>
                  </label>
                </div>
              </motion.div>
            )}

            {/* 3. Integrations */}
            {activeTab === 'integrations' && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} style={sectionCardStyle}>
                <div style={{ marginBottom: '24px' }}>
                  <div style={{ fontSize: '18px', fontWeight: 700, color: '#1E293B' }}>Connected Apps</div>
                  <p style={{ fontSize: '13px', color: '#64748B' }}>Link external services to GrowthMitra.</p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {/* Gemini */}
                  <div className="integrations-row" style={{ padding: '20px', border: '1px solid #E2E8F0', borderRadius: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#F0FDF4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Sparkles size={24} color="#16A34A" /></div>
                      <div>
                        <div style={{ fontSize: '15px', fontWeight: 700, color: '#1E293B' }}>GrowthMitra AI</div>
                        <div style={{ fontSize: '13px', color: '#16A34A', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px', fontWeight: 600 }}><CheckCircle2 size={12} /> Connected (Built-in)</div>
                      </div>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="integrations-row" style={{ padding: '20px', border: '1px solid #E2E8F0', borderRadius: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#DCFCE7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><MessageSquare size={24} color="#22C55E" /></div>
                      <div>
                        <div style={{ fontSize: '15px', fontWeight: 700, color: '#1E293B' }}>WhatsApp Business (Twilio)</div>
                        <div style={{ fontSize: '13px', color: '#64748B', marginTop: '2px' }}>Send posters directly to customers</div>
                      </div>
                    </div>
                    <button type="button" onClick={() => toast('Twilio connect modal coming soon', { icon: '🚧' })} style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid #E2E8F0', background: 'white', fontWeight: 600, fontSize: '13px', cursor: 'pointer' }}>Connect</button>
                  </div>

                  {/* Instagram */}
                  <div className="integrations-row" style={{ padding: '20px', border: '1px solid #E2E8F0', borderRadius: '16px', opacity: 0.6 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#FCE7F3', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Camera size={24} color="#E11D48" /></div>
                      <div>
                        <div style={{ fontSize: '15px', fontWeight: 700, color: '#1E293B' }}>Instagram Graph API</div>
                        <div style={{ fontSize: '13px', color: '#64748B', marginTop: '2px' }}>Auto-post generated content</div>
                      </div>
                    </div>
                    <span style={{ fontSize: '11px', fontWeight: 800, padding: '4px 8px', borderRadius: '99px', background: '#F1F5F9', color: '#64748B' }}>COMING SOON</span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 4. Notifications */}
            {activeTab === 'notifications' && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} style={sectionCardStyle}>
                <div style={{ marginBottom: '24px' }}>
                  <div style={{ fontSize: '18px', fontWeight: 700, color: '#1E293B' }}>Notifications & Alerts</div>
                  <p style={{ fontSize: '13px', color: '#64748B' }}>Manage your email and system alerts.</p>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
                    <div>
                      <div style={{ fontSize: '15px', fontWeight: 600, color: '#1E293B' }}>30-Day Festival Reminders</div>
                      <div style={{ fontSize: '13px', color: '#64748B' }}>Get an email when a major festival is exactly 1 month away.</div>
                    </div>
                    <input type="checkbox" name="notifications.festivalReminders" checked={formData.notifications.festivalReminders} onChange={handleChange} style={{ width: '20px', height: '20px', accentColor: '#2563EB' }} />
                  </label>
                  <hr style={{ border: 'none', borderTop: '1px solid #E2E8F0' }} />
                  <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
                    <div>
                      <div style={{ fontSize: '15px', fontWeight: 600, color: '#1E293B' }}>Weekly AI Summary</div>
                      <div style={{ fontSize: '13px', color: '#64748B' }}>Receive a digest of your planned festivals and strategies.</div>
                    </div>
                    <input type="checkbox" name="notifications.weeklySummary" checked={formData.notifications.weeklySummary} onChange={handleChange} style={{ width: '20px', height: '20px', accentColor: '#2563EB' }} />
                  </label>
                  <hr style={{ border: 'none', borderTop: '1px solid #E2E8F0' }} />
                  <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
                    <div>
                      <div style={{ fontSize: '15px', fontWeight: 600, color: '#1E293B' }}>WhatsApp Broadcast Reports</div>
                      <div style={{ fontSize: '13px', color: '#64748B' }}>Get delivery stats for your Twilio campaigns.</div>
                    </div>
                    <input type="checkbox" name="notifications.whatsappReport" checked={formData.notifications.whatsappReport} onChange={handleChange} style={{ width: '20px', height: '20px', accentColor: '#2563EB' }} />
                  </label>
                </div>
              </motion.div>
            )}

            {/* 5. Account */}
            {activeTab === 'account' && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} style={sectionCardStyle}>
                 <div style={{ marginBottom: '24px' }}>
                  <div style={{ fontSize: '18px', fontWeight: 700, color: '#1E293B' }}>Account Settings</div>
                  <p style={{ fontSize: '13px', color: '#64748B' }}>Manage your login credentials.</p>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div className="settings-form-2col">
                    <div><label style={labelStyle}>Full Name</label><input type="text" name="name" value={formData.name} onChange={handleChange} style={inputStyle} required /></div>
                    <div><label style={labelStyle}>Email Address</label><input type="email" name="email" value={formData.email} onChange={handleChange} style={inputStyle} required /></div>
                  </div>
                  
                  <div style={{ marginTop: '16px' }}>
                    <div style={{ fontSize: '15px', fontWeight: 700, color: '#1E293B', marginBottom: '16px' }}>Change Password</div>
                  <div className="settings-form-2col">
                      <div><label style={labelStyle}>Current Password</label><input type="password" name="currentPassword" value={formData.currentPassword} onChange={handleChange} placeholder="Leave blank to keep current" style={inputStyle} /></div>
                      <div><label style={labelStyle}>New Password</label><input type="password" name="newPassword" value={formData.newPassword} onChange={handleChange} placeholder="New secure password" style={inputStyle} /></div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 6. Danger Zone */}
            {activeTab === 'danger' && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} style={{ ...sectionCardStyle, border: '1px solid #FECACA', background: '#FEF2F2' }}>
                 <div style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <ShieldAlert size={28} color="#DC2626" />
                  <div>
                    <div style={{ fontSize: '18px', fontWeight: 700, color: '#991B1B' }}>Danger Zone</div>
                    <p style={{ fontSize: '13px', color: '#B91C1C' }}>Irreversible and destructive actions.</p>
                  </div>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div className="integrations-row" style={{ padding: '20px', background: 'white', borderRadius: '16px', border: '1px solid #FECACA' }}>
                    <div>
                      <div style={{ fontSize: '15px', fontWeight: 700, color: '#1E293B' }}>Clear AI History</div>
                      <div style={{ fontSize: '13px', color: '#64748B', marginTop: '2px' }}>Deletes all saved strategies, posters, and records.</div>
                    </div>
                    <button type="button" onClick={handleClearHistory} disabled={isDeletingHistory} style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid #E2E8F0', background: 'white', color: '#1E293B', fontWeight: 600, fontSize: '13px', cursor: 'pointer' }}>{isDeletingHistory ? 'Clearing...' : 'Clear History'}</button>
                  </div>

                  <div className="integrations-row" style={{ padding: '20px', background: 'white', borderRadius: '16px', border: '1px solid #FECACA' }}>
                    <div>
                      <div style={{ fontSize: '15px', fontWeight: 700, color: '#DC2626' }}>Delete Account</div>
                      <div style={{ fontSize: '13px', color: '#64748B', marginTop: '2px' }}>Permanently delete your account and all associated data.</div>
                    </div>
                    <button type="button" onClick={handleDeleteAccount} disabled={isDeletingAccount} style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', background: '#EF4444', color: 'white', fontWeight: 600, fontSize: '13px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Trash2 size={14} /> {isDeletingAccount ? 'Deleting...' : 'Delete Account'}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Save Button floating at bottom if not in Danger Zone */}
            {activeTab !== 'danger' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
                <motion.button type="submit" disabled={isLoading}
                  whileHover={{ scale: 1.02, boxShadow: '0 8px 20px rgba(37,99,235,0.3)' }} whileTap={{ scale: 0.98 }}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                    background: 'linear-gradient(135deg, #2563EB, #1D4ED8)', color: 'white',
                    width: '100%', padding: '12px 32px', borderRadius: '12px', border: 'none', fontWeight: 700, fontSize: '15px',
                    cursor: isLoading ? 'not-allowed' : 'pointer', opacity: isLoading ? 0.7 : 1,
                    boxShadow: '0 4px 10px rgba(37,99,235,0.2)', transition: 'all 0.2s'
                  }}>
                  {isLoading ? 'Saving...' : <><Save size={18} /> Save Settings</>}
                </motion.button>
              </motion.div>
            )}

          </form>
        </div>
      </div>
    </div>
  );
};

export default Settings;
