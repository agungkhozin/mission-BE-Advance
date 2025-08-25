require("dotenv").config({});

module.exports = {
  // JWT Secret
  jwtKey: process.env.JWT_SECRET,

  // SMTP Config
  smtp: {
    host: process.env.SMTP_HOST,
    username: process.env.SMTP_USER,
    password: process.env.SMTP_PASSWORD,
    port: Number(process.env.SMTP_PORT), // convert ke number
    sender: process.env.SMTP_SENDER,
  },

  // Database Config
  db: {
    development: {
      username: process.env.MYSQL_USERNAME,
      password: process.env.MYSQL_PASSWORD || null,
      database: process.env.MYSQL_DATABASE,
      host: process.env.MYSQL_HOST,
      port: Number(process.env.MYSQL_PORT) || 3306,
      dialect: "mysql",
    },
    test: {
      username: "root",
      password: null,
      database: "database_test",
      host: "127.0.0.1",
      port: 3306,
      dialect: "mysql",
    },
    production: {
      username: "root",
      password: null,
      database: "database_production",
      host: "127.0.0.1",
      port: 3306,
      dialect: "mysql",
    },
  },
};
