
'use client';

import { useMemo, useState } from 'react';
import {
  Paper,
  Typography,
  TextField,
  Switch,
  FormControlLabel,
} from '@mui/material';

import { products as initialProducts } from '../data/products';
import type { Product } from '../data/products';

import ProductForm from './ProductForm';
import ProductTable from './ProductTable';

export default function ProductManager() {
  const [items, setItems] = useState<Product[]>(initialProducts);
  const [keyword, setKeyword] = useState('');
  const [hanyaTersedia, setHanyaTersedia] = useState(false);

  const tambahProduk = (product: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      id: Date.now(),
      ...product,
    };

    setItems((prev) => [...prev, newProduct]);
  };

  const hapusProduk = (id: number) => {
    setItems((prev) => prev.filter((p) => p.id !== id));
  };

  const produkTampil = useMemo(() => {
    return items.filter((p) => {
      const cocokNama = p.name
        .toLowerCase()
        .includes(keyword.toLowerCase());

      const cocokStok = hanyaTersedia ? p.stock > 0 : true;

      return cocokNama && cocokStok;
    });
  }, [items, keyword, hanyaTersedia]);

  const totalPersediaan = items.reduce(
    (total, p) => total + p.price * p.stock,
    0
  );

  return (
    <div className="space-y-8">

      {/* Statistik Produk */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        <Paper
          elevation={0}
          className="p-7 rounded-2xl border border-[#E8DCCB]"
          sx={{ backgroundColor: '#FFFCF7' }}
        >
          <Typography sx={{ color: '#806D5C', fontSize: '14px' }}>
            Total Produk
          </Typography>

          <Typography
            variant="h4"
            sx={{
              fontWeight: 'bold',
              color: '#98765B',
              fontFamily: 'Georgia, serif',
              mt: 1,
            }}
          >
            {items.length}
          </Typography>

          <Typography sx={{ color: '#A18D7A', fontSize: '12px', mt: 1 }}>
            Produk dalam koleksi Alyne
          </Typography>
        </Paper>

        <Paper
          elevation={0}
          className="p-7 rounded-2xl border border-[#E8DCCB]"
          sx={{ backgroundColor: '#FFFCF7' }}
        >
          <Typography sx={{ color: '#806D5C', fontSize: '14px' }}>
            Total Nilai Persediaan
          </Typography>

          <Typography
            variant="h4"
            sx={{
              fontWeight: 'bold',
              color: '#98765B',
              fontFamily: 'Georgia, serif',
              mt: 1,
            }}
          >
            Rp {totalPersediaan.toLocaleString('id-ID')}
          </Typography>

          <Typography sx={{ color: '#A18D7A', fontSize: '12px', mt: 1 }}>
            Estimasi nilai seluruh stok
          </Typography>
        </Paper>

      </div>

      {/* Form Tambah Produk */}
      <ProductForm onAdd={tambahProduk} />

      {/* Pencarian dan Filter */}
      <Paper
        elevation={0}
        className="p-6 rounded-2xl border border-[#E8DCCB] space-y-5"
        sx={{ backgroundColor: '#FFFCF7' }}
      >
        <div>
          <Typography
            variant="h6"
            sx={{
              fontFamily: 'Georgia, serif',
              fontWeight: 'bold',
              color: '#493629',
            }}
          >
            Find Your Products
          </Typography>

          <Typography sx={{ color: '#806D5C', fontSize: '13px', mt: 1 }}>
            Cari dan atur daftar produk Alyne Store.
          </Typography>
        </div>

        <TextField
          label="Cari nama produk"
          placeholder="Contoh: Kopi Arabika"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          fullWidth
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: '12px',
              backgroundColor: '#FFFFFF',
              '& fieldset': {
                borderColor: '#DCCBB8',
              },
              '&:hover fieldset': {
                borderColor: '#98765B',
              },
              '&.Mui-focused fieldset': {
                borderColor: '#98765B',
              },
            },
            '& .MuiInputLabel-root.Mui-focused': {
              color: '#98765B',
            },
          }}
        />

        <FormControlLabel
          label={
            <Typography sx={{ color: '#66513F', fontSize: '14px' }}>
              Hanya tampilkan produk yang tersedia
            </Typography>
          }
          control={
            <Switch
              checked={hanyaTersedia}
              onChange={(e) => setHanyaTersedia(e.target.checked)}
              sx={{
                '& .MuiSwitch-switchBase.Mui-checked': {
                  color: '#98765B',
                },
                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                  backgroundColor: '#98765B',
                },
              }}
            />
          }
        />
      </Paper>

      {/* Tabel Produk */}
      <ProductTable
        items={produkTampil}
        onDelete={hapusProduk}
      />

    </div>
  );
}
