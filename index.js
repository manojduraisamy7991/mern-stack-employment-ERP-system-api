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

// GET SINGLE EMPLOYEE API
app.get("/api/employee/:id", async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    console.log(employee);
    if (employee) {
      return res.json(employee);
    }

    return res.status(404).json({
      message: "Employee Not Found",
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
});
// DELETE API
app.delete('/api/employees',async(req,res)=>{
try {
 const {id} = req.body;
  await Employee.findByIdAndDelete(id);
   res.json({
      message: "Employee Deleted Successfully",
    });
}catch (error) {
  res.status(500).json({
    message: error.message,
  });
}});

// UPDATE API
app.put('/api/employees',async(req,res)=>{
try{
 await Employee.findByIdAndUpdate(req.params.id,req.body,{new:true});
 res.json({    message: "Employee Updated Successfully",
  });
}catch(error){
  res.status(500).json({    message: error.message,
  }); 
}
})

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});