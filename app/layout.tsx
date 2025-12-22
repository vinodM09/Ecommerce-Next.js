import type { Metadata } from "next";
import { Geist, Geist_Mono, Dancing_Script } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { SnackbarProvider } from "./components/SnackbarProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const dancingScript = Dancing_Script({
  weight: ["400", "500", "600"],
  variable: "--font-dancing-script",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cartiqo",
  description: "Created by Vinod Mali",
  icons: {
    icon: "/images/favicon_shop.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/images/favicon_shop.png" type="image/png" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${dancingScript.variable} antialiased`}
      >
        <SnackbarProvider>
          {/* Header - needs higher z-index for sticky behavior */}
          <div className="relative z-50">
            <Header />
          </div>

          {/* Main content - positioned relative for z-index context */}
          <div className="relative z-10">
            {children}
          </div>

          {/* Footer - lower z-index */}
          <div className="relative z-10">
            <Footer />
          </div>
        </SnackbarProvider>
      </body>
    </html>
  );
}