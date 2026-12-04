import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import StatsCard from '../components/StatsCard';
import { LuMessageSquare, LuUsers, LuMessageCircle, LuTrendingUp, LuPlus, LuChevronRight } from 'react-icons/lu';

export default function Dashboard() {
  const [discussions, setDiscussions] = useState([]);
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([
      api.get('/discussions?status=approved'),
      api.get('/discussions/trending'),
    ]).then(([d, t]) => {
      setDiscussions(d.data);
      setTrending(t.data);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  const recent = discussions.slice(0, 5);

  return (
    <div style={{ color: '#FFFFFF' }}>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-lg font-bold">Dashboard</h1>
        <button onClick={() => navigate('/discussions/new')}
          className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg text-white transition-all"
          style={{ backgroundColor: '#0F766E' }}>
          <LuPlus size={14} /> New Discussion
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
        <StatsCard icon={LuMessageSquare} label="Total Discussions" value={discussions.length} color="#0F766E" bg="rgba(15,118,110,0.12)" />
        <StatsCard icon={LuUsers} label="Total Users" value={trending.length > 0 ? 'Active' : '-'} color="#F97316" bg="rgba(249,115,22,0.12)" />
        <StatsCard icon={LuMessageCircle} label="Trending Topics" value={trending.length} color="#22C55E" bg="rgba(34,197,94,0.12)" />
        <StatsCard icon={LuTrendingUp} label="Categories" value="4" color="#3B82F6" bg="rgba(59,130,246,0.12)" />
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        {/* Recent Discussions */}
        <div className="rounded-xl p-4" style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.06)' }}>
          <h3 className="text-sm font-bold mb-3">Recent Discussions</h3>
          {recent.length === 0 ? (
            <p className="text-xs" style={{ color: '#6B7280' }}>No discussions yet</p>
          ) : (
            <div className="space-y-2">
              {recent.map(d => (
                <div key={d.id} onClick={() => navigate(`/discussions/${d.id}`)}
                  className="flex items-start justify-between p-3 rounded-lg cursor-pointer transition-all"
                  style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold truncate">{d.title}</p>
                    <p className="text-[10px] mt-0.5" style={{ color: '#6B7280' }}>{d.author_name} · {new Date(d.created_at).toLocaleDateString()}</p>
                  </div>
                  <LuChevronRight size={14} style={{ color: '#6B7280' }} className="flex-shrink-0" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Trending */}
        <div className="rounded-xl p-4" style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.06)' }}>
          <h3 className="text-sm font-bold mb-3">Trending</h3>
          {trending.length === 0 ? (
            <p className="text-xs" style={{ color: '#6B7280' }}>No trending discussions</p>
          ) : (
            <div className="space-y-2">
              {trending.slice(0, 5).map(d => (
                <div key={d.id} onClick={() => navigate(`/discussions/${d.id}`)}
                  className="flex items-start justify-between p-3 rounded-lg cursor-pointer transition-all"
                  style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold truncate">{d.title}</p>
                    <p className="text-[10px] mt-0.5" style={{ color: '#F97316' }}>{d.author_name} · {d.comment_count || 0} comments</p>
                  </div>
                  <LuChevronRight size={14} style={{ color: '#6B7280' }} className="flex-shrink-0" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
