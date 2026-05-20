import type { Metadata } from 'next'
import './globals.css'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Rogers American Construction | Charleston SC',
  description: '25+ years of quality construction in Charleston. Commercial, residential, and consulting services.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        {/* Minimal Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="flex justify-between items-center">
              <Link href="/" className="text-2xl font-bold tracking-tight">
                ROGERS AMERICAN
              </Link>
              
<div className="flex items-center space-x-10">
  <Link href="/about" className="text-sm font-semibold hover:text-gray-600 transition hidden md:block">
    ABOUT
  </Link>
  <Link href="/services" className="text-sm font-semibold hover:text-gray-600 transition hidden md:block">
    SERVICES
  </Link>
  <Link href="/portfolio" className="text-sm font-semibold hover:text-gray-600 transition">
    PORTFOLIO
  </Link>
  <Link href="/under-construction" className="text-sm font-semibold hover:text-gray-600 transition flex items-center gap-1">
    <span className="animate-pulse">🚧</span>
    CONSTRUCTION
  </Link>
  <Link href="/contact" className="bg-black text-white px-6 py-3 text-sm font-semibold hover:bg-gray-800 transition">
    CONTACT
  </Link>
</div>
            </div>
          </div>
        </nav>

        {/* Add padding for fixed nav */}
        <div className="pt-20">
          <main>{children}</main>
        </div>

        {/* Minimal Footer */}
        <footer className="border-t py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-12">
              <div>
                <h3 className="text-xl font-bold mb-4">Rogers American Construction</h3>
                <p className="text-gray-600">Built on Reputation</p>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Contact</h4>
                <p className="text-gray-600 mb-2">(843) 296-7438</p>
                <p className="text-gray-600">info@rogersamerican.com</p>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Location</h4>
                <p className="text-gray-600">Charleston, SC</p>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t text-center text-gray-600 text-sm">
              © {new Date().getFullYear()} Rogers American Construction. All rights reserved.
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}