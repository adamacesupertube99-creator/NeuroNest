export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16 px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-10">

        <div>
          <h2 className="text-3xl font-bold">
            NeuroNest
          </h2>

          <p className="mt-4 text-gray-400 max-w-sm">
            Compassionate psychological care for individuals,
            couples and families.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-4">
            Quick Links
          </h3>

          <div className="space-y-2 text-gray-400">
            <p>Home</p>
            <p>Services</p>
            <p>Articles</p>
            <p>About</p>
            <p>Contact</p>
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-4">
            Follow
          </h3>

          <div className="space-y-2 text-gray-400">
            <p>Instagram</p>
            <p>LinkedIn</p>
            <p>Facebook</p>
          </div>
        </div>

      </div>

      <p className="mt-12 text-center text-gray-500">
        © 2026 NeuroNest. All rights reserved.
      </p>
    </footer>
  );
}