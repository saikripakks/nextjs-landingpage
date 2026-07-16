import "./globals.css";

export const metadata = {
  title: "Next.js Landing Page",
  description: "Learning modern full-stack development with Next.js",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        {/* Header */}
        <header className="bg-gray-900 text-white">
          <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">
            <h1 className="text-2xl font-bold">
              NextLanding
            </h1>

            <nav>
              <ul className="flex gap-8">
                <li className="cursor-pointer hover:text-blue-400 transition">
                  Home
                </li>
                <li className="cursor-pointer hover:text-blue-400 transition">
                  About
                </li>
                <li className="cursor-pointer hover:text-blue-400 transition">
                  Contact
                </li>
              </ul>
            </nav>
          </div>
        </header>

        {/* Main */}
        <main className="flex-grow">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-gray-100 text-center py-5">
          © 2026 Your Name | Built with Next.js
        </footer>
      </body>
    </html>
  );
}