import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { LuGraduationCap, LuEye, LuEyeOff, LuUserPlus } from 'react-icons/lu';
import api from '../services/api';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'student' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/auth/register', form);
      toast.success('Registered! Please login.');
      navigate('/login');
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); } finally { setLoading(false); }
  };

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: '#0B1220', color: '#FFFFFF' }}>
      <div className="hidden lg:flex flex-1 flex-col justify-center px-12 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0B1220 0%, #0F766E20 100%)' }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full opacity-10" style={{ backgroundColor: '#0F766E', filter: 'blur(100px)' }} />
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-6">
            <LuGraduationCap size={28} style={{ color: '#22C55E' }} />
            <span className="text-xl font-bold" style={{ color: '#22C55E' }}>College Forum</span>
          </div>
          <h2 className="text-2xl font-extrabold mb-3">Join Our Community</h2>
          <p className="text-sm leading-relaxed" style={{ color: '#9CA3AF' }}>Connect with alumni, share knowledge, and build your professional network. Whether you're a student seeking guidance or an alumnus giving back, this platform is for you.</p>
          <div className="flex gap-4 mt-6">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ backgroundColor: 'rgba(15,118,110,0.1)', border: '1px solid rgba(15,118,110,0.2)' }}>
              <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(34,197,94,0.2)' }}><LuUserPlus size={12} style={{ color: '#22C55E' }} /></div>
              <span className="text-[11px]" style={{ color: '#D1D5DB' }}>Free to join</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-5 py-8">
        <div className="w-full max-w-sm rounded-xl p-6 shadow-2xl" style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="text-center mb-5">
            <div className="flex items-center justify-center gap-2 lg:hidden mb-3">
              <LuGraduationCap size={22} style={{ color: '#22C55E' }} />
              <span className="text-sm font-bold" style={{ color: '#22C55E' }}>College Forum</span>
            </div>
            <h2 className="text-base font-bold">Create Account</h2>
            <p className="text-xs mt-1" style={{ color: '#6B7280' }}>Join as a student or alumni</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div><label className="block text-[11px] font-medium mb-1" style={{ color: '#9CA3AF' }}>Full Name *</label><input type="text" required value={form.name} onChange={e => setForm({...form, name: e.target.value})}
              className="w-full px-3 py-2 text-xs rounded-lg outline-none" style={{ backgroundColor: '#0B1220', color: '#FFFFFF', border: '1px solid rgba(255,255,255,0.1)' }} /></div>
            <div><label className="block text-[11px] font-medium mb-1" style={{ color: '#9CA3AF' }}>Email *</label><input type="email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})}
              className="w-full px-3 py-2 text-xs rounded-lg outline-none" style={{ backgroundColor: '#0B1220', color: '#FFFFFF', border: '1px solid rgba(255,255,255,0.1)' }} /></div>
            <div><label className="block text-[11px] font-medium mb-1" style={{ color: '#9CA3AF' }}>Password *</label>
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ backgroundColor: '#0B1220', border: '1px solid rgba(255,255,255,0.1)' }}>
                <input type={showPw ? 'text' : 'password'} required value={form.password} onChange={e => setForm({...form, password: e.target.value})}
                  className="w-full bg-transparent outline-none text-xs" style={{ color: '#FFFFFF' }} />
                <button type="button" onClick={() => setShowPw(!showPw)} style={{ color: '#6B7280' }}>{showPw ? <LuEyeOff size={14} /> : <LuEye size={14} />}</button>
              </div>
            </div>
            <div><label className="block text-[11px] font-medium mb-1" style={{ color: '#9CA3AF' }}>I am a</label>
              <select value={form.role} onChange={e => setForm({...form, role: e.target.value})}
                className="w-full px-3 py-2 text-xs rounded-lg outline-none" style={{ backgroundColor: '#0B1220', color: '#FFFFFF', border: '1px solid rgba(255,255,255,0.1)' }}>
                <option value="student">Student</option><option value="alumni">Alumni</option>
              </select>
            </div>
            <button type="submit" disabled={loading}
              className="w-full py-2 text-xs font-semibold rounded-lg text-white transition-all" style={{ backgroundColor: '#0F766E' }}>
              {loading ? 'Creating...' : 'Create Account'}</button>
          </form>
          <p className="text-xs text-center mt-4" style={{ color: '#6B7280' }}>Already have an account? <Link to="/login" style={{ color: '#22C55E' }} className="font-medium">Sign In</Link></p>
        </div>
      </div>
    </div>
  );
}
