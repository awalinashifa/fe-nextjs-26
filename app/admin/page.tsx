import Navbar from '../components/Navbar';
import ProductManager from '../components/ProductManager';

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-[#F7F2EA] text-[#493629]">
      <Navbar />

      <section className="max-w-6xl mx-auto px-6 py-12">
        <p className="text-xs tracking-[0.3em] uppercase text-[#98765B]">
          Alyne Store Management
        </p>

        <h1 className="font-serif text-4xl mt-3">
          Admin Dashboard
        </h1>

        <p className="text-sm text-[#806D5C] mt-3 mb-10">
          Manage your products and inventory.
        </p>

        <ProductManager />
      </section>
    </main>
  );
}