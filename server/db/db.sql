CREATE TABLE IF NOT EXISTS genres (
    id INTEGER PRIMARY KEY,
    genre TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS media (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL UNIQUE,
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
    ('Animation'),
    ('Fantasy'),
    ('Horror'),
    ('Drama'),
    ('Comedy');

INSERT INTO media (title, published_date, media_type, duration_min)
VALUES
    ('The Matrix',                        '1999-03-31', 'movie', 136),
    ('Spirited Away',                     '2001-07-20', 'movie', 125),
    ('Alien',                             '1979-05-25', 'movie', 117),
    ('A Million Ways to Die in the West', '2014-05-30', 'movie', 116);

INSERT INTO media_genres (media_id, genre_id)
VALUES
    (1, 1), (1, 2),
    (2, 3), (2, 4),
    (3, 1), (3, 5),
    (4, 7);
