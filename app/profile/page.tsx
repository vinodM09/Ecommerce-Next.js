"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import ThreeDotLoader from "../components/ThreeDotLoader";
import { useSnackbar } from "../components/SnackbarProvider";

interface UserProfile {
    id: string;
    name: string;
    email: string;
    role: string;
    createdAt: string;
    cartCount: number;
    wishlistCount: number;
}

export default function ProfilePage() {
    const router = useRouter();
    const { showSnackbar } = useSnackbar();
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await fetch("/api/user/profile");

                if (response.status === 401) {
                    router.push("/login");
                    return;
                }

                const data = await response.json();

                if (!response.ok) {
                    setError(data.error || "Failed to load profile");
                    setLoading(false);
                    return;
                }

                setProfile(data.user);
                setLoading(false);
            } catch (err) {
                console.error("Profile fetch error:", err);
                setError("Failed to load profile");
                setLoading(false);
            }
        };

        fetchProfile();
    }, [router]);

    const handleLogout = async () => {
        try {
            await fetch("/api/auth/logout", { method: "POST" });
            showSnackbar("Logged out successfully", "success");
            router.push("/login");
        } catch (err) {
            console.error("Logout error:", err);
            showSnackbar("Logout failed", "error");
        }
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

    if (error || !profile) {
        return (
            <div className="min-h-screen flex items-center justify-center px-4">
                <div className="glass rounded-3xl p-8 text-center max-w-md">
                    <h1 className="text-2xl font-bold text-gray-900 mb-4">Error</h1>
                    <p className="text-red-600 mb-6">{error || "Profile not found"}</p>
                    <Link
                        href="/login"
                        className="inline-block px-6 py-3 bg-lime-400 text-black rounded-xl font-semibold hover:bg-lime-500 transition-all duration-200"
                    >
                        Go to Login
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen px-4 py-12">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="glass rounded-3xl p-8 mb-6 animate-scale-in">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">
                                Welcome, {profile.name}!
                            </h1>
                            <p className="text-gray-600">{profile.email}</p>
                        </div>
                        <div className="text-right">
                            <div className="inline-block px-4 py-2 rounded-xl bg-lime-100 text-lime-800 font-semibold text-sm mb-2">
                                {profile.role === "admin" ? "Admin" : "User"}
                            </div>
                            <p className="text-sm text-gray-500">
                                Member since {new Date(profile.createdAt).toLocaleDateString()}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    {/* Cart Card */}
                    <Link href="/cart" className="glass rounded-3xl p-8 hover:shadow-xl transition-all duration-200 hover:scale-[1.02]">
                        <div className="flex items-center space-x-4">
                            <div className="w-16 h-16 rounded-2xl bg-lime-400 flex items-center justify-center">
                                <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900">{profile.cartCount}</h3>
                                <p className="text-gray-600">Items in Cart</p>
                            </div>
                        </div>
                    </Link>

                    {/* Wishlist Card */}
                    <div className="glass rounded-3xl p-8">
                        <div className="flex items-center space-x-4">
                            <div className="w-16 h-16 rounded-2xl bg-red-100 flex items-center justify-center">
                                <svg className="w-8 h-8 text-red-600" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900">{profile.wishlistCount}</h3>
                                <p className="text-gray-600">Wishlist Items</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Actions Card */}
                <div className="glass rounded-3xl p-8">
                    <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Link
                            href="/"
                            className="px-6 py-3 bg-lime-400 text-black rounded-xl font-semibold hover:bg-lime-500 transition-all duration-200 shadow-md hover:shadow-lg text-center"
                        >
                            Browse Products
                        </Link>
                        <Link
                            href="/cart"
                            className="px-6 py-3 bg-black text-white rounded-xl font-semibold hover:bg-gray-800 transition-all duration-200 shadow-sm hover:shadow-md text-center"
                        >
                            View Cart
                        </Link>
                        {profile.role === "admin" && (
                            <Link
                                href="/admin"
                                className="px-6 py-3 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700 transition-all duration-200 shadow-md hover:shadow-lg text-center"
                            >
                                Admin Panel
                            </Link>
                        )}
                        <button
                            onClick={handleLogout}
                            className="px-6 py-3 bg-red-100 text-red-700 rounded-xl font-semibold hover:bg-red-200 transition-all duration-200 shadow-sm hover:shadow-md"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
