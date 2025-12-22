"use client";

import { useState, useEffect } from "react";
import { Heart } from "lucide-react";

interface WishlistButtonProps {
  productId: string;
}

export default function WishlistButton({ productId }: WishlistButtonProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Check if product is in wishlist on mount
  useEffect(() => {
    checkWishlistStatus();
  }, [productId]);

  const checkWishlistStatus = async () => {
    try {
      const res = await fetch("/api/user/wishlist");
      if (res.ok) {
        const data = await res.json();
        const isInWishlist = data.wishlist?.some(
          (item: any) => item._id === productId || item === productId
        );
        setIsWishlisted(isInWishlist);
      }
    } catch (err) {
      // Silently fail - user might not be logged in
      console.error("Failed to check wishlist status:", err);
    }
  };

  const toggleWishlist = async () => {
    setError(null);
    setIsLoading(true);

    try {
      if (isWishlisted) {
        // Remove from wishlist
        const res = await fetch(
          `/api/user/wishlist?productId=${productId}`,
          {
            method: "DELETE",
          }
        );

        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error || "Failed to remove from wishlist");
        }

        setIsWishlisted(false);
      } else {
        // Add to wishlist
        const res = await fetch("/api/user/wishlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ productId }),
        });

        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error || "Failed to add to wishlist");
        }

        setIsWishlisted(true);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      console.error("Wishlist error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <button
        onClick={toggleWishlist}
        disabled={isLoading}
        className={`flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${isWishlisted
            ? "bg-lime-400 text-black shadow-md hover:bg-lime-500"
            : "bg-gray-100 text-gray-900 hover:bg-gray-200"
          }`}
      >
        <Heart
          className={`w-5 h-5 transition-all duration-200 ${isWishlisted ? "fill-black stroke-black" : "stroke-gray-700"
            }`}
        />
        <span>
          {isLoading
            ? isWishlisted
              ? "Removing..."
              : "Adding..."
            : isWishlisted
              ? "Wishlisted"
              : "Add to Wishlist"}
        </span>
      </button>
      {error && (
        <p className="text-red-600 text-sm mt-2 text-center">{error}</p>
      )}
    </div>
  );
}