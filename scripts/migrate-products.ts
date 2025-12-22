import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';

// Load environment variables
dotenv.config({ path: path.join(process.cwd(), '.env.local') });

// Import product data and model
import products from '../data/products';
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

async function migrateProducts() {
    try {
        console.log('🔄 Connecting to MongoDB...');
        await mongoose.connect(MONGODB_URI as string);
        console.log('✅ Connected to MongoDB\n');

        // Check if products already exist
        const existingCount = await Product.countDocuments();
        if (existingCount > 0) {
            console.log(`⚠️  Found ${existingCount} existing products in database`);
            console.log('Do you want to:');
            console.log('  1. Skip migration (keep existing products)');
            console.log('  2. Clear and re-import (WARNING: deletes all products)');
            console.log('\nTo proceed, modify this script or clear manually.\n');

            // For safety, we'll skip by default
            console.log('Skipping migration to prevent data loss.');
            console.log('If you want to re-import, delete products from MongoDB first.\n');
            return;
        }

        console.log(`📦 Migrating ${products.length} products to MongoDB...\n`);

        let successCount = 0;
        let errorCount = 0;

        for (const productData of products) {
            try {
                // Remove the string _id and let MongoDB generate ObjectId
                const { _id, ...productWithoutId } = productData;

                const product = new Product({
                    ...productWithoutId,
                    // Ensure image path is preserved
                    image: productData.image,
                    // Convert lastUpdated string to Date
                    lastUpdated: new Date(productData.lastUpdated),
                    createdAt: new Date(),
                });

                await product.save();
                console.log(`✓ Migrated: ${product.name} (${product.slug})`);
                console.log(`  Image: ${product.image}`);
                console.log(`  MongoDB ID: ${product._id}\n`);
                successCount++;
            } catch (error) {
                console.error(`✗ Failed to migrate: ${productData.name}`);
                console.error(`  Error: ${error}\n`);
                errorCount++;
            }
        }

        console.log('\n' + '='.repeat(50));
        console.log('📊 Migration Summary:');
        console.log(`   ✅ Successful: ${successCount}`);
        console.log(`   ❌ Failed: ${errorCount}`);
        console.log(`   📁 Total: ${products.length}`);
        console.log('='.repeat(50) + '\n');

        if (successCount > 0) {
            console.log('🎉 Products migrated successfully!');
            console.log('📝 Note: Images remain in /public/images/ directory');
            console.log('   Products store only the path (e.g., /images/telescope.avif)\n');
        }

    } catch (error) {
        console.error('❌ Migration failed:', error);
        process.exit(1);
    } finally {
        await mongoose.connection.close();
        console.log('🔌 Database connection closed');
    }
}

// Run migration
migrateProducts();
