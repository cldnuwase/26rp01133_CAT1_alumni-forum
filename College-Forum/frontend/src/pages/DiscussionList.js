import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import { toast } from 'react-toastify';
import { LuPlus, LuX, LuSearch, LuMessageSquare, LuMessageCircle, LuEye, LuTrash2, LuPencil, LuFilter } from 'react-icons/lu';

export default function DiscussionList() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const navigate = useNavigate();

  const fetch = () => {
    setLoading(true);
    api.get('/discussions?status=approved').then(r => setData(r.data)).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { fetch(); }, []);

  const handleDelete = async (id) => {
    try { await api.delete(`/discussions/${id}`); toast.success('Deleted'); fetch(); } catch { toast.error('Failed'); }
  };

  const filtered = data.filter(d =>
    d.title?.toLowerCase().includes(search.toLowerCase()) ||
    d.author_name?.toLowerCase().includes(search.toLowerCase()) ||
    d.category_name?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <LoadingSpinner />;

  return (
    <div style={{ color: '#FFFFFF' }}>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-lg font-bold">Discussions</h1>
        <button onClick={() => navigate('/discussions/new')}
          className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg text-white transition-all"
          style={{ backgroundColor: '#0F766E' }}>
          <LuPlus size={14} /> New Discussion
        </button>
      </div>

      <div className="flex items-center gap-2 px-3 py-2 rounded-lg mb-4 max-w-md" style={{ backgroundColor: '#111827', border: '1px solid #22C55E', boxShadow: '0 0 12px rgba(34, 197, 94, 0.25)' }}>
        <LuSearch size={13} style={{ color: '#22C55E' }} />
        <input type="text" placeholder="Search discussions..." value={search} onChange={e => setSearch(e.target.value)}
          className="w-full bg-transparent outline-none text-xs" style={{ color: '#D1D5DB' }} />
        {search && <button onClick={() => setSearch('')} style={{ color: '#6B7280' }} className="hover:text-white"><LuX size={13} /></button>}
      </div>

      <div className="grid grid-cols-1 gap-2">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center rounded-xl" style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.06)' }}>
            <LuMessageSquare size={36} style={{ color: '#374151' }} />
            <p className="text-sm mt-2" style={{ color: '#6B7280' }}>No discussions found</p>
          </div>
        ) : (
          filtered.map(d => (
            <div key={d.id} className="rounded-xl p-4 transition-all duration-200 cursor-pointer"
              style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.06)' }}
              onClick={() => navigate(`/discussions/${d.id}`)}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-sm font-semibold truncate">{d.title}</h3>
                    {d.category_name && <span className="px-2 py-0.5 rounded-full text-[9px] font-medium flex-shrink-0" style={{ backgroundColor: 'rgba(15,118,110,0.15)', color: '#22C55E' }}>{d.category_name}</span>}
                  </div>
                  <p className="text-xs line-clamp-1 mb-2" style={{ color: '#6B7280' }}>{d.content}</p>
                  <div className="flex items-center gap-3 text-[10px]" style={{ color: '#6B7280' }}>
                    <span style={{ color: '#22C55E' }}>{d.author_name}</span>
                    <span>{new Date(d.created_at).toLocaleDateString()}</span>
                    <span className="flex items-center gap-1"><LuMessageCircle size={10} /> 0</span>
                  </div>
                </div>
                <div className="flex gap-2 flex-shrink-0" onClick={e => e.stopPropagation()}>
                  <button onClick={() => navigate(`/discussions/${d.id}`)} style={{ color: '#3B82F6' }} className="hover:opacity-70"><LuEye size={14} /></button>
                  {d.user_id === JSON.parse(localStorage.getItem('user') || '{}').id && (
                    <button onClick={() => handleDelete(d.id)} style={{ color: '#EF4444' }} className="hover:opacity-70"><LuTrash2 size={14} /></button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
