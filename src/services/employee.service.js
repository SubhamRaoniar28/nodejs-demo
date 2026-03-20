const Employee = require("../models/employee.model");

const createEmployee = async (data) => {
  return await Employee.create(data);
};

const getAllEmployees = async () => {
  return await Employee.findAll();
};

const getEmployeeById = async (id) => {
  return await Employee.findByPk(id);
};

const updateEmployee = async (id, data) => {
  const employee = await Employee.findByPk(id);
  if (!employee) return null;

  return await employee.update(data);
};

const deleteEmployee = async (id) => {
  const employee = await Employee.findByPk(id);
  if (!employee) return null;

  await employee.destroy();
  return true;
};

module.exports = {
  createEmployee,
  getAllEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
};