const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

const Employee = require("./models");
const connectDB = require("./db");

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API Running...");
});


// CREATE API
app.post("/api/employees", async (req, res) => {
  try {
    const employee = await Employee.create(req.body);

    res.json(employee);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// GET API
app.get("/api/employees", async (req, res) => {
  try {
    const employees = await Employee.find();

    res.json(employees);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});