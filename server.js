const express = require("express");
const app = express();

// PORT environment variable use
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("<h1>Welcome to Node.js Docker Assignment 10!</h1>");
});

app.get("/api", (req, res) => {
  res.json({ message: "This is a JSON response from assignment-10 Node app" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});