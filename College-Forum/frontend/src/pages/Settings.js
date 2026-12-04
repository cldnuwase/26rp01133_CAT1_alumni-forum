import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { toast } from 'react-toastify';
import { getImageUrl } from '../services/api';
import { LuUser, LuKey, LuSettings, LuSave, LuCamera, LuRefreshCw } from 'react-icons/lu';

export default function Settings() {
  const { user, refreshUser } = useAuth();
  const [tab, setTab] = useState('profile');
  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    program: user?.program || '',
    year_of_study: user?.year_of_study || '',
    interests: user?.interests || '',
    company: user?.company || '',
    position: user?.position || '',
    skills: user?.skills || '',
    graduation_year: user?.graduation_year || '',
  });
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(user?.profile_image || null);
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '' });
  const [systemSettings, setSystemSettings] = useState({});
  const [loadingSettings, setLoadingSettings] = useState(false);

  useEffect(() => {
    if (tab === 'system' && user?.role === 'admin') {
      setLoadingSettings(true);
      api.get('/settings').then(res => {
        const flattened = {};
        Object.entries(res.data).forEach(([k, v]) => { flattened[k] = v.value; });
        setSystemSettings(flattened);
      }).catch(() => toast.error('Failed to load settings'))
        .finally(() => setLoadingSettings(false));
    }
  }, [tab, user]);

  const handleUpdateSettings = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put('/settings', { settings: systemSettings });
      toast.success('System settings updated');
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      const fd = new FormData();
      Object.entries(profileForm).forEach(([k, v]) => fd.append(k, v));
      if (profilePhoto) fd.append('photo', profilePhoto);
      const res = await api.put('/auth/profile', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      if (res.data?.user?.profile_image) setPhotoPreview(res.data.user.profile_image);
      setProfilePhoto(null);
      await refreshUser();
      toast.success('Profile updated');
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) { setProfilePhoto(file); setPhotoPreview(URL.createObjectURL(file)); }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    try { await api.put('/auth/change-password', passwordForm); toast.success('Password changed'); setPasswordForm({ currentPassword: '', newPassword: '' }); }
    catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
  };

  const inputStyle = {
    backgroundColor: '#0B1220', color: '#FFFFFF', border: '1px solid rgba(255,255,255,0.1)',
    width: '100%', padding: '8px 12px', fontSize: '12px', borderRadius: '8px', outline: 'none'
  };
  const labelStyle = { display: 'block', fontSize: '11px', fontWeight: 500, color: '#9CA3AF', marginBottom: '4px' };

  return (
    <div style={{ color: '#FFFFFF' }}>
      <h1 className="text-lg font-bold mb-4">Settings</h1>

      <div className="flex gap-2 mb-4">
        {[
          { key: 'profile', icon: LuUser, label: 'Profile' },
          { key: 'security', icon: LuKey, label: 'Security' },
          ...(user?.role === 'admin' ? [{ key: 'system', icon: LuSettings, label: 'System' }] : []),
        ].map(({ key, icon: Icon, label }) => (
          <button key={key} onClick={() => setTab(key)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-medium transition-all"
            style={{ backgroundColor: tab === key ? '#0F766E' : 'rgba(255,255,255,0.06)', color: tab === key ? '#FFFFFF' : '#9CA3AF' }}>
            <Icon size={13} /> {label}
          </button>
        ))}
      </div>

      {tab === 'profile' && (
        <div className="rounded-xl p-4 max-w-lg" style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.06)' }}>
          <h3 className="text-sm font-bold mb-3">Profile Settings</h3>
          <form onSubmit={handleUpdateProfile} className="space-y-3">
            <div className="flex flex-col items-center gap-3 mb-3">
              <div className="w-20 h-20 rounded-full overflow-hidden" style={{ border: '2px solid #22C55E', boxShadow: '0 0 12px rgba(34,197,94,0.25)' }}>
                <img src={photoPreview ? getImageUrl(photoPreview) : '/image/head.png'} alt="" className="w-full h-full object-cover" />
              </div>
              <label className="flex items-center gap-1 cursor-pointer px-3 py-1.5 text-[10px] font-medium rounded-lg transition-all" style={{ backgroundColor: 'rgba(15,118,110,0.2)', color: '#22C55E' }}>
                <LuCamera size={11} /> <input type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" /> Change Photo
              </label>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2"><label style={labelStyle}>Name *</label><input type="text" required value={profileForm.name} onChange={e => setProfileForm({...profileForm, name: e.target.value})} style={inputStyle} /></div>
              <div><label style={labelStyle}>Program</label><input type="text" value={profileForm.program} onChange={e => setProfileForm({...profileForm, program: e.target.value})} style={inputStyle} /></div>
              <div><label style={labelStyle}>Year of Study</label><input type="text" value={profileForm.year_of_study} onChange={e => setProfileForm({...profileForm, year_of_study: e.target.value})} style={inputStyle} /></div>
              <div><label style={labelStyle}>Company</label><input type="text" value={profileForm.company} onChange={e => setProfileForm({...profileForm, company: e.target.value})} style={inputStyle} /></div>
              <div><label style={labelStyle}>Position</label><input type="text" value={profileForm.position} onChange={e => setProfileForm({...profileForm, position: e.target.value})} style={inputStyle} /></div>
              <div><label style={labelStyle}>Graduation Year</label><input type="text" value={profileForm.graduation_year} onChange={e => setProfileForm({...profileForm, graduation_year: e.target.value})} style={inputStyle} /></div>
              <div className="col-span-2"><label style={labelStyle}>Interests</label><textarea value={profileForm.interests} onChange={e => setProfileForm({...profileForm, interests: e.target.value})} style={{ ...inputStyle, resize: 'none' }} rows="2" /></div>
              <div className="col-span-2"><label style={labelStyle}>Skills</label><textarea value={profileForm.skills} onChange={e => setProfileForm({...profileForm, skills: e.target.value})} style={{ ...inputStyle, resize: 'none' }} rows="2" /></div>
            </div>
            <button type="submit" className="flex items-center justify-center gap-1.5 w-full py-2 text-xs font-semibold rounded-lg text-white transition-all" style={{ backgroundColor: '#0F766E' }}><LuSave size={13} /> Update Profile</button>
          </form>
        </div>
      )}

      {tab === 'security' && (
        <div className="rounded-xl p-4 max-w-lg" style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.06)' }}>
          <h3 className="text-sm font-bold mb-3">Change Password</h3>
          <form onSubmit={handleChangePassword} className="space-y-3">
            <div><label style={labelStyle}>Current Password</label><input type="password" required value={passwordForm.currentPassword} onChange={e => setPasswordForm({...passwordForm, currentPassword: e.target.value})} style={inputStyle} /></div>
            <div><label style={labelStyle}>New Password</label><input type="password" required value={passwordForm.newPassword} onChange={e => setPasswordForm({...passwordForm, newPassword: e.target.value})} style={inputStyle} /></div>
            <button type="submit" className="flex items-center justify-center gap-1.5 w-full py-2 text-xs font-semibold rounded-lg text-white transition-all" style={{ backgroundColor: '#0F766E' }}><LuSave size={13} /> Change Password</button>
          </form>
        </div>
      )}

      {tab === 'system' && (
        <div className="rounded-xl p-4 max-w-lg" style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.06)' }}>
          <h3 className="text-sm font-bold mb-3">System Settings</h3>
          {loadingSettings ? (
            <div className="flex justify-center py-8"><LuRefreshCw size={20} className="animate-spin" style={{ color: '#0F766E' }} /></div>
          ) : (
            <form onSubmit={handleUpdateSettings} className="space-y-3">
              <div><label style={labelStyle}>Site Name</label><input type="text" value={systemSettings.site_name || ''} onChange={e => setSystemSettings({...systemSettings, site_name: e.target.value})} style={inputStyle} /></div>
              <div><label style={labelStyle}>Site Description</label><textarea value={systemSettings.site_description || ''} onChange={e => setSystemSettings({...systemSettings, site_description: e.target.value})} style={{ ...inputStyle, resize: 'none' }} rows="2" /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label style={labelStyle}>Allow Registration</label>
                  <select value={systemSettings.allow_registration || 'true'} onChange={e => setSystemSettings({...systemSettings, allow_registration: e.target.value})} style={inputStyle}>
                    <option value="true">Enabled</option>
                    <option value="false">Disabled</option>
                  </select>
                </div>
                <div><label style={labelStyle}>Enable Notifications</label>
                  <select value={systemSettings.enable_notifications || 'true'} onChange={e => setSystemSettings({...systemSettings, enable_notifications: e.target.value})} style={inputStyle}>
                    <option value="true">Enabled</option>
                    <option value="false">Disabled</option>
                  </select>
                </div>
              </div>
              <div><label style={labelStyle}>Default User Role</label>
                <select value={systemSettings.default_user_role || 'student'} onChange={e => setSystemSettings({...systemSettings, default_user_role: e.target.value})} style={inputStyle}>
                  <option value="student">Student</option>
                  <option value="alumni">Alumni</option>
                </select>
              </div>
              <button type="submit" className="flex items-center justify-center gap-1.5 w-full py-2 text-xs font-semibold rounded-lg text-white transition-all" style={{ backgroundColor: '#0F766E' }}><LuSave size={13} /> Save Settings</button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
