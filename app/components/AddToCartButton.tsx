"use client";

import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import { useSnackbar } from "./SnackbarProvider";

interface AddToCartButtonProps {
    productId: string;
    productName: string;
}

export default function AddToCartButton({
    productId,
    productName,
}: AddToCartButtonProps) {
    const [isLoading, setIsLoading] = useState(false);
    const { showSnackbar } = useSnackbar();

    const addToCart = async () => {
        setIsLoading(true);

        try {
            const res = await fetch("/api/user/cart", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ productId, quantity: 1 }),
            });

            if (res.status === 401) {
                showSnackbar("Please login to add items to cart", "warning");
                setIsLoading(false);
                return;
            }

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || "Failed to add to cart");
            }

            showSnackbar(`${productName} added to cart!`, 'success');
        } catch (err) {
            showSnackbar(
                err instanceof Error ? err.message : "Failed to add to cart",
                'error'
            );
            console.error("Add to cart error:", err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <button
            onClick={addToCart}
            disabled={isLoading}
            className="w-full btn-lime py-4 text-lg font-bold rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
            <ShoppingCart className="w-5 h-5" />
            <span>
                {isLoading ? "Adding..." : "Add to Cart"}
            </span>
        </button>
    );
}
