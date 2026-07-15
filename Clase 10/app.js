const chalk = require("chalk");
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

const posts = [
];

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use("/css", express.static(path.join(__dirname, "public", "css")));
app.use("/js", express.static(path.join(__dirname, "public", "js")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/write", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "write.html"));
});

app.get("/posts", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "posts.html"));
});

app.get("/api/posts", (req, res) => {
  res.json(posts);
});

app.post("/api/posts", (req, res) => {
  const name = String(req.body.name || "").trim();
  const message = String(req.body.message || "").trim();

  if (!name || !message) {
    return res.status(400).json({
      error: "El nombre y la publicacion son obligatorios.",
    });
  }

  posts.unshift({ name, message });
  return res.status(201).json({ ok: true });
});

app.listen(PORT, () => {
  console.log(
    chalk.bgHex("#ff69b4").white.bold(" EXPRESS SERVER STARTED ")
  );
  console.log(chalk.green("Disponible en: ") + chalk.cyan(`http://localhost:${PORT}`));
  console.log(chalk.gray("Presiona Ctrl+C para detener el servidor"));
});
