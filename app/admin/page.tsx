"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import AddProductForm from "./components/AddProductForm";
import EditProductRow from "./components/EditProductRow";
import ProductCard from "./components/ProductCard";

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

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const productListRef = useRef<HTMLDivElement>(null);

  async function fetchProducts() {
    try {
      const res = await fetch("/api/products", { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Fetch products error:", err);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  const updateProduct = (id: string, updated: Partial<Product>) => {
    setProducts((prev) => prev.map((p) => (p._id === id ? { ...p, ...updated } : p)));
    setEditingId(null);
  };

  // Pagination logic
  const totalPages = Math.ceil(products.length / itemsPerPage);
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return products.slice(startIndex, endIndex);
  }, [products, currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // Scroll to product list section instead of top
    productListRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className="min-h-screen px-4 py-8 w-full">
      <div className="max-w-6xl mx-auto space-y-8">

        <AddProductForm onAdd={fetchProducts} />

        <section ref={productListRef} className="glass rounded-2xl pt-6 md:p-6 animate-fade-in">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 pl-6 md:pl-0">Product List</h2>
            {products.length > 0 && (
              <span className="text-sm text-gray-600 pr-6 md:pr-0">
                {products.length} total product{products.length !== 1 ? 's' : ''}
              </span>
            )}
          </div>

          {products.length === 0 ? (
            <p className="text-gray-600 text-center py-8">No products found.</p>
          ) : (
            <>
              {/* Desktop Table View - visible on md and above */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b-2 border-gray-200 text-left">
                      <th className="p-3 text-gray-900 font-bold">Name</th>
                      <th className="p-3 text-gray-900 font-bold">Category</th>
                      <th className="p-3 text-gray-900 font-bold">Price (₹)</th>
                      <th className="p-3 text-gray-900 font-bold">Inventory</th>
                      <th className="p-3 text-center text-gray-900 font-bold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedProducts.map((p) => (
                      <EditProductRow
                        key={p._id}
                        product={p}
                        editingId={editingId}
                        setEditingId={setEditingId}
                        setProducts={setProducts}
                        onSave={updateProduct}
                      />
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card View - visible below md, continuous with no gaps */}
              <div className="md:hidden overflow-hidden">
                {paginatedProducts.map((p) => (
                  <ProductCard
                    key={p._id}
                    product={p}
                    editingId={editingId}
                    setEditingId={setEditingId}
                    setProducts={setProducts}
                    onSave={updateProduct}
                  />
                ))}
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-6 pt-6 border-t border-gray-200 py-6 md:py-0 md:pt-6">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="px-4 py-2 rounded-lg font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                  >
                    ← Previous
                  </button>

                  <div className="flex gap-1">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        onClick={() => handlePageChange(page)}
                        className={`w-10 h-10 rounded-lg font-medium transition-all duration-200 ${currentPage === page
                          ? 'bg-lime-400 text-black shadow-md'
                          : 'text-gray-700 hover:bg-gray-100'
                          }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 rounded-lg font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                  >
                    Next →
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </main>
  );
}