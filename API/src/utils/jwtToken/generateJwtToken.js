const jwt = require("jsonwebtoken");

function generateJwtToken(user) {
  return jwt.sign({ user: user }, process.env.JWT_SECRET, {
    expiresIn: "30m",
  });
}

module.exports = generateJwtToken;
