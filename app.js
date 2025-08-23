require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const App = express();
const routes = require("./routes");

App.use("/uploads", express.static("uploads"));
App.use(cors({ origin: "*" }));
App.use(morgan("tiny"));
App.use(express.json());
App.use(express.urlencoded({ extended: false }));
App.use(routes);

const port = process.env.PORT || 3001;

App.listen(port, () => {
  console.clear();
  console.debug(`[] Server is starting on http://localhost:${port}`);
});
