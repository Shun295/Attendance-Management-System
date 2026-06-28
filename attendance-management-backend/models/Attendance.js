const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Employee = require("./Employee");

const Attendance = sequelize.define(
  "Attendance",
  {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
    },

    attendanceDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },

    checkInTime: {
      type: DataTypes.TIME,
      allowNull: true,
    },

    checkOutTime: {
      type: DataTypes.TIME,
      allowNull: true,
    },

    attendanceStatus: {
      type: DataTypes.ENUM("PRESENT", "ABSENT", "HALF_DAY"),
      allowNull: false,
    },
  },
  {
    tableName: "attendance",
    timestamps: true,
  }
);

// Relationship
//ONEToMany
Employee.hasMany(Attendance, {
  foreignKey: "employeeId",
});

//ManyToOne
Attendance.belongsTo(Employee, {
  foreignKey: "employeeId",
});

module.exports = Attendance;