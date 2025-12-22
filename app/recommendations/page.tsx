"use client";

import { useState, useEffect } from "react";
import WishlistButton from "../components/WishlistButton";
import ThreeDotLoader from "../components/ThreeDotLoader";

type Product = {
  _id: string;
  name: string;
  price: number;
  image?: string;
  slug: string;
};

export default function RecommendationsPage() {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [visibleCount, setVisibleCount] = useState(3);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
        const res = await fetch(`${baseUrl}/api/products`);
        if (!res.ok) throw new Error("Failed to fetch products");
        const data = await res.json();
        // Get random 12 products for recommendations
        const shuffled = [...data].sort(() => 0.5 - Math.random());
        setAllProducts(shuffled.slice(0, 12));
      } catch (error) {
        console.error("Failed to fetch recommended products:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const handleShowMore = () => {
    setVisibleCount((prev) => Math.min(prev + 3, allProducts.length));
  };

  const visibleProducts = allProducts.slice(0, visibleCount);
  const hasMore = visibleCount < allProducts.length;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="glass rounded-3xl px-12 py-8 animate-scale-in">
          <ThreeDotLoader size="lg" />
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-lime-400 text-black text-sm font-semibold rounded-full shadow-md">
              Curated for You
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Recommended Products
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hand-picked products based on your preferences
          </p>
        </div>

        {/* Product Grid */}
        {allProducts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
              {visibleProducts.map((product, index) => (
                <div
                  key={product._id}
                  className="glass rounded-2xl overflow-hidden hover-lift"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="aspect-square overflow-hidden bg-gray-100">
                    <img
                      src={product.image || "https://via.placeholder.com/400x400?text=No+Image"}
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h2>
                    <p className="text-2xl font-bold text-gray-900 mb-4">
                      ₹{product.price.toLocaleString()}
                    </p>
                    <WishlistButton productId={product._id} />
                  </div>
                </div>
              ))}
            </div>

            {/* Show More Button */}
            {hasMore && (
              <div className="flex justify-center mt-12 animate-fade-in">
                <button
                  onClick={handleShowMore}
                  className="px-8 py-4 bg-lime-400 text-black font-semibold rounded-xl shadow-lg hover:bg-lime-500 hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
                >
                  Show More
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600">No products available at the moment.</p>
          </div>
        )}
      </div>
    </main>
  );
}