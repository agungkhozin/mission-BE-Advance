const { Movies, Ratings, Genres, MovieGenres, Users } = require("../models");

// Get all movies
exports.getAll = async (req, res) => {
  try {
    const movies = await Movies.findAll({
      include: [
        { model: Ratings },
        { model: Genres, through: { attributes: [] } },
      ],
    });
    return res.json(movies);
  } catch (err) {
    console.error("Get movies error:", err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

// Get movie by ID
exports.getById = async (req, res) => {
  try {
    const movie = await Movies.findByPk(req.params.id, {
      include: [
        {
          model: Ratings,
          include: [{ model: Users, attributes: ["username"] }],
        },
        { model: Genres, through: { attributes: [] } },
      ],
    });

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    return res.json(movie);
  } catch (err) {
    console.error("Get movie by ID error:", err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

// Create movie
exports.create = async (req, res) => {
  try {
    const {
      title,
      description,
      image,
      type,
      age_rating,
      duration,
      episodes,
      genres,
    } = req.body;

    if (!title || !description || !image || !type || !age_rating) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    const movie = await Movies.create({
      title,
      description,
      image,
      type,
      age_rating,
      duration,
      episodes,
    });

    // handle genres
    if (genres && Array.isArray(genres)) {
      await Promise.all(
        genres.map(async (genre_id) => {
          await MovieGenres.create({ movie_id: movie.movie_id, genre_id });
        })
      );
    }

    return res
      .status(201)
      .json({ message: "Movie created successfully", movie });
  } catch (err) {
    console.error("Create movie error:", err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
