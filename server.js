import express from "express";
import feed from "./api/feed.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/api/feed", (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET");

  res.json(feed);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});