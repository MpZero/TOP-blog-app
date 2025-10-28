const { Router } = require("express");
const router = Router();
const passport = require("../passport/passport");
const {
  postRegister,
  postLogin,
  postLogout,
} = require("../controllers/sessionController");
const {
  postPosts,
  getPosts,
  getPostInfo,
  updatePostInfo,
  deletePost,
} = require("../controllers/postController");

const {
  postComment,
  updateComment,
  deleteComment,
} = require("../controllers/commentController");

router.get("/health", (req, res) => {
  res.json({ ok: true, message: "Hello world" });
});

// Public
router.get("/", getPosts);
router.get("/posts/:id", getPostInfo);
router.post("/register", postRegister);
router.post("/login", postLogin);

router.use(passport.authenticate("jwt", { session: false }));
// Admin
router.post("/posts", postPosts);
router.patch("/posts/:id", updatePostInfo);
router.delete("/posts/:id", deletePost);

// Logged user
router.post("/posts/:id/comment", postComment);
router.patch("/posts/:id/comment/:cid", updateComment);
router.delete("/posts/:id/comment/:cid/", deleteComment);

// router.post("/logout", postLogout);

module.exports = router;
