const { Router } = require("express");
const router = Router();
const jwt = require("jsonwebtoken");
const verifyToken = require("../middleware/middleware");

router.get("/", (req, res) => {
  res.json("Hello world");
});
router.get("/health", (req, res) => {
  res.json({ ok: true, message: "Hello world" });
});

router.post("/login", (req, res) => {
  console.log(req.body);

  // const user = req.body;
  const user = { user: "gon" };

  jwt.sign(user, "secret", { expiresIn: "30m" }, (err, token) => {
    res.json({ token });
  });
});

router.post("/a", verifyToken, (req, res) => {
  jwt.verify(req.token, "secret", (err, authData) => {
    if (err) {
      return res.sendStatus(403);
    }
    return res.json({ message: "Authorized", authData });
  });
});

module.exports = router;
