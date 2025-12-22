"use client";

import Link from "next/link";
import { useState } from "react";
import ThreeDotLoader from "../components/ThreeDotLoader";

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState("");
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await fetch("/api/auth/forgot-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.error || "Failed to send reset email");
                setLoading(false);
                return;
            }

            setIsSubmitted(true);
            setLoading(false);
        } catch (err) {
            console.error("Forgot password error:", err);
            setError("An error occurred. Please try again.");
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-md">
                {/* Forgot Password Card */}
                <div className="glass rounded-3xl p-8 animate-scale-in">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">
                            Forgot Password?
                        </h1>
                        <p className="text-gray-600">
                            {isSubmitted
                                ? "Check your email for reset instructions"
                                : "Enter your email to reset your password"}
                        </p>
                    </div>

                    {!isSubmitted ? (
                        // Reset Form
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Error Message */}
                            {error && (
                                <div className="px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                                    {error}
                                </div>
                            )}

                            {/* Email Field */}
                            <div>
                                <label
                                    htmlFor="email"
                                    className="block text-sm font-semibold text-gray-700 mb-2"
                                >
                                    Email Address
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-lime-400 focus:ring-2 focus:ring-lime-400/20 outline-none transition-all duration-200 bg-white/50"
                                    placeholder="you@example.com"
                                />
                                <p className="mt-2 text-sm text-gray-500">
                                    We'll send you a link to reset your password
                                </p>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full px-6 py-3 min-h-[48px] bg-lime-400 text-black rounded-xl font-semibold hover:bg-lime-500 transition-all duration-200 shadow-md hover:shadow-lg hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                            >
                                {loading ? <ThreeDotLoader size="sm" color="bg-black" /> : "Reset Password →"}
                            </button>
                        </form>
                    ) : (
                        // Success Message
                        <div className="space-y-6">
                            <div className="px-6 py-4 rounded-xl bg-lime-50 border border-lime-200">
                                <div className="flex items-start space-x-3">
                                    <div className="flex-shrink-0">
                                        <svg
                                            className="w-6 h-6 text-lime-600"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                            />
                                        </svg>
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-sm font-semibold text-gray-900 mb-1">
                                            Email Sent!
                                        </h3>
                                        <p className="text-sm text-gray-700">
                                            If an account exists with <strong>{email}</strong>, you
                                            will receive password reset instructions shortly.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={() => setIsSubmitted(false)}
                                className="w-full px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-200 shadow-sm hover:shadow-md"
                            >
                                Send Another Email
                            </button>
                        </div>
                    )}

                    {/* Divider */}
                    <div className="relative my-8">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-300"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-4 bg-white/80 text-gray-600">
                                or
                            </span>
                        </div>
                    </div>

                    {/* Back to Login Link */}
                    <div className="text-center">
                        <Link
                            href="/login"
                            className="inline-block px-6 py-3 bg-black text-white rounded-xl font-semibold hover:bg-gray-800 transition-all duration-200 shadow-sm hover:shadow-md"
                        >
                            Back to Login
                        </Link>
                    </div>
                </div>

                {/* Back to Home */}
                <div className="text-center mt-6">
                    <Link
                        href="/"
                        className="text-sm font-medium text-gray-700 hover:text-lime-600 transition-colors duration-200"
                    >
                        ← Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
}
