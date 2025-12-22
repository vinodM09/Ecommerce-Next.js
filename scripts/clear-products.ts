import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';

// Load environment variables
dotenv.config({ path: path.join(process.cwd(), '.env.local') });

// Import model
import Product from '../models/Product';

const MONGODB_URI = process.env.MONGODB_URI;
const MIGRATION_SECRET = process.env.MIGRATION_SECRET;

if (!MONGODB_URI) {
    console.error('❌ Error: MONGODB_URI is not defined in .env.local');
    process.exit(1);
}

if (!MIGRATION_SECRET) {
    console.error('❌ Error: MIGRATION_SECRET is required to run this script');
    console.error('This script is protected and can only be run by authorized developers.');
    console.error('If you are the project owner, add MIGRATION_SECRET to your .env.local file.\n');
    process.exit(1);
}

async function clearProducts() {
    try {
        console.log('🔄 Connecting to MongoDB...');
        await mongoose.connect(MONGODB_URI as string);
        console.log('✅ Connected to MongoDB\n');

        const count = await Product.countDocuments();
        console.log(`📦 Found ${count} products in database`);

        if (count === 0) {
            console.log('✅ Database is already empty\n');
            return;
        }

        console.log('🗑️  Deleting all products...');
        const result = await Product.deleteMany({});
        console.log(`✅ Deleted ${result.deletedCount} products\n`);

        console.log('🎉 Database cleared successfully!');
        console.log('📝 Run "npm run migrate-products" to re-import with images\n');

    } catch (error) {
        console.error('❌ Clear failed:', error);
        process.exit(1);
    } finally {
        await mongoose.connection.close();
        console.log('🔌 Database connection closed');
    }
}

// Run clear
clearProducts();
