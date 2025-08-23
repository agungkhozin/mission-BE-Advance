const jsonwebtoken = require("jsonwebtoken");
const config = require("../config/config");
const { token } = require("morgan");
const authenticate = (req, res, next) => {
  try {
    const authorization = req.headers["authorization"];
    if (!authorization || !authorization.startsWith("Bearer")) {
      return res.status(401).json({
        message: "Auth failed: Token missing",
      });
    }
    const Token = authorization.slice(7);
    const payload = jsonwebtoken.verify(token, config.jwtKey);
    req.user = payload;
    return next();
  } catch (err) {
    return res.status(401).json({
      message: "Auth failed: Invalid token",
    });
  }
};

module.exports = authenticate;
