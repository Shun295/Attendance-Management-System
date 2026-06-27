const app = require("./app");
const sequelize = require("./config/database");
require("dotenv").config();

// Import all models
require("./models/Department");
require("./models/Employee");
require("./models/Attendance");
require("./models/User");

const PORT = process.env.PORT || 5000;

const connectDB = async (retries = 10) => {
  while (retries > 0) {
    try {
      await sequelize.sync({ alter: true });

      console.log("✅ Database Connected Successfully");
      console.log("✅ Tables Created Successfully");

      app.listen(PORT, () => {
        console.log(`🚀 Server running on port ${PORT}`);
      });

      return;
    } catch (err) {
      console.log("⏳ Waiting for MySQL...");
      console.log(err.message);

      retries--;

      if (retries === 0) {
        console.error("❌ Could not connect to MySQL");
        process.exit(1);
      }

      await new Promise(resolve => setTimeout(resolve, 5000));
    }
  }
};

connectDB();