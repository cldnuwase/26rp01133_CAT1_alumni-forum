const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');
const { logAudit } = require('../utils/auditLogger');

exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }
    const existing = await db.query('SELECT id FROM users WHERE email = $1', [email]);
    if (existing.rows.length > 0) {
      return res.status(400).json({ message: 'Email already registered' });
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const validRoles = ['student', 'alumni'];
    const userRole = validRoles.includes(role) ? role : 'student';
    const result = await db.query(
      'INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id, name, email, role, profile_image',
      [name, email, hashedPassword, userRole]
    );
    await logAudit(result.rows[0].id, 'REGISTER', { email, role: userRole });
    res.status(201).json({ message: 'Registered successfully', user: result.rows[0] });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }
    const result = await db.query('SELECT * FROM users WHERE email = $1', [email]);
    if (result.rows.length === 0) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    const user = result.rows[0];
    if (user.status === 'inactive') {
      return res.status(403).json({ message: 'Account is disabled' });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    await db.query('UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE id = $1', [user.id]);
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
    );
    await logAudit(user.id, 'LOGIN', { email });
    res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role, profile_image: user.profile_image }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const result = await db.query(
      'SELECT id, name, email, role, status, profile_image, program, year_of_study, interests, graduation_year, company, position, skills, alumni_verified, last_login, created_at FROM users WHERE id = $1',
      [req.user.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ message: 'User not found' });
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { name, program, year_of_study, interests, company, position, skills, graduation_year } = req.body;
    const profile_image = req.file ? `/uploads/${req.file.filename}` : null;
    const result = await db.query(
      `UPDATE users SET
        name = COALESCE($1, name), program = COALESCE($2, program), year_of_study = COALESCE($3, year_of_study),
        interests = COALESCE($4, interests), company = COALESCE($5, company), position = COALESCE($6, position),
        skills = COALESCE($7, skills), graduation_year = COALESCE($8, graduation_year),
        profile_image = COALESCE($9, profile_image), updated_at = CURRENT_TIMESTAMP
       WHERE id = $10 RETURNING id, name, email, role, profile_image, program, year_of_study, interests, company, position, skills, graduation_year`,
      [name, program, year_of_study, interests, company, position, skills, graduation_year, profile_image, req.user.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ message: 'User not found' });
    await logAudit(req.user.id, 'UPDATE_PROFILE', {});
    res.json({ message: 'Profile updated', user: result.rows[0] });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: 'Current and new password are required' });
    }
    const result = await db.query('SELECT password FROM users WHERE id = $1', [req.user.id]);
    const isMatch = await bcrypt.compare(currentPassword, result.rows[0].password);
    if (!isMatch) return res.status(400).json({ message: 'Current password is incorrect' });
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);
    await db.query('UPDATE users SET password = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2', [hashedPassword, req.user.id]);
    await logAudit(req.user.id, 'CHANGE_PASSWORD');
    res.json({ message: 'Password changed successfully' });
  } catch (error) {
    console.error('Change password error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
