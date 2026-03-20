require("dotenv").config();

const app = require("./src/app");
const { connectDB, sequelize } = require("./src/configs/db");

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    // DB connection
    await connectDB();

    // Sync models (dev only)
    await sequelize.sync();

    // Start server
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();