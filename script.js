const express = require('express');
const path = require("path");
const mongoose = require('mongoose');

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));

// View Engine setup
app.set('view engine', 'ejs');
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

// ✅ MongoDB Connect
mongoose.connect("mongodb://127.0.0.1:27017/mydb")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ MongoDB Error:", err));

// ✅ User Schema + Model
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String
});

const User = mongoose.model("User", userSchema);

// 🟢 Login form show karega
app.get("/", (req, res) => {
  res.render("index");   
});

// 🟢 Login submit hone ke baad DB check
app.post("/profile", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email, password });
  if (user) {
    res.render("profile", { name: user.name, email: user.email });
  } else {
    res.send("❌ Invalid Email or Password");
  }
});

// 🟢 Create account page show karega
// app.get('/create', (req, res) => {
//   res.render('create');
// });

// 🟢 Create account form submit
app.post("/create", async (req, res) => {
  const { name, email, password } = req.body;

  await User.create({ name, email, password });
  res.send("✅ User Created Successfully");
});


app.listen(3000);
