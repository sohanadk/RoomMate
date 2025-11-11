require("dotenv").config();
const path = require("path");

module.exports = {
  development: {
    client: "mysql2",
    connection: {
      host: process.env.MYSQL_HOST || "127.0.0.1",
      port: process.env.MYSQL_PORT,
      user: process.env.MYSQL_USER,
      password: process.env.MYSQL_PASS,
      database: process.env.MYSQL_DB,
    },
    migrations: {      
      directory: "./migrations",      
    },
    seeds: {
      directory: "./seeds",
    },
  },
};
