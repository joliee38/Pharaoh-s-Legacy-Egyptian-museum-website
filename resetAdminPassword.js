require("dotenv").config({ path: __dirname + "/.env" });

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

async function resetPassword() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const user = await User.findOne({
      email: "admin@pharaohslegacy.com"
    });

    if (!user) {
      throw new Error("Admin account not found.");
    }

    const password = process.env.ADMIN_PASSWORD;

    if (!password || password.length < 12) {
      throw new Error("Password must be at least 12 characters.");
    }

    user.password = await bcrypt.hash(password, 12);
    user.role = "admin";
    user.isActive = true;

    await user.save();

    console.log("Admin password reset successfully!");
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

resetPassword();