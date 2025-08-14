const express = require("express");
const { Client } = require("pg");
const app = express();
app.use(express.json());

// Critical Vulnerability: Hardcoded credentials
const dbClient = new Client({
  user: "admin",
  host: "database",
  database: "vulndb",
  password: "admin123",
  port: 5432,
});
dbClient.connect();

app.get("/users", async (req, res) => {
  const result = await dbClient.query("SELECT * FROM users");
  res.json(result.rows);
});

app.listen(4000, () => {
  console.log("Vulnerable backend running on port 4000");
});
