import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-black text-white border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-16">

        {/* Top Section */}
        <div className="grid md:grid-cols-3 gap-12 pb-16 border-b border-gray-800">

          {/* Logo + Description */}
          <div>
            <h2 className="text-3xl font-bold mb-4">Saksham</h2>
            <p className="text-gray-400 leading-relaxed">
              Saksham Systems & Technologies helps SMEs adopt practical AI
              solutions to improve sales, automation, and operations.
            </p>
          </div>

          {/* Navigation */}
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-sm text-gray-400 uppercase tracking-wider">
                Company
              </h3>
              <Link href="/" className="block hover:text-gray-300">Home</Link>
              <Link href="/about" className="block hover:text-gray-300">About</Link>
              <Link href="/industries" className="block hover:text-gray-300">Industries</Link>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm text-gray-400 uppercase tracking-wider">
                Solutions
              </h3>
              <Link href="/services" className="block hover:text-gray-300">AI Services</Link>
              <Link href="/solutions" className="block hover:text-gray-300">AI Solutions</Link>
              <Link href="/resources" className="block hover:text-gray-300">Resources</Link>
            </div>
          </div>

          {/* Email Subscribe */}
          <div>
            <h3 className="text-sm text-gray-400 uppercase tracking-wider mb-4">
              Stay Updated
            </h3>

            <div className="flex gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-sm w-full focus:outline-none focus:border-blue-500"
              />

              <button className="bg-card text-card-foreground font-semibold px-6 py-3 rounded-lg hover:bg-muted transition-colors">
                Submit
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 text-sm text-gray-400">

          <p>
            © {new Date().getFullYear()} Saksham Systems & Technologies Pvt. Ltd.
          </p>

          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
            <Link href="/contact" className="hover:text-white">
              Contact
            </Link>
          </div>

        </div>
      </div>
    </footer>
  )
}