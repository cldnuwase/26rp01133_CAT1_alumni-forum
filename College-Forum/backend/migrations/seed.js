const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const db = require('../config/db');

async function runSeed() {
  try {
    console.log('Running seed data...');

    const sql = fs.readFileSync(path.join(__dirname, 'seed.sql'), 'utf-8');
    await db.query(sql);
    console.log('  ✓ categories seeded');

    const existing = await db.query('SELECT id FROM users WHERE email = $1', ['admin@admin.com']);
    if (existing.rows.length === 0) {
      const hashedPassword = await bcrypt.hash('1234567890', 10);
      await db.query(
        'INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4)',
        ['Admin', 'admin@admin.com', hashedPassword, 'admin']
      );
      console.log('  ✓ admin user seeded (admin@admin.com / 1234567890)');
    } else {
      console.log('  - admin user already exists, skipped');
    }

    console.log('Seed completed successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error.message);
    process.exit(1);
  }
}

runSeed();
