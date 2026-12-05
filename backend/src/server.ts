import express from "express";

const app = express();

const PORT = 3000;

// Basic test route
app.get("/", (req, res) => {
  res.send("AdaptForm backend is running!");
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
