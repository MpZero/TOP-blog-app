function verifyToken(req, res, next) {
  const bearerHeader = req.headers["authorization"];

  // console.log(bearerHeader);

  if (typeof bearerHeader !== "undefined") {
    //split at the space
    const bearer = bearerHeader.split(" ");
    console.log(bearer);

    //get token from array
    const bearerToken = bearer[1];
    //set the token
    req.token = bearerToken;
    // console.log("verify token", req.token);

    next();
  } else {
    res.sendStatus(403);
  }
}

module.exports = verifyToken;
