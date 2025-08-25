const { Movies, Ratings } = require("../models");

// Create Movie
const createMovie = async (req, res) => {
  try {
    const {
      movie_id,
      title,
      description,
      image,
      type,
      age_rating,
      duration,
      episodes,
    } = req.body;

    if (!title || !description || !image || !type || !age_rating) {
      return res
        .status(400)
        .json({ message: "All required fields must be provided" });
    }

    const newMovie = await Movies.create({
      movie_id,
      title,
      description,
      image,
      type,
      age_rating,
      duration,
      episodes,
    });

    res.status(201).json({
      message: "Movie created successfully",
      movie: newMovie,
    });
  } catch (error) {
    console.error("Create movie error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Get All Movies
const getAllMovies = async (req, res) => {
  try {
    const movies = await Movies.findAll({
      include: [
        {
          model: Ratings,
          as: "Ratings",
          attributes: ["imdb", "rotten_tomatoes", "my_anime_list"],
        },
      ],
    });

    res.status(200).json(movies);
  } catch (error) {
    console.error("Get all movies error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Get Movie by ID
const getMovieById = async (req, res) => {
  try {
    const { id } = req.params;

    const movie = await Movies.findOne({
      where: { movie_id: id },
      include: [
        {
          model: Ratings,
          as: "Ratings",
          attributes: ["imdb", "rotten_tomatoes", "my_anime_list"],
        },
      ],
    });

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    res.status(200).json(movie);
  } catch (error) {
    console.error("Get movie by ID error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Update Movie
const updateMovie = async (req, res) => {
  try {
    const { id } = req.params;

    const [updated] = await Movies.update(req.body, {
      where: { movie_id: id },
    });

    if (!updated) {
      return res.status(404).json({ message: "Movie not found" });
    }

    const updatedMovie = await Movies.findOne({ where: { movie_id: id } });

    res.status(200).json({
      message: "Movie updated successfully",
      movie: updatedMovie,
    });
  } catch (error) {
    console.error("Update movie error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Delete Movie
const deleteMovie = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Movies.destroy({
      where: { movie_id: id },
    });

    if (!deleted) {
      return res.status(404).json({ message: "Movie not found" });
    }

    res.status(200).json({ message: "Movie deleted successfully" });
  } catch (error) {
    console.error("Delete movie error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = {
  createMovie,
  getAllMovies,
  getMovieById,
  updateMovie,
  deleteMovie,
};
