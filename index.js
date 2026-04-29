const express = require("express");
const app = express();

const connection = require("./config/db");
const User = require("./model/userSchema");

app.set("view engine", "ejs");

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

connection();

app.get("/", (req, res) => {
  res.render("signup");
});

// CREATE
app.post("/saveform", async (req, res) => {
  try {
    const result = new User(req.body);
    await result.save();
    res.redirect("/userdata");
  } catch (err) {
    console.log(err);
    res.send("Internal error");
  }
});

// READ
app.get("/userdata", async (req, res) => {
  try {
    const result = await User.find();
    res.render("userdata", { data: result });
  } catch (err) {
    console.log(err);
    res.send("Internal error");
  }
});

// fallback
app.use((req, res) => {
  res.send("404 page");
});

const HOST = "127.0.0.1";
const PORT = 3000;

app.listen(PORT, HOST, () => {
  console.log(`server up on http://${HOST}:${PORT}`);
});