"use client";

interface ThreeDotLoaderProps {
    size?: "sm" | "md" | "lg";
    color?: string;
    className?: string;
}

export default function ThreeDotLoader({
    size = "md",
    color = "bg-lime-400",
    className = "",
}: ThreeDotLoaderProps) {
    const sizeClasses = {
        sm: "w-1.5 h-1.5",
        md: "w-2.5 h-2.5",
        lg: "w-4 h-4",
    };

    const gapClasses = {
        sm: "space-x-1",
        md: "space-x-1.5",
        lg: "space-x-2",
    };

    return (
        <div className={`flex items-center justify-center ${gapClasses[size]} ${className}`}>
            <div
                className={`${sizeClasses[size]} ${color} rounded-full animate-bounce`}
                style={{ animationDelay: "0ms", animationDuration: "0.6s" }}
            />
            <div
                className={`${sizeClasses[size]} ${color} rounded-full animate-bounce`}
                style={{ animationDelay: "150ms", animationDuration: "0.6s" }}
            />
            <div
                className={`${sizeClasses[size]} ${color} rounded-full animate-bounce`}
                style={{ animationDelay: "300ms", animationDuration: "0.6s" }}
            />
        </div>
    );
}
