"use client";

import { useState, useEffect } from "react";
import { Heart } from "lucide-react";
import { useSnackbar } from "./SnackbarProvider";

interface WishlistButtonProps {
  productId: string;
}

export default function WishlistButton({ productId }: WishlistButtonProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { showSnackbar } = useSnackbar();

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

        if (res.status === 401) {
          showSnackbar("Please login to manage your wishlist", "warning");
          setIsLoading(false);
          return;
        }

        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error || "Failed to remove from wishlist");
        }

        setIsWishlisted(false);
        showSnackbar("Removed from wishlist", "success");
      } else {
        // Add to wishlist
        const res = await fetch("/api/user/wishlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ productId }),
        });

        if (res.status === 401) {
          showSnackbar("Please login to add items to wishlist", "warning");
          setIsLoading(false);
          return;
        }

        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error || "Failed to add to wishlist");
        }

        setIsWishlisted(true);
        showSnackbar("Added to wishlist", "success");
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Something went wrong";
      showSnackbar(errorMessage, "error");
      console.error("Wishlist error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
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
  );
}