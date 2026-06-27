const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Department = require("./Department");

const Employee = sequelize.define(
  "Employee",
  {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
    },

    employeeCode: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: true,
    },

    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },

    email: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },

    mobile: {
      type: DataTypes.STRING(15),
      allowNull: false,
      unique: true,
      validate: {
        len: [10, 15],
      },
    },

    designation: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },

    status: {
      type: DataTypes.ENUM("ACTIVE", "INACTIVE"),
      defaultValue: "ACTIVE",
    },
  },
  {
    tableName: "employees",
    timestamps: true,
  }
);

Department.hasMany(Employee, {
  foreignKey: "departmentId",
});

Employee.belongsTo(Department, {
  foreignKey: "departmentId",
});

module.exports = Employee;