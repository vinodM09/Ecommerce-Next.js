/**
 * This page demonstrates:
 * - Static Site Generation (SSG) + Incremental Static Regeneration (ISR)
 *   using Next.js caching and revalidation every 60 seconds.
 * - Client-side search/filtering for instant results without reloading.
 * - Combined client & server benefits: faster initial load, dynamic UX. -_-
 */

"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import ThreeDotLoader from "./components/ThreeDotLoader";

interface Product {
  _id: string;
  name: string;
  slug: string;
  price: number;
  description?: string;
  category?: string;
  inventory?: number;
  image?: string;
}

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(12);
  const [isMobile, setIsMobile] = useState(false);
  const productGridRef = useRef<HTMLDivElement>(null);

  // Update itemsPerPage and isMobile based on screen size
  useEffect(() => {
    const updateScreenSize = () => {
      // Show 3 items on mobile (max-width: 768px), 8 on larger screens
      const mobile = window.matchMedia("(max-width: 768px)").matches;
      setIsMobile(mobile);
      setItemsPerPage(mobile ? 3 : 8);
    };

    // Set initial value
    updateScreenSize();

    // Update on window resize
    window.addEventListener("resize", updateScreenSize);
    return () => window.removeEventListener("resize", updateScreenSize);
  }, []);

  // Client-side fetch (using ISR cached data from API)
  useEffect(() => {
    async function fetchProducts() {
      try {
        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
        const res = await fetch(`${baseUrl}/api/products`, {
          next: { revalidate: 60 },
        });
        if (!res.ok) throw new Error("Failed to fetch products");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  // Filter products by search input
  const filteredProducts = useMemo(() => {
    return products.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, products]);

  // Pagination logic
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredProducts.slice(startIndex, endIndex);
  }, [filteredProducts, currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    productGridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Reset to page 1 when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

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
    <main className="min-h-screen px-6 py-8 md:py-12">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-lime-400 text-black text-base rounded-full shadow-md font-[family-name:var(--font-dancing-script)]">
              Premium Collection
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            Discover Amazing Products
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our curated collection of high-quality products designed to enhance your lifestyle.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-12 animate-fade-in">
          <div className="glass rounded-2xl p-1.5 shadow-lg">
            <div className="relative">
              <svg
                className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                type="text"
                placeholder="Search products or categories..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-lime-400 transition-all duration-200"
              />
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div ref={productGridRef} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 animate-fade-in">
          {paginatedProducts.length > 0 ? (
            paginatedProducts.map((p, index) => (
              <Link
                key={p._id}
                href={`/products/${p.slug}`}
                className="group"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="glass rounded-2xl overflow-hidden hover-lift h-full">
                  {/* Image */}
                  <div className="relative aspect-square overflow-hidden bg-gray-100">
                    <img
                      src={p.image || "https://via.placeholder.com/400x400?text=No+Image"}
                      alt={p.name}
                      className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Category Badge */}
                    {p.category && (
                      <div className="absolute top-3 left-3">
                        <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold text-gray-800 rounded-full shadow-sm">
                          {p.category}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-5">
                    <h2 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-lime-600 transition-colors duration-200">
                      {p.name}
                    </h2>

                    {p.description && (
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                        {p.description}
                      </p>
                    )}

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-2xl font-bold text-gray-900">
                          ₹{p.price.toLocaleString("en-IN")}
                        </p>
                      </div>

                      <div className="flex items-center space-x-1 text-lime-600 font-semibold group-hover:translate-x-1 transition-transform duration-200">
                        <span className="text-sm">View</span>
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </div>
                    </div>

                    {/* Stock indicator */}
                    {p.inventory !== undefined && (
                      <div className="mt-3 pt-3 border-t border-gray-200">
                        <p className={`text-xs font-medium ${p.inventory > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {p.inventory > 0 ? `${p.inventory} in stock` : 'Out of stock'}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-full flex items-center justify-center py-20">
              <div className="glass rounded-3xl px-12 py-8 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
                <p className="text-gray-600 font-medium text-lg">No products found</p>
                <p className="text-gray-500 text-sm mt-1">Try adjusting your search</p>
              </div>
            </div>
          )}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && filteredProducts.length > 0 && (
          <div className="flex items-center justify-center gap-3 mt-12">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-4 py-2 rounded-lg font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 glass"
            >
              {isMobile ? '←' : '← Previous'}
            </button>

            <div className="flex gap-2">
              {(() => {
                const maxVisible = 5;
                const pages: (number | string)[] = [];

                if (totalPages <= maxVisible) {
                  // Show all pages if total is less than or equal to maxVisible
                  return Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => handlePageChange(page)}
                      className={`w-10 h-10 rounded-lg font-medium transition-all duration-200 ${currentPage === page
                        ? 'bg-lime-400 text-black shadow-md'
                        : 'glass text-gray-700 hover:bg-gray-100'
                        }`}
                    >
                      {page}
                    </button>
                  ));
                }

                // Always show first page
                pages.push(1);

                if (currentPage > 3) {
                  pages.push('ellipsis-start');
                }

                // Show pages around current page
                const startPage = Math.max(2, currentPage - 1);
                const endPage = Math.min(totalPages - 1, currentPage + 1);

                for (let i = startPage; i <= endPage; i++) {
                  pages.push(i);
                }

                if (currentPage < totalPages - 2) {
                  pages.push('ellipsis-end');
                }

                // Always show last page
                if (totalPages > 1) {
                  pages.push(totalPages);
                }

                return pages.map((page, index) => {
                  if (typeof page === 'string') {
                    return (
                      <span
                        key={page}
                        className="w-10 h-10 flex items-center justify-center text-gray-500"
                      >
                        ...
                      </span>
                    );
                  }

                  return (
                    <button
                      key={page}
                      onClick={() => handlePageChange(page)}
                      className={`w-10 h-10 rounded-lg font-medium transition-all duration-200 ${currentPage === page
                        ? 'bg-lime-400 text-black shadow-md'
                        : 'glass text-gray-700 hover:bg-gray-100'
                        }`}
                    >
                      {page}
                    </button>
                  );
                });
              })()}
            </div>

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-4 py-2 rounded-lg font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 glass"
            >
              {isMobile ? '→' : 'Next →'}
            </button>
          </div>
        )}
      </div>
    </main>
  );
}