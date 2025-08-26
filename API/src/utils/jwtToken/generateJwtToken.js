const jwt = require("jsonwebtoken");

function generateJwtToken(id) {
  return jwt.sign({ id: id }, process.env.JWT_SECRET, {
    expiresIn: "15m",
  });
}

module.exports = generateJwtToken;
