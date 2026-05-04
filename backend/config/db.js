const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "issue_tracker",
  password: "Dharshini@123",
  port: 5432,
});

module.exports = pool;