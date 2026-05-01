const express = require("express");
const notes = require("./data/notes");
const dotenv = require("dotenv");

const app = express();
dotenv.config();
let PORT = process.env.PORT || 8000;

app.get("/", (req, res) => {
  res.send("api is active");
});

app.get("/api/notes", (req, res) => {
  res.json(notes);
});
app.get("/api/notes/:id", (req, res) => {
  const id = req.params.id;
  const note = notes.find((n) => n._id === id);
  res.json(note);
});

app.listen(PORT, () => {
  console.log(`listening on http://localhost:${PORT}`);
});
