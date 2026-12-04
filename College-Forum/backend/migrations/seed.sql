INSERT INTO categories (name, description, icon) VALUES
  ('Academic', 'Assignments, research, study tips', 'LuBookOpen'),
  ('Career', 'Interview preparation, CV writing, networking', 'LuBriefcase'),
  ('Technology', 'Programming, AI, cybersecurity', 'LuMonitor'),
  ('Opportunities', 'Jobs, internships, scholarships', 'LuAward')
ON CONFLICT DO NOTHING;
