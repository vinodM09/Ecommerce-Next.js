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

interface RouteContext {
  params: Promise<{ slug: string }>;
}

// GET /api/products/[slug]
export async function GET(
  _request: Request,
  context: RouteContext
): Promise<NextResponse> {
  try {
    await connectDB();
    const { slug } = await context.params;
    const product = await Product.findOne({ slug });

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json(product, { status: 200 });
  } catch (err) {
    console.error("GET /api/products/[slug] error:", err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

// PUT /api/products/[slug]
export async function PUT(
  request: Request,
  context: RouteContext
): Promise<NextResponse> {
  try {
    await connectDB();
    const { slug } = await context.params;
    const product = await Product.findOne({ slug });

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const form = await request.formData();

    const name = form.get("name")?.toString() || product.name;
    const price = parseFloat(form.get("price")?.toString() || String(product.price));
    const category = form.get("category")?.toString() || product.category;
    const description = form.get("description")?.toString() || product.description;
    const inventory = parseInt(form.get("inventory")?.toString() || String(product.inventory));
    const newSlug = form.get("slug")?.toString() || name.toLowerCase().replace(/\s+/g, "-");

    // Handle image upload if provided
    const file = form.get("image");
    let imagePath = product.image;

    if (file && typeof file !== "string") {
      const filename = `${Date.now()}-${(file.name || "upload").replace(/\s+/g, "-")}`;
      const buffer = Buffer.from(await file.arrayBuffer());

      const imagesDir = path.join(process.cwd(), "public", "images");
      if (!fs.existsSync(imagesDir)) {
        fs.mkdirSync(imagesDir, { recursive: true });
      }

      const filepath = path.join(imagesDir, filename);
      fs.writeFileSync(filepath, buffer);
      imagePath = `/images/${filename}`;
    }

    // Update product fields
    product.name = name;
    product.slug = newSlug;
    product.description = description;
    product.price = price;
    product.category = category;
    product.inventory = inventory;
    product.image = imagePath;
    product.lastUpdated = new Date();

    await product.save();

    return NextResponse.json(product, { status: 200 });
  } catch (err) {
    console.error("PUT /api/products/[slug] error:", err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}