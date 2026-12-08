CREATE TABLE IF NOT EXISTS genres (
    id INTEGER PRIMARY KEY,
    genre TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS media (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL UNIQUE,
    img_url TEXT NOT NULL UNIQUE,
    published_date TEXT NOT NULL,
    media_type TEXT NOT NULL,
    duration_min INTEGER,
    seasons INTEGER
);

CREATE TABLE IF NOT EXISTS media_genres (
    media_id INTEGER NOT NULL REFERENCES media(id) ON DELETE CASCADE,
    genre_id INTEGER NOT NULL REFERENCES genres(id) ON DELETE CASCADE,
    PRIMARY KEY (media_id, genre_id)
);

INSERT INTO genres (genre)
VALUES
    ('Sci-Fi'),
    ('Action'),
    ('Animerat'),
    ('Fantasy'),
    ('Skräck'),
    ('Drama'),
    ('Komedi');

INSERT INTO media (title, img_url, published_date, media_type, duration_min, seasons)
VALUES
    ('The Matrix',                        'URL 1', '1999-03-31', 'movie', 136, NULL),
    ('Spirited Away',                     'URL 2', '2001-07-20', 'movie', 125, NULL),
    ('Alien',                             'URL 3', '1979-05-25', 'movie', 117, NULL),
    ('A Million Ways to Die in the West', 'URL 4', '2014-05-30', 'movie', 116, NULL),
    ('Friends',                           'URL 5', '1994-05-06', 'show', NULL, 10);

INSERT INTO media_genres (media_id, genre_id)
VALUES
    (1, 1), (1, 2),
    (2, 3), (2, 4),
    (3, 1), (3, 5),
    (4, 7), (5, 7);
