const db = require('../config/db');

exports.getAll = async (req, res) => {
  try {
    const result = await db.query('SELECT key, value, description FROM system_settings ORDER BY key');
    const settings = {};
    result.rows.forEach(r => { settings[r.key] = { value: r.value, description: r.description }; });
    res.json(settings);
  } catch (error) {
    console.error('Get settings error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.update = async (req, res) => {
  try {
    const { settings } = req.body;
    if (!settings || typeof settings !== 'object') {
      return res.status(400).json({ message: 'Settings object is required' });
    }
    for (const [key, value] of Object.entries(settings)) {
      await db.query(
        'UPDATE system_settings SET value = $1, updated_by = $2, updated_at = CURRENT_TIMESTAMP WHERE key = $3',
        [value, req.user.id, key]
      );
    }
    const result = await db.query('SELECT key, value, description FROM system_settings ORDER BY key');
    const updated = {};
    result.rows.forEach(r => { updated[r.key] = { value: r.value, description: r.description }; });
    res.json({ message: 'Settings updated', settings: updated });
  } catch (error) {
    console.error('Update settings error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};