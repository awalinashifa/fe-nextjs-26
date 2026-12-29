
'use client';

import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import BackButton from '../components/BackButton';

export default function Page() {
  const [qty, setQty] = useState(1);

  const product = {
    id: 1,
    name: 'Kopi Arabika',
    price: 45000,
    stock: 20,
    description: 'Kopi Arabika dengan rasa lembut dan aroma khas.',
    category: 'Food & Beverages',
    image:
      'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=900',
  };

  const total = product.price * qty;

  return (
    <main className="min-h-screen bg-[#F7F2EA] text-[#493629]">
      <Navbar />

      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="mb-10">
          <p className="text-xs tracking-[0.3em] uppercase text-[#98765B]">
            Your Shopping Bag
          </p>
          <h1 className="font-serif text-4xl mt-3">
            Shopping Checkout
          </h1>
          <p className="text-sm text-[#806D5C] mt-2">
            Review your items before completing your order.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Product */}
          <div className="lg:col-span-2">
            <div className="bg-[#FFFCF7] border border-[#E8DCCB] rounded-2xl p-5 md:p-7">
              <h2 className="font-serif text-xl mb-6">
                Your Items
              </h2>

              <div className="flex flex-col sm:flex-row gap-6">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full sm:w-48 h-48 object-cover rounded-xl"
                />

                <div className="flex-1">
                  <p className="text-xs tracking-widest uppercase text-[#98765B]">
                    {product.category}
                  </p>

                  <h3 className="font-serif text-2xl mt-2">
                    {product.name}
                  </h3>

                  <p className="text-sm text-[#806D5C] mt-2">
                    {product.description}
                  </p>

                  <p className="font-semibold text-lg mt-4">
                    Rp {product.price.toLocaleString('id-ID')}
                  </p>

                  <p className="text-xs text-[#806D5C] mt-1">
                    Available stock: {product.stock}
                  </p>

                  <div className="flex items-center gap-3 mt-5">
                    <button
                      onClick={() =>
                        setQty((prev) => Math.max(1, prev - 1))
                      }
                      disabled={qty <= 1}
                      className="w-9 h-9 rounded-full border border-[#C9B49D] hover:bg-[#EDE2D3] disabled:opacity-40"
                    >
                      −
                    </button>

                    <span className="font-semibold w-6 text-center">
                      {qty}
                    </span>

                    <button
                      onClick={() =>
                        setQty((prev) =>
                          Math.min(product.stock, prev + 1)
                        )
                      }
                      disabled={qty >= product.stock}
                      className="w-9 h-9 rounded-full border border-[#C9B49D] hover:bg-[#EDE2D3] disabled:opacity-40"
                    >
                      +
                    </button>
                  </div>

                  {qty >= product.stock && (
                    <p className="text-xs text-red-700 mt-2">
                      Maximum available stock reached.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-[#FFFCF7] border border-[#E8DCCB] rounded-2xl p-6 sticky top-6">
              <h2 className="font-serif text-xl mb-6">
                Order Summary
              </h2>

              <div className="flex justify-between text-sm mb-4">
                <span>Price</span>
                <span>
                  Rp {product.price.toLocaleString('id-ID')}
                </span>
              </div>

              <div className="flex justify-between text-sm mb-4">
                <span>Quantity</span>
                <span>{qty} item(s)</span>
              </div>

              <div className="border-t border-[#E8DCCB] pt-5 mt-5">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Total</span>
                  <span className="font-serif text-xl font-bold">
                    Rp {total.toLocaleString('id-ID')}
                  </span>
                </div>
              </div>

              <button
                className="w-full mt-7 bg-[#493629] text-white py-3 rounded-full text-xs tracking-widest hover:bg-[#76563F] transition"
                onClick={() =>
                  alert('Checkout berhasil disiapkan!')
                }
              >
                PLACE ORDER
              </button>

              <p className="text-xs text-center text-[#806D5C] mt-4">
                Thank you for shopping with Alyne.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <BackButton className="mt-2" />
        </div>
      </section>
    </main>
  );
}
