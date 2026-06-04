import type { Metadata } from "next";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Roveb | Architectural & Interior Design",
  description:
    "Providing architectural and interior design services, construction management, and art/photography.",
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png", sizes: "288x288" },
      { url: "/rovebfavicon.png", type: "image/png", sizes: "276x276" },
    ],
    shortcut: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
