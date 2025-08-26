const { createUser } = require("../../prisma/queries/userQueries");
const generateJwtToken = require("../utils/jwtToken/generateJwtToken");

async function postRegister(req, res) {
  const user = req.body;
  try {
    if (!user) {
      return res.status(400).json({ error: "Name and password are required" });
    }
    const newUser = await createUser(user);

    return res.status(201).json({
      message: "User registered successfully",
      user: { id: newUser.id, name: newUser.name },
    });
  } catch (error) {
    console.error("Couldn't create a user:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}

async function postLogin(req, res) {
  const user = req.body;
  console.log(req.body);

  try {
    if (!user) {
      res.status(400).json({ error: "User required" });
    }
    if (user.id) {
      const token = generateJwtToken(parseInt(user.id));

      res.status(201).json({
        message: "User logged succesfully",
        user: { id: parseInt(user.id), name: user.name },
        token,
      });
    }
  } catch (error) {
    console.error("Couldn't loggin:", error);
    res.status(500).json({ error: "Internal server error" });
  }
}

function postLogout(req, res) {
  res.json({ message: "user logged out" });
}
module.exports = { postRegister, postLogin, postLogout };
