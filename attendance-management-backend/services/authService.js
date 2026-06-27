const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Employee = require("../models/Employee");

const registerAdmin = async (userData) => {
  const { username, password} = userData;

  const existingUser = await User.findOne({ where: { username } });

  if (existingUser) {
    throw new Error("Username already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    username,
    password: hashedPassword,
    role: "ADMIN"
  });

  return user;
};

const login = async (loginData) => {
  const { username, password } = loginData;

  const user = await User.findOne({
    where: { username },
    include: Employee,
  });

  if (!user) {
    throw new Error("Invalid Username");
  }

  const validPassword = await bcrypt.compare(password, user.password);

  if (!validPassword) {
    throw new Error("Invalid Password");
  }

  const token = jwt.sign(
    {
      id: user.id,
      role: user.role
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1d",
    }
  );

  return {
    token,
    user,
  };
};

module.exports = {
  registerAdmin,
  login,
};