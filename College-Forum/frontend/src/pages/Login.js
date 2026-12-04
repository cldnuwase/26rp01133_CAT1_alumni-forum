import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { LuGraduationCap, LuEye, LuEyeOff, LuUsers, LuMessageSquare, LuBriefcase } from 'react-icons/lu';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      toast.success('Welcome back!');
      navigate('/dashboard');
    } catch (err) { toast.error(err.response?.data?.message || 'Login failed'); } finally { setLoading(false); }
  };

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: '#0B1220', color: '#FFFFFF' }}>
      <div className="hidden lg:flex flex-1 flex-col justify-center px-12 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0B1220 0%, #0F766E20 100%)' }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-80 h-80 rounded-full opacity-10" style={{ backgroundColor: '#0F766E', filter: 'blur(100px)' }} />
        </div>
        <div className="relative z-10">
          <Link to="/" className="flex items-center gap-2 mb-6">
            <LuGraduationCap size={28} style={{ color: '#22C55E' }} />
            <span className="text-xl font-bold" style={{ color: '#22C55E' }}>College Forum</span>
          </Link>
          <h2 className="text-2xl font-extrabold mb-3">Welcome Back</h2>
          <p className="text-sm leading-relaxed mb-6" style={{ color: '#9CA3AF' }}>Sign in to continue connecting with alumni, participating in discussions, and advancing your career.</p>
          <div className="flex gap-3">
            {[
              { icon: LuUsers, label: '500+ Alumni' },
              { icon: LuMessageSquare, label: '3K+ Discussions' },
              { icon: LuBriefcase, label: 'Career Mentorship' },
            ].map((s, i) => (
              <div key={i} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg" style={{ backgroundColor: 'rgba(15,118,110,0.1)', border: '1px solid rgba(15,118,110,0.2)' }}>
                <s.icon size={12} style={{ color: '#22C55E' }} />
                <span className="text-[10px]" style={{ color: '#D1D5DB' }}>{s.label}</span>
              </div>
            ))}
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
            <h2 className="text-base font-bold">Sign In</h2>
            <p className="text-xs mt-1" style={{ color: '#6B7280' }}>Access your account</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div><label className="block text-[11px] font-medium mb-1" style={{ color: '#9CA3AF' }}>Email</label><input type="email" required value={email} onChange={e => setEmail(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-lg outline-none" style={{ backgroundColor: '#0B1220', color: '#FFFFFF', border: '1px solid rgba(255,255,255,0.1)' }} /></div>
            <div><label className="block text-[11px] font-medium mb-1" style={{ color: '#9CA3AF' }}>Password</label>
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ backgroundColor: '#0B1220', border: '1px solid rgba(255,255,255,0.1)' }}>
                <input type={showPw ? 'text' : 'password'} required value={password} onChange={e => setPassword(e.target.value)}
                  className="w-full bg-transparent outline-none text-xs" style={{ color: '#FFFFFF' }} />
                <button type="button" onClick={() => setShowPw(!showPw)} style={{ color: '#6B7280' }}>{showPw ? <LuEyeOff size={14} /> : <LuEye size={14} />}</button>
              </div>
            </div>
            <button type="submit" disabled={loading}
              className="w-full py-2 text-xs font-semibold rounded-lg text-white transition-all" style={{ backgroundColor: '#0F766E' }}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
          <p className="text-xs text-center mt-4" style={{ color: '#6B7280' }}>Don't have an account? <Link to="/register" style={{ color: '#22C55E' }} className="font-medium">Join Now</Link></p>
        </div>
      </div>
    </div>
  );
}
