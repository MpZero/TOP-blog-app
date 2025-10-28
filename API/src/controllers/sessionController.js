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

    res.cookie("token", token, {
      // httpOnly: true, //turn off to read cookies with js-cookie
      secure: false,
      sameSite: "lax",
      maxAge: 10 * 24 * 60 * 60 * 1000,
      path: "/",
    });

    res.status(200).json({
      message: "User logged successfully",
      user: { id: user.id, name: user.name, role: user.role },
      token,
    });
  } catch (error) {
    console.error("Couldn't loggin:", error);
    res.status(500).json({ error: "Internal server error" });
  }
}

// async function postLogout(req, res) {
//   console.log(`cookie destroyed doe`);
// }
module.exports = { postRegister, postLogin };
