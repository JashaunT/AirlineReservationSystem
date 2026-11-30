
const express = require("express");
const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.get("/", (req, res) => {
    res.render("index");
});

app.get("/register", (req, res) => {
    res.render("register");
});
app.post("/register", (req, res) => {

 app.post("/register", (req, res) => {
    console.log(req.body);
    res.send("Registration received!");
});
});
app.get("/login", (req, res) => {
    res.render("login");
});
app.get("/flights", (req, res) => {
    res.render("flights");
});

app.get("/booking", (req, res) => {
    res.render("booking");
});

app.get("/confirmation", (req, res) => {
    res.render("confirmation");
});

app.get("/admin", (req, res) => {
    res.render("admin");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});