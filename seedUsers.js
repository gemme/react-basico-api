require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/userModel");

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected for seeding"))
  .catch((err) => console.log(err));

// Generate random user data
const generateUsers = (count) => {
  const users = [];
  const firstNames = ["John", "Jane", "Mike", "Sarah", "David", "Emily", "Chris", "Lisa", "Tom", "Anna", "Mark", "Jessica", "Paul", "Michelle", "Steve", "Amanda", "Kevin", "Nicole", "Ryan", "Jennifer"];
  const lastNames = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin"];
  const domains = ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "example.com"];

  for (let i = 1; i <= count; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const domain = domains[Math.floor(Math.random() * domains.length)];

    // Generate random date of birth (18-65 years old)
    const currentYear = new Date().getFullYear();
    const birthYear = currentYear - Math.floor(Math.random() * 47) - 18;
    const birthMonth = Math.floor(Math.random() * 12);
    const birthDay = Math.floor(Math.random() * 28) + 1;

    users.push({
      name: `${firstName} ${lastName}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@${domain}`,
      dob: new Date(birthYear, birthMonth, birthDay),
      username: `${firstName.toLowerCase()}${lastName.toLowerCase()}${i}`,
      password: "password123" // This will be hashed by the pre-save hook
    });
  }

  return users;
};

// Seed the database
const seedDatabase = async () => {
  try {
    // Clear existing users (optional - remove this line if you want to keep existing users)
    await User.deleteMany({});
    console.log("Existing users cleared");

    // Generate and insert users
    const users = generateUsers(150); // Creating 150 users
    await User.insertMany(users);

    console.log(`Successfully added ${users.length} users to the database`);

    // Show some stats
    const totalUsers = await User.countDocuments();
    console.log(`Total users in database: ${totalUsers}`);

    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();