"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useSnackbar } from "../components/SnackbarProvider";
import ThreeDotLoader from "../components/ThreeDotLoader";

interface CartItem {
    product: {
        _id: string;
        name: string;
        price: number;
        image?: string;
        slug: string;
        inventory: number;
    };
    quantity: number;
}

export default function CartPage() {
    const router = useRouter();
    const { showSnackbar } = useSnackbar();
    const [cart, setCart] = useState<CartItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [updatingItems, setUpdatingItems] = useState<Set<string>>(new Set());

    useEffect(() => {
        fetchCart();
    }, []);

    const fetchCart = async () => {
        try {
            const res = await fetch("/api/user/cart");

            if (res.status === 401) {
                showSnackbar("Please login to view your cart", "warning");
                router.push("/login");
                return;
            }

            const data = await res.json();
            if (res.ok) {
                setCart(data.cart || []);
            } else {
                showSnackbar(data.error || "Failed to load cart", "error");
            }
        } catch (error) {
            console.error("Fetch cart error:", error);
            showSnackbar("Failed to load cart", "error");
        } finally {
            setLoading(false);
        }
    };

    const updateQuantity = async (productId: string, newQuantity: number) => {
        if (newQuantity < 1) return;

        setUpdatingItems(prev => new Set(prev).add(productId));

        try {
            const res = await fetch("/api/user/cart", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ productId, quantity: newQuantity }),
            });

            const data = await res.json();
            if (res.ok) {
                setCart(data.cart);
                showSnackbar("Cart updated", "success");
            } else {
                showSnackbar(data.error || "Failed to update", "error");
            }
        } catch (error) {
            console.error("Update quantity error:", error);
            showSnackbar("Failed to update quantity", "error");
        } finally {
            setUpdatingItems(prev => {
                const newSet = new Set(prev);
                newSet.delete(productId);
                return newSet;
            });
        }
    };

    const removeItem = async (productId: string) => {
        setUpdatingItems(prev => new Set(prev).add(productId));

        try {
            const res = await fetch(`/api/user/cart?productId=${productId}`, {
                method: "DELETE",
            });

            const data = await res.json();
            if (res.ok) {
                setCart(data.cart);
                showSnackbar("Item removed from cart", "success");
            } else {
                showSnackbar(data.error || "Failed to remove", "error");
            }
        } catch (error) {
            console.error("Remove item error:", error);
            showSnackbar("Failed to remove item", "error");
        } finally {
            setUpdatingItems(prev => {
                const newSet = new Set(prev);
                newSet.delete(productId);
                return newSet;
            });
        }
    };

    const calculateTotal = () => {
        return cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="glass rounded-3xl px-12 py-8 animate-scale-in">
                    <ThreeDotLoader size="lg" />
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen px-4 md:px-6 py-6 md:py-12">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="mb-6 md:mb-8">
                    <Link href="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        <span className="font-medium">Back to shopping</span>
                    </Link>
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Shopping Cart</h1>
                    <p className="text-gray-600 mt-2">
                        {(() => {
                            const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
                            return `${totalItems} ${totalItems === 1 ? 'item' : 'items'} in your cart`;
                        })()}
                    </p>
                </div>

                {cart.length === 0 ? (
                    /* Empty State */
                    <div className="glass rounded-3xl p-12 text-center animate-scale-in">
                        <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center">
                            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
                        <p className="text-gray-600 mb-6">Add some products to get started!</p>
                        <Link
                            href="/"
                            className="inline-block px-6 py-3 bg-lime-400 text-black rounded-xl font-semibold hover:bg-lime-500 transition-all duration-200"
                        >
                            Browse Products
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Cart Items */}
                        <div className="lg:col-span-2 space-y-4">
                            {cart.map((item) => {
                                const isUpdating = updatingItems.has(item.product._id);
                                return (
                                    <div key={item.product._id} className="glass rounded-2xl p-4 md:p-6 animate-scale-in">
                                        <div className="flex gap-4">
                                            {/* Product Image */}
                                            <Link href={`/products/${item.product.slug}`} className="flex-shrink-0">
                                                <img
                                                    src={item.product.image || "https://via.placeholder.com/150"}
                                                    alt={item.product.name}
                                                    className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-xl"
                                                />
                                            </Link>

                                            {/* Product Info */}
                                            <div className="flex-1 min-w-0">
                                                <Link href={`/products/${item.product.slug}`}>
                                                    <h3 className="text-lg md:text-xl font-bold text-gray-900 hover:text-lime-600 transition-colors truncate">
                                                        {item.product.name}
                                                    </h3>
                                                </Link>
                                                <p className="text-xl md:text-2xl font-bold text-gray-900 mt-1">
                                                    ₹{item.product.price.toLocaleString("en-IN")}
                                                </p>

                                                {/* Quantity Controls */}
                                                <div className="flex items-center gap-3 mt-3">
                                                    <div className="flex items-center gap-2 glass rounded-lg p-1">
                                                        <button
                                                            onClick={() => updateQuantity(item.product._id, item.quantity - 1)}
                                                            disabled={isUpdating || item.quantity <= 1}
                                                            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                                        >
                                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                                                            </svg>
                                                        </button>
                                                        <span className="w-8 text-center font-semibold">{item.quantity}</span>
                                                        <button
                                                            onClick={() => updateQuantity(item.product._id, item.quantity + 1)}
                                                            disabled={isUpdating || item.quantity >= item.product.inventory}
                                                            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                                        >
                                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                                            </svg>
                                                        </button>
                                                    </div>

                                                    {/* Remove Button */}
                                                    <button
                                                        onClick={() => removeItem(item.product._id)}
                                                        disabled={isUpdating}
                                                        className="text-red-600 hover:text-red-700 font-medium text-sm disabled:opacity-50 transition-colors"
                                                    >
                                                        Remove
                                                    </button>
                                                </div>

                                                {item.quantity >= item.product.inventory && (
                                                    <p className="text-xs text-orange-600 mt-2">Max quantity reached</p>
                                                )}
                                            </div>

                                            {/* Subtotal */}
                                            <div className="text-right hidden md:block">
                                                <p className="text-sm text-gray-600">Subtotal</p>
                                                <p className="text-xl font-bold text-gray-900">
                                                    ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Order Summary */}
                        <div className="lg:col-span-1">
                            <div className="glass rounded-2xl p-6 sticky top-24">
                                <h2 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h2>

                                <div className="space-y-3 mb-6">
                                    <div className="flex justify-between text-gray-600">
                                        <span>Subtotal</span>
                                        <span className="font-semibold">₹{calculateTotal().toLocaleString("en-IN")}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-600">
                                        <span>Shipping</span>
                                        <span className="font-semibold">FREE</span>
                                    </div>
                                    <div className="border-t border-gray-200 pt-3 flex justify-between text-lg font-bold text-gray-900">
                                        <span>Total</span>
                                        <span>₹{calculateTotal().toLocaleString("en-IN")}</span>
                                    </div>
                                </div>

                                <button
                                    onClick={() => showSnackbar("Checkout feature coming soon!", "info")}
                                    className="w-full btn-lime py-3 rounded-xl font-bold text-lg mb-3"
                                >
                                    Proceed to Checkout
                                </button>

                                <Link
                                    href="/"
                                    className="block w-full text-center px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:border-gray-400 transition-all duration-200"
                                >
                                    Continue Shopping
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
