const { Router } = require("express");
const router = Router();
const passport = require("../passport/passport");
const generateJwtToken = require("../utils/jwtToken/generateJwtToken");
const { createUser } = require("../../prisma/queries/userQueries");

router.get("/", (req, res) => {
  res.json("Hello world");
});
router.get("/health", (req, res) => {
  res.json({ ok: true, message: "Hello world" });
});

router.post("/register", async (req, res) => {
  const user = { name: "John", pw: "pw" };
  const newUser = await createUser(user);
});

router.post("/login", async (req, res) => {
  const user = { id: 1, name: "John", pw: "pw" };
  const token = generateJwtToken(user.id);
  res.json({ token });
});
router.get("/example1", (req, res) => {
  res.json({ message: "This route is UNprotected", user: req.user });
});

router.use(passport.authenticate("jwt", { session: false }));

router.get("/protectedGet", (req, res) => {
  res.json({ message: "This GET route is protected", user: req.user });
});

router.post("/protectedPost", (req, res) => {
  res.json({ message: "Protected POST route!", user: req.user });
});

module.exports = router;
