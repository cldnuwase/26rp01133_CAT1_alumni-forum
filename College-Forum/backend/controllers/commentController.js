const db = require('../config/db');
const { logAudit } = require('../utils/auditLogger');

exports.getByDiscussion = async (req, res) => {
  try {
    const result = await db.query(
      `SELECT c.*, u.name AS author_name, u.profile_image, u.role AS author_role
       FROM comments c
       LEFT JOIN users u ON c.user_id = u.id
       WHERE c.discussion_id = $1
       ORDER BY c.created_at ASC`,
      [req.params.discussionId]
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Comments error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.create = async (req, res) => {
  try {
    const { content, parent_id } = req.body;
    if (!content) return res.status(400).json({ message: 'Content is required' });
    const result = await db.query(
      'INSERT INTO comments (discussion_id, user_id, content, parent_id) VALUES ($1, $2, $3, $4) RETURNING *',
      [req.params.discussionId, req.user.id, content, parent_id || null]
    );
    await logAudit(req.user.id, 'CREATE_COMMENT', { discussion_id: req.params.discussionId });
    const discussion = await db.query('SELECT user_id, title FROM discussions WHERE id = $1', [req.params.discussionId]);
    if (discussion.rows.length && discussion.rows[0].user_id !== req.user.id) {
      await db.query(
        'INSERT INTO notifications (user_id, from_user_id, type, title, message, discussion_id) VALUES ($1, $2, $3, $4, $5, $6)',
        [discussion.rows[0].user_id, req.user.id, 'reply', 'New Reply', `${req.user.name} replied to "${discussion.rows[0].title}"`, req.params.discussionId]
      );
    }
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Create comment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.update = async (req, res) => {
  try {
    const { content } = req.body;
    const result = await db.query(
      'UPDATE comments SET content = COALESCE($1, content), updated_at = CURRENT_TIMESTAMP WHERE id = $2 AND user_id = $3 RETURNING *',
      [content, req.params.id, req.user.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ message: 'Not found or unauthorized' });
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Update comment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.remove = async (req, res) => {
  try {
    const result = await db.query('DELETE FROM comments WHERE id = $1 AND (user_id = $2 OR $3 = ANY($4)) RETURNING id', [req.params.id, req.user.id, 'system_admin', [req.user.role]]);
    if (result.rows.length === 0) return res.status(404).json({ message: 'Not found or unauthorized' });
    res.json({ message: 'Deleted' });
  } catch (error) {
    console.error('Delete comment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.like = async (req, res) => {
  try {
    const result = await db.query(
      'UPDATE comments SET likes = likes + 1 WHERE id = $1 RETURNING *',
      [req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ message: 'Not found' });
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Like comment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
