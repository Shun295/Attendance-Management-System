const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Employee = require("./Employee");

const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
    },

    username: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },

    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },

    role: {
      type: DataTypes.ENUM("ADMIN", "EMPLOYEE"),
      allowNull: false,
      defaultValue: "EMPLOYEE",
    },
  },
  {
    tableName: "users",
    timestamps: true,
  }
);

// Relationship
Employee.hasOne(User, {
  foreignKey: "employeeId",
});

User.belongsTo(Employee, {
  foreignKey: "employeeId",
});

module.exports = User;