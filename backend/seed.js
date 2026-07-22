// Run with: node seed.js
// Creates a default admin user so you can log in immediately.
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import User from "./models/User.js";

dotenv.config();

const seedAdmin = async () => {
  await connectDB();

  const email = "admin@example.com";
  const password = "admin123";

  const existing = await User.findOne({ email });
  if (existing) {
    console.log(`Admin user already exists: ${email}`);
    process.exit(0);
  }

  await User.create({
    name: "Admin",
    email,
    password,
    role: "admin",
  });

  console.log("Admin user created successfully:");
  console.log(`  Email:    ${email}`);
  console.log(`  Password: ${password}`);
  process.exit(0);
};

seedAdmin().catch((err) => {
  console.error(err);
  process.exit(1);
});
