import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LuGraduationCap, LuMessageSquare, LuBriefcase, LuShield, LuBell, LuLock, LuUsers, LuBookOpen, LuAward, LuChevronRight, LuStar, LuQuote, LuArrowRight } from 'react-icons/lu';

export default function Landing() {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState('home');

  useEffect(() => {
    const hash = window.location.hash?.replace('#', '') || 'home';
    setActiveNav(hash);
    const onScroll = () => {
      const sections = ['features', 'testimonials'];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 150) {
          setActiveNav(id);
        }
      }
    };
    const onHashChange = () => setActiveNav(window.location.hash?.replace('#', '') || 'home');
    window.addEventListener('scroll', onScroll);
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  return (
    <div style={{ backgroundColor: '#0B1220', color: '#FFFFFF', minHeight: '100vh' }}>
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <LuGraduationCap size={22} style={{ color: '#22C55E' }} />
          <span className="text-sm font-bold" style={{ color: '#22C55E' }}>College Forum</span>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <Link to="/" onClick={() => setActiveNav('home')}
            className="text-xs font-medium relative" style={{ color: activeNav === 'home' ? '#FFFFFF' : '#9CA3AF' }}>
            Home
            {activeNav === 'home' && <span className="absolute bottom-[-2px] left-0 right-0 h-[1.5px]" style={{ backgroundColor: '#22C55E' }} />}
          </Link>
          <a href="#features" onClick={() => setActiveNav('features')}
            className="text-xs font-medium relative" style={{ color: activeNav === 'features' ? '#FFFFFF' : '#9CA3AF' }}>
            Features
            {activeNav === 'features' && <span className="absolute bottom-[-2px] left-0 right-0 h-[1.5px]" style={{ backgroundColor: '#22C55E' }} />}
          </a>
          <a href="#testimonials" onClick={() => setActiveNav('testimonials')}
            className="text-xs font-medium relative" style={{ color: activeNav === 'testimonials' ? '#FFFFFF' : '#9CA3AF' }}>
            Testimonials
            {activeNav === 'testimonials' && <span className="absolute bottom-[-2px] left-0 right-0 h-[1.5px]" style={{ backgroundColor: '#22C55E' }} />}
          </a>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="text-xs font-medium" style={{ color: '#D1D5DB' }}>Sign In</Link>
          <button onClick={() => navigate('/register')} className="px-4 py-1.5 text-xs font-semibold rounded-full text-white" style={{ backgroundColor: '#F97316' }}>Get Started</button>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex items-center px-6 max-w-7xl mx-auto" style={{ minHeight: '50vh' }}>
        <div className="flex-1">
          <div className="inline-block px-2 py-0.5 text-[9px] font-semibold rounded-full mb-3" style={{ backgroundColor: 'rgba(15,118,110,0.2)', color: '#22C55E', border: '1px solid rgba(15,118,110,0.4)' }}>
            College Forum with Alumni
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold leading-tight mb-3">
            Connect with Alumni,<br />Learn from Experience,<br />
            <span style={{ color: '#22C55E' }}>Build Your Future</span>
          </h1>
          <p className="text-xs leading-relaxed max-w-lg mb-4" style={{ color: '#9CA3AF' }}>
            A platform where students and alumni connect, discuss academics, share career advice, and build professional relationships — all in a safe, moderated environment.
          </p>
          <div className="flex gap-3">
            <button onClick={() => navigate('/register')} className="px-5 py-2 text-xs font-semibold rounded-full text-white" style={{ backgroundColor: '#F97316' }}>Get Started</button>
            <button onClick={() => navigate('/login')} className="px-5 py-2 text-xs font-semibold rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.06)', color: '#D1D5DB' }}>Sign In</button>
          </div>
        </div>
        <div className="hidden lg:flex flex-1 justify-center relative">
          <div className="w-72 h-72 rounded-2xl overflow-hidden shadow-2xl relative" style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
            <img src="/image/refugee.jpg" alt="College Forum" className="w-full h-full object-cover" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(15,118,110,0.3) 0%, transparent 50%, rgba(249,115,22,0.2) 100%)' }} />
          </div>
          {/* Floating cards */}
          <div className="absolute top-8 -right-4 px-3 py-2 rounded-lg shadow-lg" style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.08)' }}>
            <p className="text-[10px] font-semibold" style={{ color: '#22C55E' }}>500+ Alumni</p>
          </div>
          <div className="absolute bottom-12 -left-6 px-3 py-2 rounded-lg shadow-lg" style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.08)' }}>
            <p className="text-[10px] font-semibold" style={{ color: '#F97316' }}>1000+ Students</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-6 py-16 max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-lg font-extrabold">Platform Features</h2>
          <p className="text-xs mt-1" style={{ color: '#6B7280' }}>Everything you need to connect, learn, and grow</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {[
            { icon: LuUsers, title: 'Alumni Networking', desc: 'Connect with graduates from different industries and career paths.', color: '#0F766E' },
            { icon: LuMessageSquare, title: 'Discussion Forums', desc: 'Ask questions, share knowledge, and engage in academic discussions.', color: '#F97316' },
            { icon: LuBriefcase, title: 'Career Guidance', desc: 'Get mentorship, career advice, and internship opportunities.', color: '#22C55E' },
            { icon: LuShield, title: 'Content Filtering', desc: 'AI-powered automatic moderation of inappropriate content.', color: '#3B82F6' },
            { icon: LuBell, title: 'Real-time Notifications', desc: 'Instant alerts for replies, mentions, and community updates.', color: '#8B5CF6' },
            { icon: LuLock, title: 'Secure Authentication', desc: 'JWT-based secure login and role-based access control.', color: '#EC4899' },
            { icon: LuBookOpen, title: 'Academic Resources', desc: 'Access study materials, research papers, and learning resources.', color: '#F59E0B' },
            { icon: LuAward, title: 'Opportunities Board', desc: 'Discover jobs, internships, and scholarships posted by alumni.', color: '#14B8A6' },
          ].map((f, i) => (
            <div key={i} className="rounded-xl p-4 transition-all duration-300" style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-3" style={{ backgroundColor: `${f.color}15` }}>
                <f.icon size={16} style={{ color: f.color }} />
              </div>
              <h3 className="text-xs font-bold mb-1">{f.title}</h3>
              <p className="text-[10px] leading-relaxed" style={{ color: '#6B7280' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Statistics */}
      <section className="px-6 py-12" style={{ backgroundColor: '#0B1220' }}>
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'Total Students', value: '1,200+' },
            { label: 'Total Alumni', value: '500+' },
            { label: 'Questions Asked', value: '3,500+' },
            { label: 'Discussions', value: '2,800+' },
          ].map((s, i) => (
            <div key={i} className="text-center p-4 rounded-xl" style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.06)' }}>
              <p className="text-xl font-bold" style={{ color: '#22C55E' }}>{s.value}</p>
              <p className="text-[10px] mt-1" style={{ color: '#9CA3AF' }}>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="px-6 py-16 max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-lg font-extrabold">What People Say</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { name: 'Sarah K.', role: 'Student', text: 'The mentorship program connected me with an alumnus who helped me land my dream internship!' },
            { name: 'James M.', role: 'Alumni', text: 'Giving back to my college community through this platform has been an incredibly rewarding experience.' },
            { name: 'Dr. Anne W.', role: 'Faculty', text: 'This platform bridges the gap between academic learning and professional development beautifully.' },
          ].map((t, i) => (
            <div key={i} className="rounded-xl p-5" style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.06)' }}>
              <LuQuote size={16} style={{ color: '#0F766E' }} className="mb-2" />
              <p className="text-[11px] leading-relaxed mb-3" style={{ color: '#D1D5DB' }}>"{t.text}"</p>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold" style={{ backgroundColor: '#0F766E', color: '#FFFFFF' }}>{t.name[0]}</div>
                <div><p className="text-xs font-semibold">{t.name}</p><p className="text-[10px]" style={{ color: '#6B7280' }}>{t.role}</p></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8" style={{ backgroundColor: '#111827', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          <div><div className="flex items-center gap-2 mb-3"><LuGraduationCap size={18} style={{ color: '#22C55E' }} /><span className="text-xs font-bold" style={{ color: '#22C55E' }}>College Forum</span></div><p className="text-[10px]" style={{ color: '#6B7280' }}>Connecting students and alumni for academic and professional growth.</p></div>
          {[
            { title: 'Quick Links', items: ['About', 'Features', 'Testimonials'] },
            { title: 'Support', items: ['Help Center', 'Privacy Policy', 'Terms & Conditions'] },
            { title: 'Community', items: ['Students', 'Alumni', 'Faculty'] },
          ].map((col, i) => (
            <div key={i}><h4 className="text-xs font-bold mb-2">{col.title}</h4><div className="space-y-1">{col.items.map((item, j) => <p key={j} className="text-[10px]" style={{ color: '#6B7280' }}>{item}</p>)}</div></div>
          ))}
        </div>
        <div className="text-center mt-6 pt-4 text-[10px]" style={{ color: '#6B7280', borderTop: '1px solid rgba(255,255,255,0.06)' }}>© 2024 College Forum. All rights reserved.</div>
      </footer>
    </div>
  );
}
