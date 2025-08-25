const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
require("dotenv").config();

const movieRoutes = require("./routes/movie.routes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Routes
app.use("/api/movies", movieRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("🎬 Movie API is running...");
});

// Error handling (fallback)
app.use((err, req, res, next) => {
  console.error("Unhandled Error:", err);
  res.status(500).json({ message: "Internal Server Error" });
});

// Server listen
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
