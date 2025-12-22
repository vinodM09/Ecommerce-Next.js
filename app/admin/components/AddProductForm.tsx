"use client";

import { useState, FormEvent } from "react";
import ThreeDotLoader from "../../components/ThreeDotLoader";

interface AddProductFormProps {
  onAdd: () => void;
}

export default function AddProductForm({ onAdd }: AddProductFormProps) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState<string>("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [inventory, setInventory] = useState<string>("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const [snackOpen, setSnackOpen] = useState(false);
  const [snackMsg, setSnackMsg] = useState("");
  const [snackSeverity, setSnackSeverity] = useState<"success" | "error">(
    "success"
  );

  const showSnack = (msg: string, severity: "success" | "error" = "success") => {
    setSnackMsg(msg);
    setSnackSeverity(severity);
    setSnackOpen(true);
  };

  const addProduct = async (e: FormEvent) => {
    e.preventDefault();

    if (!name || !price || !category) {
      showSnack("Name, price and category are required", "error");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("description", description);
      formData.append("inventory", inventory || "0");
      formData.append("slug", name.toLowerCase().trim().replace(/\s+/g, "-"));
      formData.append("lastUpdated", new Date().toISOString());
      if (imageFile) formData.append("image", imageFile);

      const res = await fetch("/api/products", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const body = await res.text();
        console.error("Add product failed:", res.status, body);
        showSnack("Failed to add product", "error");
      } else {
        showSnack("Product added successfully", "success");
        // reset form
        setName("");
        setPrice("");
        setCategory("");
        setDescription("");
        setInventory("");
        setImageFile(null);
        onAdd();
      }
    } catch (err) {
      console.error(err);
      showSnack("Failed to add product", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="glass rounded-2xl p-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Add New Product</h2>

      <form
        onSubmit={addProduct}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {/* Product Name */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Product Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full px-4 py-3 bg-white rounded-xl border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-lime-400 focus:border-transparent transition-all duration-200"
            placeholder="Enter product name"
          />
        </div>

        {/* Price */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Price (₹) <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
            min="0"
            step="0.01"
            className="w-full px-4 py-3 bg-white rounded-xl border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-lime-400 focus:border-transparent transition-all duration-200"
            placeholder="0.00"
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Category <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
            className="w-full px-4 py-3 bg-white rounded-xl border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-lime-400 focus:border-transparent transition-all duration-200"
            placeholder="e.g., Electronics, Clothing"
          />
        </div>

        {/* Inventory Count */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Inventory Count
          </label>
          <input
            type="number"
            value={inventory}
            onChange={(e) => setInventory(e.target.value)}
            min="0"
            className="w-full px-4 py-3 bg-white rounded-xl border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-lime-400 focus:border-transparent transition-all duration-200"
            placeholder="0"
          />
        </div>

        {/* Description */}
        <div className="md:col-span-2 lg:col-span-3">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full px-4 py-3 bg-white rounded-xl border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-lime-400 focus:border-transparent transition-all duration-200 resize-none"
            placeholder="Product description..."
          />
        </div>

        {/* Image Upload */}
        <div className="md:col-span-2 lg:col-span-3">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Product Image
          </label>
          <div className="flex items-center gap-3">
            <label
              htmlFor="product-image"
              className="px-6 py-3 bg-white text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-200 cursor-pointer inline-flex items-center gap-2 border-2 border-gray-300 hover:border-lime-400 shadow-sm hover:shadow-md"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Choose Image
            </label>
            <input
              id="product-image"
              type="file"
              accept="image/*"
              onChange={(e) => {
                const f = e.target.files?.[0] ?? null;
                setImageFile(f);
              }}
              className="hidden"
            />
            {imageFile && (
              <span className="text-sm text-gray-700 bg-lime-100 px-4 py-2 rounded-xl font-medium border border-lime-300 flex items-center gap-2">
                <svg className="w-4 h-4 text-lime-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {imageFile.name}
              </span>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <div className="md:col-span-2 lg:col-span-3">
          <button
            className="btn-lime px-8 py-3 min-h-[48px] rounded-xl font-bold shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed min-w-[160px] flex items-center justify-center"
            type="submit"
            disabled={loading}
          >
            {loading ? <ThreeDotLoader size="sm" color="bg-black" /> : "Add Product"}
          </button>
        </div>
      </form>

      {/* Custom Snackbar */}
      {snackOpen && (
        <div className="fixed bottom-6 right-6 z-50 animate-fade-in">
          <div
            className={`glass rounded-xl px-6 py-4 shadow-xl flex items-center gap-3 min-w-[300px] ${snackSeverity === "success"
              ? "border-l-4 border-lime-400"
              : "border-l-4 border-red-500"
              }`}
          >
            {snackSeverity === "success" ? (
              <svg className="w-6 h-6 text-lime-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            ) : (
              <svg className="w-6 h-6 text-red-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            )}
            <p className="text-gray-900 font-medium flex-1">{snackMsg}</p>
            <button
              onClick={() => setSnackOpen(false)}
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}