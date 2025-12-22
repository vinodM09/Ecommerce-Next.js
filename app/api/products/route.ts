import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import connectDB from "@/lib/db-config";
import Product from "@/models/Product";

interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  inventory: number;
  image: string;
  lastUpdated: string;
}

// GET all products
export async function GET() {
  try {
    await connectDB();
    const products = await Product.find({}).sort({ createdAt: -1 });
    return NextResponse.json(products, { status: 200 });
  } catch (error) {
    console.error("GET /api/products error:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

// POST create new product
export async function POST(request: Request) {
  try {
    const form = await request.formData();

    const name = form.get("name")?.toString() || "";
    const price = parseFloat(form.get("price")?.toString() || "0");
    const category = form.get("category")?.toString() || "Uncategorized";
    const description = form.get("description")?.toString() || "";
    const inventory = parseInt(form.get("inventory")?.toString() || "0");
    const slug =
      form.get("slug")?.toString() ||
      name.toLowerCase().replace(/\s+/g, "-");
    const lastUpdated =
      form.get("lastUpdated")?.toString() || new Date().toISOString();

    // Handle image upload
    const file = form.get("image");
    let imagePath = "";

    if (file && typeof file !== "string") {
      const filename = `${Date.now()}-${(file.name || "upload").replace(
        /\s+/g,
        "-"
      )}`;
      const buffer = Buffer.from(await file.arrayBuffer());

      const imagesDir = path.join(process.cwd(), "public", "images");
      if (!fs.existsSync(imagesDir)) {
        fs.mkdirSync(imagesDir, { recursive: true });
      }

      const filepath = path.join(imagesDir, filename);
      fs.writeFileSync(filepath, buffer);
      imagePath = `/images/${filename}`;
    }

    // Create a new product document for MongoDB
    const newProduct = new Product({
      name,
      slug,
      description,
      price,
      category,
      inventory,
      image: imagePath || "/images/default.png",
      lastUpdated: new Date(),
      createdAt: new Date(),
    });

    // Save to MongoDB
    await connectDB();
    await newProduct.save();

    return NextResponse.json(newProduct, { status: 201 });
  } catch (err) {
    console.error("POST /api/products error:", err);
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}