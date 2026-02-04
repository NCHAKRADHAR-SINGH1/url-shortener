const express = require("express");
const connectDB = require("./config/db");
const urlRoutes = require("./routes/url.routes");
const dotenv = require("dotenv");
require("dotenv").config();

const app = express();

connectDB();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.set("view engine", "ejs");
app.set("views", "views");

app.use("/", urlRoutes);

module.exports = app;

