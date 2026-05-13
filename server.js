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

// REGISTER PAGE

app.get("/register", (req, res) => {
  res.render("register");
});


// LOGIN PAGE

app.get("/login", (req, res) => {
  res.render("login");
});

// REGISTER USER

app.post("/register", async (req, res) => {

  const {
    username,
    email,
    password,
  } = req.body;

  // CHECK EXISTING USER

  db.get(
    "SELECT * FROM users WHERE username = ? OR email = ?",
    [username, email],
    async (err, existingUser) => {

      if (existingUser) {
        return res.redirect("/register?error=exists");
      }

      // HASH PASSWORD

      const hashedPassword = await bcrypt.hash(password, 10);

      // INSERT USER

      db.run(
        `
        INSERT INTO users (
          username,
          email,
          password
        )
        VALUES (?, ?, ?)
        `,
        [username, email, hashedPassword],
        (err) => {
          console.log("Insert user:", err);

          if (err) {
            return res.redirect("/register?error=failed");
          }

          res.redirect("/login?success=registered");
        }
      );

    }
  );

});



// LOGIN USER

app.post("/login", (req, res) => {

  const {
    username,
    password,
  } = req.body;

  query = "SELECT * FROM users WHERE username = '"+username+"' AND password = '"+password+"'";
  
  db.get(
    query,
    async (err, user) => {
      console.log("Query:", err, user);
      if (!user) {
        return res.redirect("/login?error=invalid");
      }

      // const validPassword = await bcrypt.compare(
      //   password,
      //   user.password
      // );

      // if (!validPassword) {
      //   return res.redirect("/login?error=invalid");
      // }

      req.session.user = {
        id: user.id,
        username: user.username,
        role: user.role,
      };

      res.redirect("/dashboard");
    }
  );

});

// DASHBOARD

app.get("/dashboard", isAuthenticated, (req, res) => {

  db.all(
    "SELECT * FROM posts ORDER BY id DESC",
    [],
    (err, posts) => {

      res.render("dashboard", {
        user: req.session.user,
        posts,
      });

    }
  );

});

// ================================
// INTENTIONALLY VULNERABLE ROUTE
// ================================

app.get("/lab/sqli", (req, res) => {

  const q = req.query.q || "";

  // INTENTIONALLY VULNERABLE

  const query = `
    SELECT * FROM users
    WHERE username = '${q}'
  `;

  db.all(query, [], (err, rows) => {

    res.render("vulnerable-search", {
      rows,
      q,
    });

  });

});

app.get("/lab/idor/user/:id", (req, res) => {

  const id = req.params.id;

  // NO AUTHORIZATION CHECK
  // INTENTIONALLY VULNERABLE

  db.get(
    "SELECT * FROM users WHERE id = ?",
    [id],
    (err, user) => {

      if (!user) {
        return res.send("User not found");
      }

      res.render("idor-user", {
        profile: user,
      });

    }
  );

});

app.get("/lab/broken-auth/admin", (req, res) => {

  // NO AUTH CHECK
  // INTENTIONALLY VULNERABLE

  res.render("broken-auth");

});


// CREATE POST

app.post("/posts", isAuthenticated, (req, res) => {

  const {
    title,
    content,
  } = req.body;

  db.run(
    `
    INSERT INTO posts (
      user_id,
      title,
      content
    )
    VALUES (?, ?, ?)
    `,
    [
      req.session.user.id,
      title,
      content,
    ],
    (err) => {
      res.redirect("/dashboard");
    }
  );

});


// LOGOUT

app.get("/logout", (req, res) => {

  req.session.destroy(() => {
    res.redirect("/login");
  });

});

// MIDDLEWARE

function isAuthenticated(req, res, next) {

  if (!req.session.user) {
    return res.redirect("/login");
  }

  next();
}


// SERVER

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});