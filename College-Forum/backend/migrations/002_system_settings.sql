CREATE TABLE IF NOT EXISTS system_settings (
    id SERIAL PRIMARY KEY,
    key VARCHAR(100) UNIQUE NOT NULL,
    value TEXT NOT NULL DEFAULT '',
    description TEXT,
    updated_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO system_settings (key, value, description) VALUES
    ('site_name', 'College Forum', 'Name of the forum site'),
    ('site_description', 'A platform for college students and alumni', 'Short description of the forum'),
    ('allow_registration', 'true', 'Allow new user registrations'),
    ('default_user_role', 'student', 'Default role assigned to new users'),
    ('enable_notifications', 'true', 'Enable system notifications')
ON CONFLICT (key) DO NOTHING;