// Quick script to create demo user - run with: node --env-file=.env.local scripts/create-demo-user-quick.mjs
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
    console.error('Error: MONGODB_URI not found in environment');
    process.exit(1);
}

// User Schema (simplified)
const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    role: String,
    isVerified: Boolean,
    createdAt: { type: Date, default: Date.now }
});

const User = mongoose.models.User || mongoose.model('User', userSchema);

async function createDemoUser() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');

        const demoEmail = 'usethistologin@gmail.com';

        // Check if demo user exists
        const existingUser = await User.findOne({ email: demoEmail });

        if (existingUser) {
            console.log('Demo user already exists!');
            console.log('Email:', demoEmail);
            console.log('Password: usethispassword');
            await mongoose.connection.close();
            process.exit(0);
        }

        // Hash password
        const hashedPassword = await bcrypt.hash('usethispassword', 10);

        // Create demo user
        await User.create({
            name: 'Demo User',
            email: demoEmail,
            password: hashedPassword,
            role: 'admin',
            isVerified: true,
        });

        console.log('✅ Demo user created successfully!');
        console.log('Email: usethistologin@gmail.com');
        console.log('Password: usethispassword');
        console.log('Role: admin');

        await mongoose.connection.close();
        process.exit(0);
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
}

createDemoUser();
