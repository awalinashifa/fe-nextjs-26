
export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-pink-400 to-rose-400 text-white px-8 py-5 flex justify-between items-center shadow-md">
      <h1 className="text-2xl font-bold tracking-wide">
         Pinky Store
      </h1>

      <div className="flex gap-8 font-medium">
        <a href="/" className="hover:text-pink-100 transition">
          Home
        </a>
        <a href="/product" className="hover:text-pink-100 transition">
          Produk
        </a>
      </div>
    </nav>
  );
}
