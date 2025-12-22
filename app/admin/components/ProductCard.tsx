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

interface ProductCardProps {
    product: Product;
    editingId: string | null;
    setEditingId: (id: string | null) => void;
    setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
    onSave: (id: string, updated: Partial<Product>) => void;
}

export default function ProductCard({
    product,
    editingId,
    setEditingId,
    setProducts,
    onSave,
}: ProductCardProps) {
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

    const isEditing = editingId === product._id;

    return (
        <>
            <div className="bg-white border-b border-gray-200 last:border-b-0">
                <div className="p-3">
                    {/* View Mode */}
                    {!isEditing ? (
                        <div className="flex items-start gap-3">
                            {product.image && (
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                                />
                            )}
                            <div className="flex-1 min-w-0">
                                <h3 className="font-bold text-gray-900 text-base mb-0.5 line-clamp-1">{product.name}</h3>
                                <p className="text-xs text-gray-600 mb-1">{product.category}</p>
                                <div className="flex gap-3">
                                    <div>
                                        <p className="text-xs text-gray-500">₹{product.price.toLocaleString()}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500">Stock: {product.inventory}</p>
                                    </div>
                                </div>
                            </div>
                            <button
                                className="btn-lime px-3 py-1 text-xs rounded-md font-medium flex-shrink-0 self-start"
                                onClick={() => setEditingId(product._id)}
                            >
                                Edit
                            </button>
                        </div>
                    ) : (
                        /* Edit Mode */
                        <>
                            {/* Image and Name row */}
                            <div className="flex items-start gap-3 mb-2">
                                {product.image && (
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                                    />
                                )}
                                <div className="flex-1 min-w-0">
                                    <label className="block text-xs text-gray-500 mb-1">Name</label>
                                    <input
                                        className="border border-gray-300 p-1.5 rounded-lg w-full text-sm"
                                        value={local.name}
                                        onChange={(e) => setLocal({ ...local, name: e.target.value })}
                                    />
                                </div>
                            </div>

                            {/* Category */}
                            <div className="mb-2">
                                <label className="block text-xs text-gray-500 mb-1">Category</label>
                                <input
                                    className="border border-gray-300 p-1.5 rounded-lg w-full text-sm"
                                    value={local.category}
                                    onChange={(e) => setLocal({ ...local, category: e.target.value })}
                                />
                            </div>

                            {/* Price and Inventory */}
                            <div className="grid grid-cols-2 gap-2 mb-2">
                                <div>
                                    <label className="block text-xs text-gray-500 mb-1">Price (₹)</label>
                                    <input
                                        className="border border-gray-300 p-1.5 rounded-lg w-full text-sm"
                                        type="number"
                                        value={local.price}
                                        onChange={(e) => setLocal({ ...local, price: parseFloat(e.target.value || "0") })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs text-gray-500 mb-1">Inventory</label>
                                    <input
                                        className="border border-gray-300 p-1.5 rounded-lg w-full text-sm"
                                        type="number"
                                        value={local.inventory}
                                        onChange={(e) => setLocal({ ...local, inventory: parseInt(e.target.value || "0") })}
                                    />
                                </div>
                            </div>

                            {/* Description */}
                            <div className="mb-2">
                                <label className="block text-xs text-gray-500 mb-1">Description</label>
                                <textarea
                                    className="border border-gray-300 p-1.5 rounded-lg w-full text-sm"
                                    rows={2}
                                    value={local.description || ""}
                                    onChange={(e) => setLocal({ ...local, description: e.target.value })}
                                />
                            </div>

                            {/* Image Upload */}
                            <div className="mb-2">
                                <label
                                    htmlFor={`edit-image-${product._id}`}
                                    className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-xs font-medium hover:bg-gray-200 transition-all duration-200 cursor-pointer inline-flex items-center gap-1.5 border border-gray-300"
                                >
                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

                            {/* Action Buttons */}
                            <div className="flex gap-2">
                                <button
                                    className="btn-lime px-3 py-1.5 min-h-[36px] text-xs rounded-lg font-semibold flex-1 flex items-center justify-center"
                                    onClick={save}
                                    disabled={loading}
                                >
                                    {loading ? "Saving..." : "Save"}
                                </button>
                                <button
                                    className="glass px-3 py-1.5 text-xs rounded-lg font-semibold text-gray-700 hover:bg-gray-100 transition-colors flex-1"
                                    onClick={() => setEditingId(null)}
                                >
                                    Cancel
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>


        </>
    );
}
