const employeeService = require("../services/employee.service");

const createEmployee = async (req, res) => {
  try {
    const employee = await employeeService.createEmployee(req.body);
    res.status(201).json(employee);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getAllEmployees = async (req, res) => {
  const employees = await employeeService.getAllEmployees();
  res.json(employees);
};

const getEmployeeById = async (req, res) => {
  const employee = await employeeService.getEmployeeById(req.params.id);

  if (!employee) {
    return res.status(404).json({ message: "Employee not found" });
  }

  res.json(employee);
};

const updateEmployee = async (req, res) => {
  const employee = await employeeService.updateEmployee(
    req.params.id,
    req.body
  );

  if (!employee) {
    return res.status(404).json({ message: "Employee not found" });
  }

  res.json(employee);
};

const deleteEmployee = async (req, res) => {
  const result = await employeeService.deleteEmployee(req.params.id);

  if (!result) {
    return res.status(404).json({ message: "Employee not found" });
  }

  res.json({ message: "Employee deleted successfully" });
};

module.exports = {
  createEmployee,
  getAllEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
};