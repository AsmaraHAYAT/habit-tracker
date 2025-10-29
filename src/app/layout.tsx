import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Positive Habit Tracker",
  description: "Track your daily positive habits and stay consistent.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800">
        <nav className="flex justify-between items-center px-6 py-4 bg-green-600 text-white">
          <h1 className="text-2xl font-bold">Positive Habit Tracker</h1>
          <div className="space-x-6">
            <Link href="/" className="hover:text-yellow-200">Home</Link>
            <Link href="/about" className="hover:text-yellow-200">About</Link>
            <Link href="/contact" className="hover:text-yellow-200">Contact</Link>
          </div>
        </nav>
        <main className="min-h-screen">{children}</main>
        <footer className="bg-green-600 text-white text-center py-4">
          © {new Date().getFullYear()} Positive Habit Tracker
        </footer>
      </body>
    </html>
  );
}
