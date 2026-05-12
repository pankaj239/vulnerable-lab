const express = require("express");
const session = require("express-session");
const bcrypt = require("bcryptjs");
const path = require("path");

const db = require("./database/db");

const app = express();

// CONFIG

app.set("view engine", "ejs");

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());


// SESSION
app.use(
  session({
    secret: "vulnpress-secret",
    resave: false,
    saveUninitialized: true,
  })
);


// HOME
app.get("/", (req, res) => {
  res.render("index", {
    user: req.session.user,
  });
});

// SERVER

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});