const router = require("express").Router();
const { MoviesController } = require("../controllers");
const { Middleware } = require("../middleware");

router.get("/movies", Middleware.authenticate, MoviesController.getMovies);

module.exports = router;
