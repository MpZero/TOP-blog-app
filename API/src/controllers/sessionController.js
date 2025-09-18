const { createUser, getUser } = require("../../prisma/queries/userQueries");
const generateJwtToken = require("../utils/jwtToken/generateJwtToken");
const { validPassword } = require("../utils/password/passwordUtils");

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
  try {
    const { username, password } = req.body;
    console.log(username, password);

    if (!username || !password) {
      return res.status(400).json({ error: "Username and password required" });
    }

    const user = await getUser(username);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    const isValid = await validPassword(password, user.password);
    if (!isValid) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const token = generateJwtToken(user);

    res.status(201).json({
      message: "User logged succesfully",
      user,
      token,
    });
  } catch (error) {
    console.error("Couldn't loggin:", error);
    res.status(500).json({ error: "Internal server error" });
  }
}

function postLogout(req, res) {
  res.json({ message: "user logged out" });
}
module.exports = { postRegister, postLogin, postLogout };
