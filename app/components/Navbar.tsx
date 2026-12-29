
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-[#F7F2EA] text-[#493629] px-6 md:px-16 py-6 flex justify-between items-center border-b border-[#E8DCCB]">
      <Link
        href="/"
        className="text-2xl tracking-[0.25em] font-serif font-bold"
      >
        ALYNE
      </Link>

      <div className="flex gap-5 md:gap-10 text-xs md:text-sm tracking-wide">
        <Link
          href="/"
          className="hover:text-[#98765B] transition"
        >
          Home
        </Link>

        <Link
          href="/product"
          className="hover:text-[#98765B] transition"
        >
          Shop
        </Link>

        <a
          href="/#categories"
          className="hover:text-[#98765B] transition"
        >
          Categories
        </a>

        <a
          href="/#about"
          className="hover:text-[#98765B] transition"
        >
          About
        </a>
      </div>

      <Link
        href="/check-out"
        className="hidden md:block border border-[#98765B] px-5 py-2 text-xs tracking-widest hover:bg-[#493629] hover:text-white transition"
      >
        CHECKOUT
      </Link>
    </nav>
  );
}
