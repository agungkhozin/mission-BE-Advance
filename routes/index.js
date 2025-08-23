const router = require("express").Router();

router.use("/api/auth", require("./auth.routes"));
router.use("/api/movies", require("./movie.routes"));

module.exports = router;
