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

// router.get("/", (req, res) => {
//   res.json("Hello world");
// });
router.get("/health", (req, res) => {
  res.json({ ok: true, message: "Hello world" });
});

router.post("/register", postRegister);

router.post("/login", postLogin);

router.get("/example1", (req, res) => {
  res.json({ message: "This route is UNprotected", user: req.user });
});

// router.use(passport.authenticate("jwt", { session: false }));

router.get("/", getPosts);
router.post("/posts", postPosts);
router.get("/posts/:id", getPostInfo);
router.post("/posts/:id/update", updatePostInfo);
router.post("/posts/:id/delete", deletePost);

router.post("/posts/:id/comment", postComment);
router.post("/posts/:id/comment/update", updateComment);
router.post("/posts/:id/comment/delete", deleteComment);

router.post("/logout", postLogout);

router.get("/protectedGet", (req, res) => {
  res.json({
    message: "This GET route is protected",
    user: req.user,
    reqbody,
  });
});

router.post("/protectedPost", (req, res) => {
  res.json({ message: "Protected POST route!!", user: req.user });
});

module.exports = router;
