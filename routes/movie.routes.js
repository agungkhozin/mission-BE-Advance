const express = require("express");
const router = express.Router();
const movieController = require("../controllers/movie.controllers");

// GET all movies
router.get("/", movieController.getAll);

// GET movie by ID
router.get("/:id", movieController.getById);

// CREATE movie
router.post("/", movieController.create);

module.exports = router;
