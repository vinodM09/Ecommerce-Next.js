"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useSnackbar } from "./SnackbarProvider";

interface User {
  userId: string;
  name: string;
  email: string;
  role: string;
}

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { showSnackbar } = useSnackbar();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  useEffect(() => {
    const checkSession = async () => {
      try {
        const response = await fetch("/api/auth/session");
        const data = await response.json();
        setUser(data.user);
      } catch (error) {
        console.error("Session check error:", error);
      } finally {
        setLoading(false);
      }
    };

    checkSession();
  }, [pathname]);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      showSnackbar("Logged out successfully", "success");
      router.push("/");
    } catch (error) {
      console.error("Logout error:", error);
      showSnackbar("Logout failed", "error");
    }
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navLinks = [
    { href: "/recommendations", label: "For You" },
    { href: "/dashboard", label: "Dashboard" },
    ...(user?.role === "admin" ? [{ href: "/admin", label: "Admin" }] : []),
  ];

  return (
    <header className="w-full sticky top-4 z-50 px-6 py-4 animate-fade-in">
      <div className="max-w-6xl mx-auto glass rounded-3xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="relative">
                <img
                  src="/images/logo_cartiqo.png"
                  alt="logo"
                  className="w-auto h-12 rounded-xl transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute -inset-1 bg-gradient-to-r from-lime-400 to-lime-600 rounded-xl opacity-0 group-hover:opacity-20 blur transition-opacity duration-300" />
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`
                  px-4 py-2 rounded-xl font-medium transition-all duration-200
                  ${pathname === link.href
                    ? "bg-lime-400 text-black shadow-md"
                    : "text-gray-700 hover:bg-gray-100"
                  }
                `}
              >
                {link.label}
              </Link>
            ))}

            {/* Auth Buttons */}
            {!loading && (
              <>
                {user ? (
                  <div className="relative ml-2">
                    <Link
                      href="/profile"
                      className="w-10 h-10 rounded-full bg-lime-400 text-black flex items-center justify-center font-bold text-lg hover:bg-lime-500 transition-all duration-200 shadow-md"
                      title={user.name}
                    >
                      {user.name.charAt(0).toUpperCase()}
                    </Link>
                  </div>
                ) : (
                  <Link
                    href="/login"
                    className="ml-2 px-5 py-2 bg-black text-white rounded-xl font-semibold hover:bg-gray-800 transition-all duration-200 shadow-sm hover:shadow-md inline-block text-center"
                  >
                    Get Access →
                  </Link>
                )}
              </>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden flex flex-col gap-1.5 p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            aria-label="Toggle menu"
          >
            <span
              className={`block h-0.5 w-6 bg-gray-800 transition-all duration-300 ${isMenuOpen ? "rotate-45 translate-y-2" : ""
                }`}
            />
            <span
              className={`block h-0.5 w-6 bg-gray-800 transition-all duration-300 ${isMenuOpen ? "opacity-0" : ""
                }`}
            />
            <span
              className={`block h-0.5 w-6 bg-gray-800 transition-all duration-300 ${isMenuOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
            />
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${isMenuOpen ? "max-h-96 border-t border-gray-200" : "max-h-0"
            }`}
        >
          <nav className="flex flex-col space-y-1 px-6 py-4 bg-white/50">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`
                  px-4 py-3 rounded-xl font-medium transition-all duration-200
                  ${pathname === link.href
                    ? "bg-lime-400 text-black shadow-sm"
                    : "text-gray-700 hover:bg-gray-100"
                  }
                `}
              >
                {link.label}
              </Link>
            ))}

            {!loading && (
              <>
                {user ? (
                  <>
                    <Link
                      href="/profile"
                      onClick={() => setIsMenuOpen(false)}
                      className="mt-2 flex items-center justify-center gap-3 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-all duration-200"
                    >
                      <div className="w-8 h-8 rounded-full bg-lime-400 text-black flex items-center justify-center font-bold">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <span>{user.name}</span>
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsMenuOpen(false);
                      }}
                      className="px-4 py-3 bg-red-100 text-red-700 rounded-xl font-medium hover:bg-red-200 transition-all duration-200 text-center"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <Link
                    href="/login"
                    className="mt-2 px-4 py-3 bg-black text-white rounded-xl font-semibold hover:bg-gray-800 transition-all duration-200 text-center block"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Get Access →
                  </Link>
                )}
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}