"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";

function VerifyEmailContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
    const [message, setMessage] = useState("");

    useEffect(() => {
        const token = searchParams.get("token");

        if (!token) {
            setStatus("error");
            setMessage("No verification token provided");
            return;
        }

        const verifyEmail = async () => {
            try {
                const response = await fetch(`/api/auth/verify-email?token=${token}`);
                const data = await response.json();

                if (response.ok) {
                    setStatus("success");
                    setMessage(data.message);
                } else {
                    setStatus("error");
                    setMessage(data.error || "Verification failed");
                }
            } catch (error) {
                console.error("Verification error:", error);
                setStatus("error");
                setMessage("An error occurred during verification");
            }
        };

        verifyEmail();
    }, [searchParams]);

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-md">
                <div className="glass rounded-3xl p-8 text-center animate-scale-in">
                    {status === "loading" && (
                        <>
                            <div className="w-16 h-16 mx-auto mb-6 border-4 border-lime-400 border-t-transparent rounded-full animate-spin" />
                            <h1 className="text-2xl font-bold text-gray-900 mb-2">
                                Verifying Your Email
                            </h1>
                            <p className="text-gray-600">Please wait...</p>
                        </>
                    )}

                    {status === "success" && (
                        <>
                            <div className="w-16 h-16 mx-auto mb-6 bg-lime-400 rounded-full flex items-center justify-center">
                                <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h1 className="text-2xl font-bold text-gray-900 mb-2">
                                Email Verified!
                            </h1>
                            <p className="text-gray-600 mb-6">{message}</p>
                            <Link
                                href="/login"
                                className="inline-block px-6 py-3 bg-lime-400 text-black rounded-xl font-semibold hover:bg-lime-500 transition-all duration-200 shadow-md hover:shadow-lg hover:scale-[1.02]"
                            >
                                Go to Login →
                            </Link>
                        </>
                    )}

                    {status === "error" && (
                        <>
                            <div className="w-16 h-16 mx-auto mb-6 bg-red-100 rounded-full flex items-center justify-center">
                                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </div>
                            <h1 className="text-2xl font-bold text-gray-900 mb-2">
                                Verification Failed
                            </h1>
                            <p className="text-red-600 mb-6">{message}</p>
                            <Link
                                href="/signup"
                                className="inline-block px-6 py-3 bg-black text-white rounded-xl font-semibold hover:bg-gray-800 transition-all duration-200 shadow-sm hover:shadow-md"
                            >
                                Try Signing Up Again
                            </Link>
                        </>
                    )}
                </div>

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

export default function VerifyEmailPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center px-4 py-12">
                <div className="w-full max-w-md">
                    <div className="glass rounded-3xl p-8 text-center">
                        <div className="w-16 h-16 mx-auto mb-6 border-4 border-lime-400 border-t-transparent rounded-full animate-spin" />
                        <h1 className="text-2xl font-bold text-gray-900 mb-2">
                            Loading...
                        </h1>
                    </div>
                </div>
            </div>
        }>
            <VerifyEmailContent />
        </Suspense>
    );
}
