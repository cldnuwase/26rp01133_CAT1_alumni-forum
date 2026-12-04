import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { toast } from 'react-toastify';
import { LuArrowLeft, LuMessageSquare } from 'react-icons/lu';

export default function CreateDiscussion() {
  const [form, setForm] = useState({ title: '', content: '', category_id: '', tags: '' });
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => { api.get('/categories').then(r => setCategories(r.data)).catch(() => {}); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/discussions', { ...form, tags: form.tags.split(',').map(t => t.trim()).filter(Boolean) });
      toast.success('Discussion created');
      navigate('/discussions');
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); } finally { setLoading(false); }
  };

  const inputStyle = {
    backgroundColor: '#0B1220', color: '#FFFFFF', border: '1px solid rgba(255,255,255,0.1)',
    width: '100%', padding: '8px 12px', fontSize: '12px', borderRadius: '8px', outline: 'none'
  };
  const labelStyle = { display: 'block', fontSize: '11px', fontWeight: 500, color: '#9CA3AF', marginBottom: '4px' };

  return (
    <div className="flex min-h-screen animate-slide-in-right" style={{ backgroundColor: '#0B1220', color: '#FFFFFF' }}>
      <div className="hidden lg:flex flex-1 flex-col justify-center px-12 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/3 w-96 h-96 rounded-full opacity-10" style={{ backgroundColor: '#0F766E', filter: 'blur(120px)' }} />
        </div>
        <div className="relative z-10">
          <button onClick={() => navigate('/discussions')} className="flex items-center gap-1.5 text-xs mb-6 transition-colors" style={{ color: '#22C55E' }}>
            <LuArrowLeft size={14} /> Back to Discussions
          </button>
          <div className="text-2xl font-bold mb-2" style={{ color: '#22C55E' }}>College Forum</div>
          <div className="inline-block px-2 py-0.5 text-[9px] font-semibold rounded-full mb-3" style={{ backgroundColor: 'rgba(15,118,110,0.2)', color: '#22C55E', border: '1px solid rgba(15,118,110,0.4)' }}>
            New Discussion
          </div>
          <h2 className="text-xl font-extrabold mb-2">Start a Discussion</h2>
          <p className="text-xs leading-relaxed" style={{ color: '#9CA3AF' }}>Share your thoughts, ask questions, or start a conversation with the community.</p>
          <div className="flex items-center gap-3 mt-6 px-4 py-3 rounded-lg" style={{ backgroundColor: 'rgba(15,118,110,0.1)', border: '1px solid rgba(15,118,110,0.2)' }}>
            <LuMessageSquare size={20} style={{ color: '#22C55E' }} />
            <div className="text-xs" style={{ color: '#D1D5DB' }}>All content is moderated to ensure a safe and professional environment.</div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-5 py-8">
        <div className="w-full max-w-lg rounded-xl p-6 shadow-2xl" style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="flex items-center gap-3 mb-5 lg:hidden">
            <button onClick={() => navigate('/discussions')} style={{ color: '#22C55E' }}><LuArrowLeft size={16} /></button>
            <h2 className="text-base font-bold">New Discussion</h2>
          </div>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div><label style={labelStyle}>Title *</label><input type="text" required value={form.title} onChange={e => setForm({...form, title: e.target.value})} style={inputStyle} /></div>
            <div><label style={labelStyle}>Category</label>
              <select value={form.category_id} onChange={e => setForm({...form, category_id: e.target.value})} style={inputStyle}>
                <option value="">Select Category</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div><label style={labelStyle}>Content *</label><textarea required value={form.content} onChange={e => setForm({...form, content: e.target.value})} style={{ ...inputStyle, resize: 'none', minHeight: '120px' }} /></div>
            <div><label style={labelStyle}>Tags (comma-separated)</label><input type="text" value={form.tags} onChange={e => setForm({...form, tags: e.target.value})} style={inputStyle} /></div>
            <div className="flex gap-3 pt-2">
              <button type="submit" disabled={loading}
                className="flex-1 py-2 text-xs font-semibold rounded-lg text-white transition-all"
                style={{ backgroundColor: '#0F766E' }}>{loading ? 'Posting...' : 'Post Discussion'}</button>
              <button type="button" onClick={() => navigate('/discussions')}
                className="px-5 py-2 text-xs font-semibold rounded-lg transition-all"
                style={{ backgroundColor: 'rgba(255,255,255,0.06)', color: '#9CA3AF' }}>Cancel</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
