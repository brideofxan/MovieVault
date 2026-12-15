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
    ('The Matrix',
        'https://www.themoviedb.org/t/p/w600_and_h900_face/dXNAPwY7VrqMAo51EKhhCJfaGb5.jpg',
        '1999-03-31', 'movie', 136, NULL),
    ('Spirited Away',
        'https://www.themoviedb.org/t/p/w600_and_h900_face/jUo8cNmU400WtZiJss45HNXlQ2e.jpg',
        '2001-07-20', 'movie', 125, NULL),
    ('Alien',
        'https://www.themoviedb.org/t/p/w600_and_h900_face/vfrQk5IPloGg1v9Rzbh2Eg3VGyM.jpg',
        '1979-05-25', 'movie', 117, NULL),
    ('A Million Ways to Die in the West',
        'https://www.themoviedb.org/t/p/w600_and_h900_face/1fhAJzhzlaHYAPqiKZN5ap7d5PE.jpg',
        '2014-05-30', 'movie', 116, NULL),
    ('Friends',
        'https://www.themoviedb.org/t/p/w600_and_h900_face/2koX1xLkpTQM4IZebYvKysFW1Nh.jpg',
        '1994-05-06', 'show', NULL, 10);

INSERT INTO media_genres (media_id, genre_id)
VALUES
    (1, 1), (1, 2),
    (2, 3), (2, 4),
    (3, 1), (3, 5),
    (4, 7), (5, 7);
