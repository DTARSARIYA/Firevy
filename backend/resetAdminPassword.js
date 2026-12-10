
import dotenv from "dotenv";
import mongoose from "mongoose";
import readline from "node:readline/promises";
import { stdin, stdout } from "node:process";
import Admin from "./models/Admin.js";

dotenv.config();

const rl = readline.createInterface({ input: stdin, output: stdout });

try {
  const email = await rl.question("Enter your existing admin email: ");
  const password = await rl.question("Enter your new password: ");
  const confirmPassword = await rl.question("Confirm your new password: ");

  if (password.length < 8) {
    throw new Error("Password must contain at least 8 characters.");
  }

  if (password !== confirmPassword) {
    throw new Error("Passwords do not match.");
  }

  await mongoose.connect(process.env.MONGO_URI);

  const admin = await Admin.findOne({
    email: email.trim().toLowerCase(),
  });

  if (!admin) {
    throw new Error("Admin account not found. Check your existing email.");
  }

  admin.password = password;
  admin.tokenVersion = (admin.tokenVersion ?? 0) + 1;
  await admin.save();

  console.log("Admin password updated successfully.");
} catch (error) {
  console.error("Password reset failed:", error.message);
} finally {
  rl.close();
  await mongoose.disconnect().catch(() => {});
}
