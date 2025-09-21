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

// Admin
router.post("/posts/create", postPosts);
router.post("/posts/:id/update", updatePostInfo);
router.post("/posts/:id/delete", deletePost);

// Logged user
router.use(passport.authenticate("jwt", { session: false }));

router.post("/posts/:id/comment/create", postComment);
router.post("/posts/:id/comment/:cid/update", updateComment);
router.post("/posts/:id/comment/:cid/delete", deleteComment);

router.post("/logout", postLogout);

module.exports = router;
