
import Link from 'next/link';
import React from 'react';

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-pink-400 to-rose-400 text-white px-8 py-5 flex justify-between items-center shadow-md">
      <h1 className="text-2xl font-bold tracking-wide">
          Alyne Store
      </h1>

      <div className="flex gap-8 font-medium">
        <Link href="/" className="hover:text-pink-100 transition">
          Home
        </Link>

        <Link href="/product" className="hover:text-pink-100 transition">
          Produk
        </Link>

        <Link href="/check-out" className="hover:text-pink-100 transition">
          Checkout
        </Link>
      </div>
    </nav>
  );
}
