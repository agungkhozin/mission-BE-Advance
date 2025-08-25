module.exports = {
  authenticate: require("./auth.middleware"),
  upload: require("./upload.middleware"), // kalau kamu punya upload pakai multer
};
