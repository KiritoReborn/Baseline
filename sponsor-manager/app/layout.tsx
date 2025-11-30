import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { LayoutDashboard, Users, Clapperboard, Settings } from "lucide-react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sponsor Manager",
  description: "AI-powered sponsor management for creators",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="flex min-h-screen">
            {/* Sidebar */}
            <aside className="w-64 bg-gray-900 text-white hidden md:block flex-shrink-0">
                <div className="p-6">
                    <h1 className="text-xl font-bold tracking-wider">CREATOR<span className="text-blue-400">OS</span></h1>
                </div>
                <nav className="px-4 space-y-2 mt-4">
                    <Link href="/" className="flex items-center space-x-3 px-4 py-3 bg-gray-800 rounded-lg text-white">
                        <LayoutDashboard className="h-5 w-5" />
                        <span>Dashboard</span>
                    </Link>
                    <Link href="/inventory" className="flex items-center space-x-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors">
                        <Clapperboard className="h-5 w-5" />
                        <span>Content Inventory</span>
                    </Link>
                    <Link href="/sponsors" className="flex items-center space-x-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors">
                        <Users className="h-5 w-5" />
                        <span>Sponsors Vault</span>
                    </Link>
                    <div className="pt-8">
                         <p className="px-4 text-xs font-semibold text-gray-500 uppercase mb-2">Settings</p>
                         <Link href="#" className="flex items-center space-x-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors">
                            <Settings className="h-5 w-5" />
                            <span>Preferences</span>
                        </Link>
                    </div>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 bg-gray-50 overflow-auto">
                <div className="container mx-auto p-8">
                    {children}
                </div>
            </main>
        </div>
      </body>
    </html>
  );
}
