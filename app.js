require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const routes = require("./routes");

const app = express();

// === Middlewares ===
app.use("/uploads", express.static("uploads")); // serve static files
app.use(cors({ origin: "*" }));
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// === Routes ===
app.use(routes);

// === Error Handling Middleware ===
app.use((err, req, res, next) => {
  console.error("🔥 Error Middleware:", err);
  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
  });
});

// === Start Server ===
const port = process.env.PORT || 3001;
app.listen(port, () => {
  console.clear();
  console.log(`🚀 Server running on http://localhost:${port}`);
});
