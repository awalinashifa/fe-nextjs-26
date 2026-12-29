'use client';

import React from 'react';
import { Card, CardContent, Typography, Chip } from '@mui/material';

export default function ProductCard({
  id,
  name,
  price,
  stock,
  description,
  category,
}: {
  id: number;
  name: string;
  price: number;
  stock: number;
  description?: string;
  category?: string;
}) {
  return (
    <Card variant="outlined" data-product-id={id}>
      <CardContent className="flex flex-col gap-2">
        <Typography variant="h6">
          {name}
        </Typography>

        <Typography>
          Rp {price.toLocaleString('id-ID')}
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Stok: {stock}
        </Typography>

        {description && (
          <Typography variant="body2">
            {description}
          </Typography>
        )}

        <Chip
          size="small"
          label={category ?? 'Produk'}
        />
      </CardContent>
    </Card>
  );
}
