import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "EasyBook",
  description: "Boka din tid enkelt och smidigt",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sv">
      <body className={`${inter.className} bg-gray-50 min-h-screen`}>
        <nav className="bg-black border-b border-gray-800">
          <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
            <a href="/" className="text-xl font-bold text-white flex items-center gap-2">
              📅 EasyBook
            </a>
            <div className="flex gap-6 items-center">
              <a href="/" className="text-gray-400 hover:text-white transition-colors">Hem</a>
              <a href="/boka" className="bg-white text-black px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors text-sm font-medium">Boka tid</a>
              <a href="/admin" className="text-gray-400 hover:text-white transition-colors">Mina bokningar</a>
            </div>
          </div>
        </nav>
        <main>{children}</main>
        <footer className="bg-black border-t border-gray-800 mt-20">
          <div className="max-w-5xl mx-auto px-6 py-8 text-center text-gray-500 text-sm">
            © 2026 EasyBook
          </div>
        </footer>
      </body>
    </html>
  );
}
