import connectDB from "../lib/db-config";
import User from "../models/User";
import bcrypt from "bcryptjs";

async function createDemoUser() {
    try {
        await connectDB();

        const demoEmail = "usethistologin@gmail.com";

        // Check if demo user already exists
        const existingUser = await User.findOne({ email: demoEmail });

        if (existingUser) {
            console.log("Demo user already exists!");
            process.exit(0);
        }

        // Hash password
        const hashedPassword = await bcrypt.hash("usethispassword", 10);

        // Create demo user with admin privileges
        const demoUser = await User.create({
            name: "Demo User",
            email: demoEmail,
            password: hashedPassword,
            role: "admin",
            isVerified: true, // Pre-verified for immediate access
        });

        console.log("Demo user created successfully!");
        console.log("Email: usethistologin@gmail.com");
        console.log("Password: usethispassword");
        console.log("Role: admin");

        process.exit(0);
    } catch (error) {
        console.error("Error creating demo user:", error);
        process.exit(1);
    }
}

createDemoUser();
