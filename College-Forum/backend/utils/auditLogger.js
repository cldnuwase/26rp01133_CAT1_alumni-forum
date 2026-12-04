const db = require('../config/db');

const logAudit = async (userId, action, details = {}) => {
  try {
    await db.query(
      'INSERT INTO audit_logs (user_id, action, details) VALUES ($1, $2, $3)',
      [userId, action, JSON.stringify(details)]
    );
  } catch (err) {
    console.error('Audit log error:', err.message);
  }
};

module.exports = { logAudit };
