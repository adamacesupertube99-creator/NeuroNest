import Link from "next/link";

const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Specialists", href: "/specialists" },
  { name: "Articles", href: "/articles" },
  { name: "Assessments", href: "/assessments" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 flex justify-center pt-5">
      <nav className="w-[94%] max-w-7xl rounded-3xl border border-[#D7E7B6] bg-white/90 backdrop-blur-2xl shadow-[0_12px_40px_rgba(116,161,46,0.18)] px-10 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link
          href="/"
          className="text-3xl font-black tracking-tight text-[#5E8126] transition hover:scale-105"
        >
          Neuro<span className="text-[#8DBB38]">Nest</span>
        </Link>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-7">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="
                relative
                text-[13px]
                uppercase
                tracking-[0.16em]
                font-semibold
                text-gray-700
                transition-all
                duration-300
                hover:text-[#5E8126]

                after:absolute
                after:left-0
                after:-bottom-2
                after:h-[2px]
                after:w-0
                after:bg-[#74A12E]
                after:rounded-full
                after:transition-all
                after:duration-300

                hover:after:w-full
              "
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Button */}
        <Link
          href="/book-session"
          className="
            rounded-full
            bg-[#74A12E]
            px-7
            py-3
            font-semibold
            text-white
            shadow-lg
            shadow-[#74A12E]/40
            transition-all
            duration-300
            hover:-translate-y-0.5
            hover:bg-[#5E8126]
            hover:shadow-xl
            hover:shadow-[#74A12E]/50
          "
        >
          Book Session
        </Link>

      </nav>
    </header>
  );
}