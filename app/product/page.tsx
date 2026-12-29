
import Navbar from '../components/Navbar';
import ProductManager from '../components/ProductManager';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F7F2EA] text-[#493629]">
      <Navbar />

      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.3em] text-[#98765B] uppercase">
            Curated Just For You
          </p>

          <h1 className="font-serif text-4xl md:text-5xl text-[#493629] mt-3">
            The Alyne Collection
          </h1>

          <p className="text-sm text-[#806D5C] mt-3">
            Thoughtfully picked for your everyday moments.
          </p>
        </div>

        <ProductManager />
      </section>
    </main>
  );
}
