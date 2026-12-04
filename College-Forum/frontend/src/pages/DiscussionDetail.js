import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import { toast } from 'react-toastify';
import { LuArrowLeft, LuMessageCircle, LuSend, LuTrash2, LuHeart, LuClock } from 'react-icons/lu';
import { getImageUrl } from '../services/api';

export default function DiscussionDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [discussion, setDiscussion] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newComment, setNewComment] = useState('');
  const [sending, setSending] = useState(false);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    Promise.all([
      api.get(`/discussions/${id}`),
      api.get(`/comments/${id}`),
    ]).then(([d, c]) => { setDiscussion(d.data); setComments(c.data); }).catch(() => {})
    .finally(() => setLoading(false));
  }, [id]);

  const handleComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setSending(true);
    try {
      const res = await api.post(`/comments/${id}`, { content: newComment });
      setComments(prev => [...prev, res.data]);
      setNewComment('');
      toast.success('Comment added');
    } catch { toast.error('Failed'); } finally { setSending(false); }
  };

  const handleDeleteComment = async (cid) => {
    try { await api.delete(`/comments/${cid}`); setComments(prev => prev.filter(c => c.id !== cid)); toast.success('Deleted'); }
    catch { toast.error('Failed'); }
  };

  if (loading) return <LoadingSpinner />;
  if (!discussion) return <p className="text-xs" style={{ color: '#6B7280' }}>Not found</p>;

  return (
    <div style={{ color: '#FFFFFF' }}>
      <button onClick={() => navigate('/discussions')} className="flex items-center gap-1.5 text-xs mb-4 transition-colors" style={{ color: '#22C55E' }}>
        <LuArrowLeft size={14} /> Back to Discussions
      </button>

      <div className="rounded-xl p-4 mb-4" style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="flex items-start gap-2 mb-2">
          {discussion.category_name && <span className="px-2 py-0.5 rounded-full text-[9px] font-medium" style={{ backgroundColor: 'rgba(15,118,110,0.15)', color: '#22C55E' }}>{discussion.category_name}</span>}
        </div>
        <h1 className="text-lg font-bold mb-2">{discussion.title}</h1>
        <p className="text-xs leading-relaxed mb-3" style={{ color: '#D1D5DB' }}>{discussion.content}</p>
        <div className="flex items-center gap-2 text-[10px]" style={{ color: '#6B7280' }}>
          <img src={getImageUrl(discussion.profile_image)} alt="" className="w-5 h-5 rounded-full object-cover" />
          <span style={{ color: '#22C55E' }}>{discussion.author_name}</span>
          <span>·</span>
          <LuClock size={10} /> {new Date(discussion.created_at).toLocaleString()}
        </div>
      </div>

      {/* Comments */}
      <div className="rounded-xl p-4" style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.06)' }}>
        <h3 className="text-xs font-bold mb-3 flex items-center gap-1.5">
          <LuMessageCircle size={13} /> Comments ({comments.length})
        </h3>

        <form onSubmit={handleComment} className="flex gap-2 mb-4">
          <input type="text" value={newComment} onChange={e => setNewComment(e.target.value)} placeholder="Write a comment..."
            className="flex-1 px-3 py-2 text-xs rounded-lg outline-none"
            style={{ backgroundColor: '#0B1220', color: '#FFFFFF', border: '1px solid rgba(255,255,255,0.1)' }} />
          <button type="submit" disabled={sending || !newComment.trim()}
            className="flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-lg text-white transition-all"
            style={{ backgroundColor: '#0F766E' }}>
            <LuSend size={12} /> {sending ? '...' : 'Send'}
          </button>
        </form>

        {comments.length === 0 ? (
          <p className="text-xs" style={{ color: '#6B7280' }}>No comments yet. Be the first to comment!</p>
        ) : (
          <div className="space-y-3">
            {comments.map(c => (
              <div key={c.id} className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-1.5 mb-1">
                    <img src={getImageUrl(c.profile_image)} alt="" className="w-4 h-4 rounded-full object-cover" />
                    <span className="text-[10px] font-semibold" style={{ color: '#22C55E' }}>{c.author_name}</span>
                    <span className="text-[10px]" style={{ color: '#6B7280' }}>{new Date(c.created_at).toLocaleString()}</span>
                  </div>
                  {c.user_id === user.id && (
                    <button onClick={() => handleDeleteComment(c.id)} style={{ color: '#EF4444' }} className="hover:opacity-70"><LuTrash2 size={12} /></button>
                  )}
                </div>
                <p className="text-xs" style={{ color: '#D1D5DB' }}>{c.content}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
