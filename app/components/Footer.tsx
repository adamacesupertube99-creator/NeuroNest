import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16 px-8">
      <div className="max-w-7xl mx-auto flex flex-col justify-between gap-10 md:flex-row">

        {/* Logo */}

        <div>

          <h2 className="text-3xl font-black">
            NeuroNest
          </h2>

          <p className="mt-4 max-w-sm text-gray-400 leading-7">
            Compassionate psychological care for individuals,
            couples and families.
          </p>

        </div>

        {/* Quick Links */}

        <div>

          <h3 className="mb-4 font-semibold text-white">
            Quick Links
          </h3>

          <div className="space-y-2">

            <Link href="/" className="block text-gray-400 transition hover:text-white">
              Home
            </Link>

            <Link href="/about" className="block text-gray-400 transition hover:text-white">
              About
            </Link>

            <Link href="/services" className="block text-gray-400 transition hover:text-white">
              Services
            </Link>

            <Link href="/specialists" className="block text-gray-400 transition hover:text-white">
              Specialists
            </Link>

            <Link href="/articles" className="block text-gray-400 transition hover:text-white">
              Articles
            </Link>

            <Link href="/contact" className="block text-gray-400 transition hover:text-white">
              Contact
            </Link>

            <Link href="/book-session" className="block text-gray-400 transition hover:text-white">
              Book Session
            </Link>

          </div>

        </div>

        {/* Follow */}

        <div>

          <h3 className="mb-4 font-semibold text-white">
            Follow
          </h3>

          <div className="space-y-2">

            <a
              href="https://instagram.com/your_neuronest"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-gray-400 transition hover:text-white"
            >
              Instagram
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-gray-400 transition hover:text-white"
            >
              LinkedIn
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-gray-400 transition hover:text-white"
            >
              Facebook
            </a>

          </div>

        </div>

      </div>

      <div className="mt-12 border-t border-gray-800 pt-8">

        <p className="text-center text-gray-500">
          © 2026 NeuroNest. All rights reserved.
        </p>

      </div>

    </footer>
  );
}