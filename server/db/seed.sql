INSERT INTO users (email)
VALUES
  ('anna@example.com'),
  ('boris@example.com'),
  ('vera@example.com');

INSERT INTO cards (title, is_done, is_urgent, owner_id)
VALUES
  ('Спроектировать структуру доски', TRUE, FALSE, (SELECT id FROM users WHERE email = 'anna@example.com')),
  ('Подключить доску к серверу', FALSE, TRUE, (SELECT id FROM users WHERE email = 'boris@example.com')),
  ('Добавить фильтр выполненных карточек', FALSE, FALSE, (SELECT id FROM users WHERE email = 'vera@example.com'));
