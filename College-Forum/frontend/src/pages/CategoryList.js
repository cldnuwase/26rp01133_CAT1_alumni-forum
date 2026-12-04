import React, { useState, useEffect } from 'react';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import { useNavigate } from 'react-router-dom';
import { LuBookOpen, LuBriefcase, LuMonitor, LuAward, LuGrid, LuMessageSquare } from 'react-icons/lu';

const iconMap = { LuBookOpen, LuBriefcase, LuMonitor, LuAward, LuGrid, LuMessageSquare };

export default function CategoryList() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/categories').then(r => setData(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div style={{ color: '#FFFFFF' }}>
      <h1 className="text-lg font-bold mb-4">Categories</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {data.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center col-span-full rounded-xl" style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.06)' }}>
            <LuGrid size={36} style={{ color: '#374151' }} />
            <p className="text-sm mt-2" style={{ color: '#6B7280' }}>No categories yet</p>
          </div>
        ) : (
          data.map(cat => {
            const Icon = iconMap[cat.icon] || LuGrid;
            return (
              <div key={cat.id} onClick={() => navigate(`/discussions?category=${cat.id}`)}
                className="rounded-xl p-4 cursor-pointer transition-all hover:opacity-80"
                style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(15,118,110,0.12)' }}>
                    <Icon size={18} style={{ color: '#22C55E' }} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold">{cat.name}</h3>
                    <p className="text-[10px]" style={{ color: '#6B7280' }}>{cat.description || 'No description'}</p>
                    <p className="text-[10px] mt-0.5" style={{ color: '#22C55E' }}>{cat.discussion_count || 0} discussions</p>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
