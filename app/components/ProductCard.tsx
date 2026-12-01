import React from 'react';

export default function ProductCard({
    name,
    price,
    stock,
    description,
}: {
    name: string;
    price: number;
    stock: number;
    description?: string;
}) {
    return (
        <div className="border rounded p-4">
            <h3 className="font-bold">{name}</h3>
            <p>Rp {price.toLocaleString('id-ID')}</p>
            <p>Stok: {stock}</p>
            {description && <p>{description}</p>}
        </div>
    );
}  
