const router = require("express").Router();
const { AuthenticationController } = require("../controllers");
const { authenticate, upload } = require("../middleware");

router.get("/profile", authenticate, AuthenticationController.profile);

router.post("/register", AuthenticationController.register);
router.post("/login", AuthenticationController.login);

router.get("/verify-email", AuthenticationController.activation);

router.post(
  "/upload",
  authenticate,
  upload.single("file"),
  AuthenticationController.upload
);

module.exports = router;
