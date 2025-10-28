const express = require("express");
const router = require("./router/router");
const app = express();
const passport = require("./passport/passport");
require("dotenv").config();
const cors = require("cors");
const cookieParser = require("cookie-parser");

app.use(cookieParser());
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(passport.initialize());

app.use("/", router);

app.listen(8000, () => {
  console.log("app listening 8000");
});

module.exports = app;
