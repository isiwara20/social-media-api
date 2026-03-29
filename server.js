const express = require("express");
const jwt = require("jsonwebtoken");
const path = require("path");

const app = express();

// Middleware
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
const postRoutes = require("./routes/posts");
app.use("/api/posts", postRoutes);

// Secret key
const SECRET = "mysecretkey";


  // AUTH LOGIN (JWT)

app.post("/login", (req, res) => {
  const { username } = req.body;

  if (!username) {
    return res.status(400).json({ msg: "Username required" });
  }

  const user = { username };

  const token = jwt.sign({ user }, SECRET, { expiresIn: "1h" });

  res.json({ token });
});


   //TEST ROUTE

app.get("/", (req, res) => {
  res.send(" Social Media API Running...");
});


   //START SERVER

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});