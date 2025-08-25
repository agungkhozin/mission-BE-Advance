const router = require("express").Router();
const { AuthenticationController } = require("../controllers");
const { authenticate, upload } = require("../middleware");

// Profile (protected)
router.get("/profile", authenticate, AuthenticationController.profile);

// Register & Login
router.post("/register", AuthenticationController.register);
router.post("/login", AuthenticationController.login);

// Activation (optional: verifikasi email)
router.get("/activation", AuthenticationController.activation);

// Upload file (protected)
router.post(
  "/upload",
  authenticate,
  upload.single("file"),
  AuthenticationController.upload
);

module.exports = router;
