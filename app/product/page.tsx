
import React from 'react';
import ProductCard from '../components/ProductCard';
import Navbar from '../components/Navbar';
import { products } from '../data/products';

export default function Home() {
  return (
    <main className="min-h-screen bg-pink-50">
      <Navbar />

      <section className="max-w-6xl mx-auto px-6 py-12">

        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-pink-700">
            Our Lovely Products ♡
          </h2>

          <p className="text-pink-400 mt-2">
            Find your favorite products at Pinky Store!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <ProductCard
              key={p.id}
              name={p.name}
              price={p.price}
              stock={p.stock}
              description={p?.description || 'Deskripsi tidak tersedia'}
              category={p.category}
            />
          ))}
        </div>

      </section>
    </main>
  );
}
