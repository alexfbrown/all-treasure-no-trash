import CartCount from "@/features/cart/CartCount";
import StoreProvider from "@/store/StoreProvider";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "All Treasure, No Trash",
    description: "Taking trash and turning it to treasure.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        >
            <body className="min-h-full flex flex-col">
                <StoreProvider>
                    <header>
                        <nav className="flex gap-6 px-6 py-4">
                            <Link href="/">Home</Link>
                            <Link href="/products">Browse products</Link>
                            <CartCount />
                        </nav>
                    </header>

                    {children}
                </StoreProvider>
            </body>
        </html>
    );
}
