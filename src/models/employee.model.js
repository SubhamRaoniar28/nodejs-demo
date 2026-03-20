const { DataTypes } = require("sequelize");
const { sequelize } = require("../configs/db");

const Employee = sequelize.define(
  "Employee",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    position: {
      type: DataTypes.STRING,
    },
    salary: {
      type: DataTypes.FLOAT,
    },
  },
  {
    tableName: "employees",
    timestamps: true,
  }
);

module.exports = Employee;