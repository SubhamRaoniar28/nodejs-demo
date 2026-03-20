const express = require("express");

const employeeRoutes = require("./routes/employee.routes");

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api/employees", employeeRoutes);

// Health route
app.get("/", (req, res) => {
  res.send("Employee service is running");
});

module.exports = app;