import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getImageUrl } from '../services/api';
import { LuLayoutDashboard, LuMessageSquare, LuGrid, LuBell, LuUser, LuSettings, LuLogOut, LuMenu, LuSearch, LuX, LuGraduationCap, LuChevronDown } from 'react-icons/lu';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LuLayoutDashboard },
  { path: '/discussions', label: 'Discussions', icon: LuMessageSquare },
  { path: '/categories', label: 'Categories', icon: LuGrid },
  { path: '/notifications', label: 'Notifications', icon: LuBell },
  { path: '/settings', label: 'Settings', icon: LuSettings },
];

export default function MainLayout({ children }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div className="flex flex-col min-h-screen" style={{ backgroundColor: '#0B1220' }}>
      {/* Top bar - full width */}
      <header className="flex items-center gap-3 px-4 lg:px-6 py-2.5 sticky top-0 z-50 w-full" style={{ backgroundColor: '#0B1220', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="flex items-center gap-2 lg:hidden">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ color: '#9CA3AF' }}>
            {sidebarOpen ? <LuX size={18} /> : <LuMenu size={18} />}
          </button>
        </div>

        <div className="flex items-center gap-2 mr-auto">
          <LuGraduationCap size={20} style={{ color: '#22C55E' }} />
          <span className="text-sm font-bold hidden sm:inline" style={{ color: '#22C55E' }}>College Forum</span>
        </div>

        {/* Search */}
        <div className="flex items-center gap-2 flex-1 max-w-md px-3 py-1.5 rounded-lg" style={{ backgroundColor: '#111827', border: '1px solid #22C55E', boxShadow: '0 0 12px rgba(34, 197, 94, 0.25)' }}>
          <LuSearch size={13} style={{ color: '#22C55E' }} />
          <input type="text" placeholder="Search discussions..." className="w-full bg-transparent outline-none text-xs" style={{ color: '#D1D5DB' }} />
        </div>

        {/* Language */}
        <div className="relative">
          <button onClick={() => setLangOpen(!langOpen)} className="flex items-center gap-1 px-2 py-1 rounded text-xs font-medium" style={{ color: '#9CA3AF' }}>
            EN <LuChevronDown size={10} />
          </button>
        </div>

        {/* Profile */}
        <div className="relative" ref={profileRef}>
          <button onClick={() => setProfileOpen(!profileOpen)}
            className="w-7 h-7 rounded-full overflow-hidden"
            style={{ border: '2px solid #22C55E', boxShadow: '0 0 10px rgba(34,197,94,0.3)' }}>
            <img src={getImageUrl(user?.profile_image)} alt="" className="w-full h-full object-cover" />
          </button>
          {profileOpen && (
            <div className="absolute right-0 top-full mt-2 w-44 rounded-lg shadow-2xl py-1 z-50" style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div className="px-3 py-2 border-b text-xs" style={{ color: '#9CA3AF', borderColor: 'rgba(255,255,255,0.06)' }}>{user?.email}</div>
              <button onClick={() => { setProfileOpen(false); navigate('/settings'); }} className="flex items-center gap-2 w-full px-3 py-2 text-xs hover:opacity-80" style={{ color: '#D1D5DB' }}><LuUser size={13} /> Profile</button>
              <button onClick={() => { setProfileOpen(false); setShowLogoutConfirm(true); }} className="flex items-center gap-2 w-full px-3 py-2 text-xs hover:opacity-80" style={{ color: '#EF4444' }}><LuLogOut size={13} /> Logout</button>
            </div>
          )}
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className={`fixed lg:static inset-y-0 left-0 z-40 w-56 transform transition-transform duration-200 lg:translate-x-0 flex flex-col pt-14 lg:pt-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`} style={{ backgroundColor: '#111827', borderRight: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="px-2 pt-14 lg:pt-3">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg mb-2" style={{ backgroundColor: '#0B1220', border: '1px solid #22C55E', boxShadow: '0 0 12px rgba(34, 197, 94, 0.25)' }}>
              <LuSearch size={13} style={{ color: '#6B7280' }} />
              <input type="text" placeholder="Search discussions..."
                onKeyDown={e => { if (e.key === 'Enter' && e.target.value.trim()) { navigate(`/discussions?search=${encodeURIComponent(e.target.value.trim())}`); setSidebarOpen(false); e.target.value = ''; } }}
                className="w-full bg-transparent outline-none text-xs" style={{ color: '#D1D5DB' }} />
            </div>
          </div>
          <nav className="flex-1 px-2 pb-3 space-y-1 overflow-y-auto">
            {navItems.map(({ path, label, icon: Icon }) => {
              const active = location.pathname === path;
              return (
                <Link key={path} to={path}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all"
                  style={{ backgroundColor: active ? '#0F766E' : 'transparent', color: active ? '#FFFFFF' : '#9CA3AF' }}
                  onClick={() => setSidebarOpen(false)}>
                  <Icon size={15} /> {label}
                </Link>
              );
            })}
          </nav>
          <div className="px-3 py-3 border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
            <button onClick={() => setShowLogoutConfirm(true)} className="flex items-center gap-2.5 w-full px-3 py-2 rounded-lg text-xs font-medium transition-all" style={{ color: '#9CA3AF' }}>
              <LuLogOut size={15} /> Logout
            </button>
          </div>
        </aside>

        {/* Overlay */}
        {sidebarOpen && <div className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />}

        {/* Page content */}
        <main className="flex-1 p-4 lg:p-5 overflow-y-auto">{children}</main>
      </div>

      {/* Logout confirm */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}>
          <div className="w-full max-w-xs rounded-xl p-5 text-center" style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-3" style={{ backgroundColor: 'rgba(239,68,68,0.15)' }}>
              <LuLogOut size={18} style={{ color: '#EF4444' }} />
            </div>
            <h3 className="text-sm font-bold mb-1">Confirm Logout</h3>
            <p className="text-xs mb-4" style={{ color: '#9CA3AF' }}>Are you sure you want to logout?</p>
            <div className="flex gap-2">
              <button onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 py-2 text-xs font-semibold rounded-lg transition-all"
                style={{ backgroundColor: 'rgba(255,255,255,0.06)', color: '#D1D5DB' }}>Cancel</button>
              <button onClick={() => { logout(); navigate('/'); }}
                className="flex-1 py-2 text-xs font-semibold rounded-lg text-white transition-all"
                style={{ backgroundColor: '#EF4444' }}>Logout</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
