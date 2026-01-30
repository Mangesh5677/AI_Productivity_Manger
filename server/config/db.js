const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://mangeshshinde61499_db_user:nK8vHsICUfHJLFOV@cluster0.5dtsbme.mongodb.net/ai_productivity_manager?retryWrites=true&w=majority"
    );
    console.log("MongoDB Connected");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
