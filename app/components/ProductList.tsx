'use client';

import { useState } from 'react';
import { FormControlLabel, Switch } from '@mui/material';
import ProductCard from './ProductCard';
import type { Product } from '../data/products';

export default function ProductList({ items }: { items: Product[] }) {
  const [hanya, setHanya] = useState(false);

  const tampil = hanya ? items.filter((p) => p.stock > 0) : items;

  return (
    <>
      <FormControlLabel
        label="Hanya yang tersedia"
        control={
          <Switch
            checked={hanya}
            onChange={(e) => setHanya(e.target.checked)}
          />
        }
      />

      {tampil.length === 0 && <p>Tidak ada produk.</p>}

      <div className="grid gap-4 md:grid-cols-3">
        {tampil.map((p) => (
          <ProductCard key={p.id} {...p} />
        ))}
      </div>
    </>
  );
}
