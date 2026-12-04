import React from 'react';

export default function StatsCard({ icon: Icon, label, value, color = '#0F766E', bg = 'rgba(15,118,110,0.12)' }) {
  return (
    <div className="rounded-xl p-4 transition-all duration-300" style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="flex items-center justify-between mb-3">
        <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: bg }}>
          {Icon && <Icon size={16} style={{ color }} />}
        </div>
      </div>
      <p className="text-lg font-bold">{value ?? '-'}</p>
      <p className="text-[11px] mt-0.5" style={{ color: '#9CA3AF' }}>{label}</p>
    </div>
  );
}
