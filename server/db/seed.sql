INSERT INTO users (email, password_hash, role)
VALUES
  ('anna@example.com', '$2b$10$54kAlyFlDnwdDkJgOBVRluVcgqUusa2LVONaDt1sIU4ZCnY2I82xS', 'user'),
  ('boris@example.com', '$2b$10$54kAlyFlDnwdDkJgOBVRluVcgqUusa2LVONaDt1sIU4ZCnY2I82xS', 'moderator'),
  ('vera@example.com', '$2b$10$54kAlyFlDnwdDkJgOBVRluVcgqUusa2LVONaDt1sIU4ZCnY2I82xS', 'user');

INSERT INTO cards (title, is_done, is_urgent, owner_id)
VALUES
  ('Спроектировать структуру доски', TRUE, FALSE, (SELECT id FROM users WHERE email = 'anna@example.com')),
  ('Подключить доску к серверу', FALSE, TRUE, (SELECT id FROM users WHERE email = 'boris@example.com')),
  ('Добавить фильтр выполненных карточек', FALSE, FALSE, (SELECT id FROM users WHERE email = 'vera@example.com'));
