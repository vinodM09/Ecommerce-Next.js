"use client";

import React, { useState } from "react";
import { useSnackbar } from "@/app/components/SnackbarProvider";

interface Product {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  price: number;
  category: string;
  inventory: number;
  image?: string;
  lastUpdated?: string;
}

interface EditProductRowProps {
  product: Product;
  editingId: string | null;
  setEditingId: (id: string | null) => void;
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  onSave: (id: string, updated: Partial<Product>) => void;
}

export default function EditProductRow({
  product,
  editingId,
  setEditingId,
  setProducts,
  onSave,
}: EditProductRowProps) {
  const [local, setLocal] = useState<Product>({ ...product });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const { showSnackbar } = useSnackbar();

  const save = async () => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("name", local.name);
      formData.append("price", String(local.price));
      formData.append("category", local.category);
      formData.append("description", local.description ?? "");
      formData.append("inventory", String(local.inventory ?? 0));
      formData.append("slug", local.slug ?? local.name.toLowerCase().replace(/\s+/g, "-"));
      formData.append("lastUpdated", new Date().toISOString());
      if (imageFile) formData.append("image", imageFile);

      const res = await fetch(`/api/products/${product.slug}`, {
        method: "PUT",
        body: formData,
      });

      if (!res.ok) {
        const body = await res.text();
        console.error("Update failed:", res.status, body);
        showSnackbar("Failed to update product", "error");
      } else {
        const updatedProduct = await res.json();
        // Update parent products state
        setProducts((prev) => prev.map((p) => (p._id === product._id ? updatedProduct : p)));
        showSnackbar("Product updated successfully", "success");
        setEditingId(null);
        onSave(product._id, updatedProduct);
      }
    } catch (err) {
      console.error(err);
      showSnackbar("Failed to update product", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <tr key={product._id} className="border-b border-gray-100 hover:bg-gray-50">
      <td className="p-2">
        {editingId === product._id ? (
          <div className="flex items-start gap-3">
            {product.image && (
              <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded flex-shrink-0" />
            )}
            <div className="flex-1 min-w-0">
              <input
                className="border p-1 rounded w-full mb-2"
                value={local.name}
                onChange={(e) => setLocal({ ...local, name: e.target.value })}
                placeholder="Product Name"
              />
              <textarea
                className="border p-1 rounded w-full text-sm"
                rows={2}
                value={local.description || ""}
                onChange={(e) => setLocal({ ...local, description: e.target.value })}
                placeholder="Description"
              />
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            {product.image ? (
              <img src={product.image} alt={product.name} className="w-10 h-10 object-cover rounded" />
            ) : null}
            <span>{product.name}</span>
          </div>
        )}
      </td>

      <td className="p-2">
        {editingId === product._id ? (
          <input
            className="border p-1 rounded w-full"
            value={local.category}
            onChange={(e) => setLocal({ ...local, category: e.target.value })}
          />
        ) : (
          product.category
        )}
      </td>

      <td className="p-2">
        {editingId === product._id ? (
          <input
            className="border p-1 rounded w-24"
            type="number"
            value={local.price}
            onChange={(e) => setLocal({ ...local, price: parseFloat(e.target.value || "0") })}
          />
        ) : (
          `₹${product.price}`
        )}
      </td>

      <td className="p-2">
        {editingId === product._id ? (
          <input
            className="border p-1 rounded w-20"
            type="number"
            value={local.inventory}
            onChange={(e) => setLocal({ ...local, inventory: parseInt(e.target.value || "0") })}
          />
        ) : (
          product.inventory
        )}
      </td>

      <td className="p-2">
        {editingId === product._id ? (
          <>
            <div className="mb-2">
              <label
                htmlFor={`edit-image-${product._id}`}
                className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-all duration-200 cursor-pointer inline-flex items-center gap-1.5 border border-gray-300"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Change Image
              </label>
              <input
                id={`edit-image-${product._id}`}
                type="file"
                accept="image/*"
                onChange={(e) => setImageFile(e.target.files?.[0] ?? null)}
                className="hidden"
              />
              {imageFile && (
                <div className="mt-1">
                  <span className="text-xs text-gray-600 bg-lime-50 px-2 py-1 rounded">
                    📷 {imageFile.name}
                  </span>
                </div>
              )}
            </div>
            <div className="flex gap-2">
              <button
                className="btn-lime px-4 py-2 min-h-[40px] text-sm rounded-lg font-semibold flex items-center justify-center"
                onClick={save}
                disabled={loading}
              >
                {loading ? "Saving..." : "Save"}
              </button>
              <button
                className="glass px-4 py-2 text-sm rounded-lg font-semibold text-gray-700 hover:bg-gray-100 transition-colors"
                onClick={() => setEditingId(null)}
              >
                Cancel
              </button>
            </div>
          </>
        ) : (
          <div className="flex gap-2 justify-center">
            <button
              className="btn-lime px-4 py-2 text-sm rounded-lg font-semibold"
              onClick={() => setEditingId(product._id)}
            >
              Edit
            </button>
          </div>
        )}
      </td>


    </tr>
  );
}