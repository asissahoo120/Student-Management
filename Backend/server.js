const dotenv = require("dotenv");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
dotenv.config();

const PORT = process.env.PORT || 8070;

// CORS FIX
app.use(cors({ origin: "*", credentials: true }));

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept"
  );
  res.header(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, OPTIONS"
  );
  next();
});

// JSON parser
app.use(express.json());

// DB connection
const URL = process.env.MONGODB_URL;
console.log("Mongo URL:", URL);

mongoose
  .connect(URL)
  .then(() => {
    console.log("MongoDB Connected Successfully");
  })
  .catch((err) => {
    console.error("MongoDB Connection Failed:", err);
  });

// Routes
const studentRoute = require("./routes/students_route");
app.use("/student", studentRoute);

// Server start
app.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
});