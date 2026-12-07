
import React from 'react';

export default function ProductCard({
    name,
    price,
    stock,
    description,
    category,
}: {
    name: string;
    price: number;
    stock: number;
    description?: string;
    category?: string;
}) {
    return (
        <div className="bg-white border border-pink-100 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300">

            <h3 className="text-xl font-bold text-black">
                {name}
            </h3>

            <p className="text-black font-semibold mt-2">
                Rp {price.toLocaleString('id-ID')}
            </p>

            <p className="text-black mt-2">
                Stok: {stock}
            </p>

            {stock === 0 && (
                <span className="inline-block mt-2 bg-rose-100 text-rose-600 font-bold text-sm px-3 py-1 rounded-full">
                    Habis
                </span>
            )}

            {description && (
                <p className="text-black mt-3 text-sm leading-relaxed">
                    {description}
                </p>
            )}

            {category && (
                <span className="inline-block mt-3 text-xs font-semibold bg-pink-100 text-pink-700 px-3 py-1.5 rounded-full">
                    ♡ {category}
                </span>
            )}

        </div>
    );
}
