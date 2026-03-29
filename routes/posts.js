const express = require("express");
const router = express.Router();
const multer = require("multer");
const auth = require("../middleware/auth");

// In-memory storage
let posts = [];

/* ======================
   MULTER CONFIG
====================== */
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

/* ======================
   CREATE POST
====================== */
router.post("/", auth, upload.single("image"), (req, res) => {
  const { title, content } = req.body;

  const newPost = {
    id: Date.now(),
    title,
    content,
    image: req.file ? req.file.filename : null,
    user: req.user,
  };

  posts.push(newPost);
  res.json(newPost);
});

/* ======================
   GET ALL POSTS (Pagination)
====================== */
router.get("/", (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 2;

  const start = (page - 1) * limit;
  const end = start + limit;

  res.json(posts.slice(start, end));
});

/* ======================
   GET SINGLE POST
====================== */
router.get("/:id", (req, res) => {
  const post = posts.find(p => p.id == req.params.id);

  if (!post) {
    return res.status(404).json({ msg: "Post not found" });
  }

  res.json(post);
});

/* ======================
   UPDATE POST
====================== */
router.put("/:id", auth, (req, res) => {
  const post = posts.find(p => p.id == req.params.id);

  if (!post) {
    return res.status(404).json({ msg: "Post not found" });
  }

  post.title = req.body.title || post.title;
  post.content = req.body.content || post.content;

  res.json(post);
});

/* ======================
   DELETE POST
====================== */
router.delete("/:id", auth, (req, res) => {
  posts = posts.filter(p => p.id != req.params.id);
  res.json({ msg: "Post deleted" });
});

module.exports = router; 