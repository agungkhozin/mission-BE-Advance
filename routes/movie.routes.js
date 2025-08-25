const express = require("express");
const router = express.Router();
const movieController = require("../controllers/movie.controllers");

// CREATE movie
router.post("/", movieController.createMovie);

// READ all movies
router.get("/", movieController.getAllMovies);

// READ movie by ID
router.get("/:id", movieController.getMovieById);

// UPDATE movie
router.put("/:id", movieController.updateMovie);

// DELETE movie
router.delete("/:id", movieController.deleteMovie);

module.exports = router;
