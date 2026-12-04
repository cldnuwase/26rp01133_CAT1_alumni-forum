import React, { useState, useEffect } from 'react';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import { toast } from 'react-toastify';
import { LuBell, LuCheck, LuBellOff, LuMessageSquare, LuUserPlus, LuInfo, LuCheckCheck } from 'react-icons/lu';

export default function NotificationList() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetch = () => {
    setLoading(true);
    api.get('/notifications').then(r => setNotifications(r.data)).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { fetch(); }, []);

  const handleMarkRead = async (id) => {
    try {
      await api.patch(`/notifications/${id}/read`);
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, is_read: true } : n));
    } catch { toast.error('Failed'); }
  };

  const handleMarkAllRead = async () => {
    try {
      await api.patch('/notifications/read-all');
      setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
      toast.success('All marked as read');
    } catch { toast.error('Failed'); }
  };

  const typeIcon = (type) => {
    const icons = { reply: LuMessageSquare, mention: LuUserPlus, system: LuInfo };
    const Icon = icons[type] || LuBell;
    return <Icon size={16} />;
  };

  const typeColor = (type) => {
    const colors = { reply: '#22C55E', mention: '#3B82F6', system: '#F97316' };
    return colors[type] || '#9CA3AF';
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div style={{ color: '#FFFFFF' }}>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-lg font-bold">Notifications</h1>
        <button onClick={handleMarkAllRead}
          className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-all"
          style={{ backgroundColor: 'rgba(255,255,255,0.06)', color: '#9CA3AF' }}>
          <LuCheckCheck size={13} /> Mark All Read
        </button>
      </div>

      <div className="space-y-2">
        {notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center rounded-xl" style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.06)' }}>
            <LuBellOff size={36} style={{ color: '#374151' }} />
            <p className="text-sm mt-2" style={{ color: '#6B7280' }}>No notifications</p>
          </div>
        ) : (
          notifications.map(n => (
            <div key={n.id} onClick={() => !n.is_read && handleMarkRead(n.id)}
              className="flex items-start gap-3 rounded-xl p-4 cursor-pointer transition-all"
              style={{
                backgroundColor: !n.is_read ? 'rgba(15,118,110,0.08)' : '#111827',
                border: !n.is_read ? '1px solid rgba(15,118,110,0.3)' : '1px solid rgba(255,255,255,0.06)',
                borderLeft: !n.is_read ? '3px solid #0F766E' : '1px solid rgba(255,255,255,0.06)'
              }}>
              <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${typeColor(n.type)}15` }}>
                <span style={{ color: typeColor(n.type) }}>{typeIcon(n.type)}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-xs font-semibold" style={{ color: !n.is_read ? '#FFFFFF' : '#9CA3AF' }}>{n.title}</h4>
                  <span className="text-[10px] whitespace-nowrap" style={{ color: '#6B7280' }}>{new Date(n.created_at).toLocaleString()}</span>
                </div>
                <p className="text-xs mt-1" style={{ color: '#6B7280' }}>{n.message}</p>
              </div>
              {!n.is_read && (
                <button onClick={(e) => { e.stopPropagation(); handleMarkRead(n.id); }}
                  className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-all"
                  style={{ backgroundColor: 'rgba(34,197,94,0.15)' }}>
                  <LuCheck size={12} style={{ color: '#22C55E' }} />
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
