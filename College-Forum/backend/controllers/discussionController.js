const db = require('../config/db');
const { logAudit } = require('../utils/auditLogger');

exports.getAll = async (req, res) => {
  try {
    const { category, tag, search, status } = req.query;
    let sql = `SELECT d.*, u.name AS author_name, u.profile_image, c.name AS category_name
               FROM discussions d
               LEFT JOIN users u ON d.user_id = u.id
               LEFT JOIN categories c ON d.category_id = c.id
               WHERE 1=1`;
    const params = [];
    if (category) { params.push(category); sql += ` AND d.category_id = $${params.length}`; }
    if (tag) { params.push(tag); sql += ` AND $${params.length} = ANY(d.tags)`; }
    if (search) { params.push(`%${search}%`); sql += ` AND (d.title ILIKE $${params.length} OR d.content ILIKE $${params.length})`; }
    if (status) { params.push(status); sql += ` AND d.status = $${params.length}`; }
    sql += ' ORDER BY d.created_at DESC';
    const result = await db.query(sql, params);
    res.json(result.rows);
  } catch (error) {
    console.error('Discussions error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getById = async (req, res) => {
  try {
    const result = await db.query(
      `SELECT d.*, u.name AS author_name, u.profile_image, u.role AS author_role, c.name AS category_name
       FROM discussions d
       LEFT JOIN users u ON d.user_id = u.id
       LEFT JOIN categories c ON d.category_id = c.id
       WHERE d.id = $1`,
      [req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ message: 'Discussion not found' });
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Discussion error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.create = async (req, res) => {
  try {
    const { title, content, category_id, tags } = req.body;
    if (!title || !content) return res.status(400).json({ message: 'Title and content are required' });
    const result = await db.query(
      'INSERT INTO discussions (user_id, title, content, category_id, tags) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [req.user.id, title, content, category_id || null, tags || []]
    );
    await logAudit(req.user.id, 'CREATE_DISCUSSION', { discussion_id: result.rows[0].id });
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Create discussion error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.update = async (req, res) => {
  try {
    const { title, content, category_id, tags } = req.body;
    const result = await db.query(
      'UPDATE discussions SET title = COALESCE($1, title), content = COALESCE($2, content), category_id = COALESCE($3, category_id), tags = COALESCE($4, tags), updated_at = CURRENT_TIMESTAMP WHERE id = $5 AND user_id = $6 RETURNING *',
      [title, content, category_id, tags, req.params.id, req.user.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ message: 'Not found or unauthorized' });
    await logAudit(req.user.id, 'UPDATE_DISCUSSION', { discussion_id: req.params.id });
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Update discussion error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.remove = async (req, res) => {
  try {
    const result = await db.query('DELETE FROM discussions WHERE id = $1 AND (user_id = $2 OR $3 = ANY($4)) RETURNING id', [req.params.id, req.user.id, 'system_admin', [req.user.role]]);
    if (result.rows.length === 0) return res.status(404).json({ message: 'Not found or unauthorized' });
    await logAudit(req.user.id, 'DELETE_DISCUSSION', { discussion_id: req.params.id });
    res.json({ message: 'Deleted' });
  } catch (error) {
    console.error('Delete discussion error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getTrending = async (req, res) => {
  try {
    const result = await db.query(
      `SELECT d.*, u.name AS author_name, u.profile_image, c.name AS category_name,
       (SELECT COUNT(*) FROM comments WHERE discussion_id = d.id) AS comment_count
       FROM discussions d
       LEFT JOIN users u ON d.user_id = u.id
       LEFT JOIN categories c ON d.category_id = c.id
       WHERE d.status = 'approved'
       ORDER BY comment_count DESC, d.created_at DESC LIMIT 10`
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Trending error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
